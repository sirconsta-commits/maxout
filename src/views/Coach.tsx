/**
 * Oma valmentaja: päivän viesti, kaikki havainnot, sääntöpohjainen "Kysy"-osio, tavoitteet,
 * kilpailut/poissaolot, profiili ja asetukset, varmuuskopiot sekä tietosuoja.
 * Valmentaja ei ole tekoäly eikä keskustelubotti: vastaukset johdetaan läpinäkyvästi omasta datasta.
 */
import { useEffect, useMemo, useState } from 'preact/hooks';
import { go, useData } from '../app/hooks';
import { db, ensureWeek, getState, remove, save, saveProfile, saveSettings } from '../data/store';
import type { EventDay, Goal, Profile, SeasonMode } from '../data/models';
import { STORES } from '../data/models';
import { createZip } from '../lib/zip';
import { buildBackup, buildZipBackup, csvExports, restoreFromFile, shareOrDownload, APP_VERSION, type RestoreReport } from '../data/backup';
import { clearDemo, generateDemo, hasDemo } from '../data/demo';
import { buildInsights, dailyBrief, readinessToday, speedSeries, todayCheckin } from '../engine/insights';
import { phaseFor, WEEK_TYPE_LABEL } from '../engine/phase';
import { estimateIndex, aggregateRounds, weakAreas } from '../engine/golfstats';
import { loadStatus } from '../engine/load';
import { trackStatus } from '../engine/progression';
import { ALLOC_LABEL, allocTotal } from '../engine/defaults';
import { PAIN_GUIDANCE } from '../engine/readiness';
import { addDays, fmtDate, mondayOf, today, diffDays } from '../lib/date';
import { nowIso, uid } from '../lib/id';
import { fmt } from '../lib/stats';
import { checkForUpdate, canInstall, onInstallable, promptInstall, isStandalone } from '../app/pwa';
import { Confirm, EvidenceTag, Field, NumField, PageHead, Scale, Select, Sheet, Stepper, TextField, Toggle, toast, Seg, Empty, DemoTag } from '../ui/kit';
import { Tabs } from '../ui/tabs';
import { IconCalendar, IconChevron, IconDownload, IconFlag, IconInfo, IconPlus, IconRefresh, IconSettings, IconTarget, IconTrash, IconUpload, IconSpark, IconCheck } from '../ui/icons';
import { InsightCard, openCheckin } from './Insights';
import { AllocEditor, AreaPicker, EquipmentPicker, LocationPicker, RestDayPicker } from './shared';
import { Logo } from '../ui/brand';

const TABS = [
  { href: '#/valmentaja', key: '', label: 'Valmentaja' },
  { href: '#/valmentaja/tavoitteet', key: 'tavoitteet', label: 'Tavoitteet' },
  { href: '#/valmentaja/tapahtumat', key: 'tapahtumat', label: 'Kilpailut' },
  { href: '#/valmentaja/asetukset', key: 'asetukset', label: 'Asetukset' },
  { href: '#/valmentaja/varmuuskopio', key: 'varmuuskopio', label: 'Varmuuskopio' },
  { href: '#/valmentaja/tietoja', key: 'tietoja', label: 'Tietosuoja' },
];

export function Coach({ route }: { route: string[] }) {
  const [sub] = route;
  const key = TABS.some(t => t.key === sub) ? sub ?? '' : '';
  return (
    <div class="stack l">
      <PageHead eyebrow="Oma valmentaja" title={TABS.find(t => t.key === key)?.label ?? 'Valmentaja'} />
      <Tabs items={TABS} current={key} />
      {key === '' && <CoachHome />}
      {key === 'tavoitteet' && <Goals />}
      {key === 'tapahtumat' && <Events />}
      {key === 'asetukset' && <SettingsView />}
      {key === 'varmuuskopio' && <Backup />}
      {key === 'tietoja' && <About />}
    </div>
  );
}

// =====================================================================
// Valmentaja + Kysy
// =====================================================================
type Q = 'aika' | 'vasynyt' | 'kipu' | 'lisaa' | 'heikkous' | 'nopeus' | 'kilpailu' | 'motivaatio';
const QUESTIONS: { k: Q; q: string }[] = [
  { k: 'aika', q: 'Minulla on tänään vähemmän aikaa' },
  { k: 'vasynyt', q: 'Olen väsynyt – treenaanko?' },
  { k: 'kipu', q: 'Minuun sattuu' },
  { k: 'lisaa', q: 'Haluan treenata enemmän' },
  { k: 'heikkous', q: 'Mihin minun kannattaa keskittyä?' },
  { k: 'nopeus', q: 'Miten nopeuteni kehittyy?' },
  { k: 'kilpailu', q: 'Minulla on kilpailu tulossa' },
  { k: 'motivaatio', q: 'Treeni ei maistu' },
];

function answer(k: Q): { text: string; evidence: 'todettu' | 'arvio' | 'hypoteesi' | 'tavoite'; links?: { l: string; href?: string; run?: () => void }[] } {
  const d = getState();
  const r = readinessToday(d);
  const ci = todayCheckin(d);
  const ls = loadStatus(d.workouts);
  const ph = phaseFor(d.profile, today());
  switch (k) {
    case 'aika':
      return { evidence: 'arvio', text: `Kirjaa käytettävissä oleva aika tilannearvioon. Ohjelma karsii ensin lisäharjoitteet (prioriteetti 3), sitten tärkeät (2) ja lopuksi lyhentää kestoja – ydinharjoite säilyy. ${ci ? `Nyt kirjattu ${ci.availableMin} min.` : 'Tämän päivän arvio puuttuu.'} Lyhyt laadukas sessio on parempi kuin väsyneenä tehty pitkä.`, links: [{ l: ci ? 'Muokkaa arviota' : 'Tee tilannearvio', run: openCheckin }] };
    case 'vasynyt':
      if (!r) return { evidence: 'arvio', text: 'Tee ensin tilannearvio – vastaus perustuu uneen, energiaan, arkuuteen, stressiin ja kipuun, ei yksittäiseen tuntemukseen.', links: [{ l: 'Tee tilannearvio', run: openCheckin }] };
      return { evidence: 'arvio', text: `Valmius ${r.score}/100: ${r.title}. ${r.advice}${r.reasons.length ? ` Perusteet: ${r.reasons.slice(0, 3).join(', ').toLowerCase()}.` : ''} Tämän päivän ohjelma on jo mukautettu tämän mukaan.`, links: [{ l: 'Tänään', href: '#/' }] };
    case 'kipu':
      return { evidence: 'todettu', text: `${PAIN_GUIDANCE} Kirjaa kipu ja sen sijainti tilannearvioon: kipualueita kuormittavat harjoitteet poistetaan päivän ohjelmasta automaattisesti.`, links: [{ l: 'Kirjaa kipu', run: openCheckin }] };
    case 'lisaa': {
      const mon = mondayOf(today());
      const done = d.workouts.filter(w => w.date >= mon).reduce((a, w) => a + w.durationMin, 0) / 60;
      return { evidence: 'arvio', text: `Tällä viikolla tehty ${fmt(done, 1)} h, budjetti ${d.profile.weeklyHoursBudget} h. ${ls.flag === 'spike' || ls.flag === 'high' ? 'Kuormitus on jo nousussa – lisää ei suositella nyt. ' : ''}Lisämäärä ei automaattisesti tuota lisäkehitystä: taidon oppiminen ja nopeus kehittyvät palautuessa. Jos aikaa on, parhaat ”lisät” ovat matalan kuorman harjoitteita: puttaus, lyhyet wedget, liikkuvuus tai videoanalyysi. ${ph.type === 'deload' ? 'Tämä on kevyt viikko tarkoituksella – pidä se kevyenä.' : ''}`, links: [{ l: 'Puttausharjoitteet', href: '#/harjoittelu/kirjasto?k=putting' }] };
    }
    case 'heikkous': {
      const agg = aggregateRounds(d.rounds.filter(x => !x.scramble).slice(-10));
      const w = weakAreas(agg);
      if (!w.length) return { evidence: 'arvio', text: `Kierrostilastoja on ${agg.n}. Tarvitaan vähintään 3 kierrosta väylä-, GIR-, putti- ja up & down -tiedoin, jotta lyöntien menetys voidaan paikantaa. Siihen asti ohjelma noudattaa jakaumaasi ja jaksotusta (${ph.block}: ${ph.blockGoal.toLowerCase()}).`, links: [{ l: 'Kirjaa kierros', href: '#/kehitys/kierrokset?uusi' }] };
      return { evidence: 'arvio', text: `Suurin ero hcp 10 -vertailutasoon: ${w[0].label} (${w[0].detail}). ${w[1] ? `Seuraavaksi: ${w[1].label}.` : ''} Vertailuarvot ovat suuntaa-antavia ja perustuvat ${agg.n} kierrokseen.`, links: [{ l: 'Kierrostilastot', href: '#/kehitys/kierrokset' }] };
    }
    case 'nopeus': {
      const sp = speedSeries(d);
      if (!sp.length) return { evidence: 'arvio', text: `${d.profile.clubSpeedEstimate} mph on vielä arvio. Mittaa 10–15 draiveria samalla laitteella lämmittelyn jälkeen – vasta mitattu lähtötaso tekee nopeustavoitteista järkeviä.`, links: [{ l: 'Kirjaa mittaus', href: '#/kehitys/lyonnit?uusi' }] };
      const first = sp[0], last = sp[sp.length - 1];
      return { evidence: 'todettu', text: `Ensimmäinen mittaus ${fmtDate(first.date)}: ${fmt(first.mean, 1)} mph (ka). Viimeisin ${fmtDate(last.date)}: ${fmt(last.mean, 1)} mph. Ero ${last.mean - first.mean >= 0 ? '+' : ''}${fmt(last.mean - first.mean, 1)} mph ${sp.length} mittauskerralla. Päivien välinen vaihtelu on tyypillisesti 1–2 mph, joten yksittäistä mittausta ei kannata ylitulkita.`, links: [{ l: 'Nopeustrendi', href: '#/kehitys' }] };
    }
    case 'kilpailu':
      return { evidence: 'arvio', text: 'Lisää kilpailu kohtaan Kilpailut. Edellisenä päivänä ohjelmasta poistetaan raskas voima ja nopeus ja muu määrä kevenee noin 40 %. Kilpailupäivänä ei teknisiä ajatuksia: rutiini, pelisuunnitelma ja yksi tavoite per lyönti.', links: [{ l: 'Lisää kilpailu', href: '#/valmentaja/tapahtumat' }] };
    case 'motivaatio':
      return { evidence: 'hypoteesi', text: 'Motivaation vaihtelu on normaalia, eikä sitä tarvitse paikata lisämäärällä. Kokeile: (1) lyhennä sessio ydinharjoitteeseen, (2) vaihda yksi harjoite peliin tai haasteeseen (esim. putti-pelit), (3) katso kehitysnäkymästä mitattu edistys. Jos väsymys jatkuu yli viikon yhdessä huonon unen kanssa, pidä kevyt viikko.', links: [{ l: 'Kehitys', href: '#/kehitys' }] };
  }
}

function CoachHome() {
  const d = useData();
  const ins = useMemo(() => buildInsights(d), [d]);
  const [q, setQ] = useState<Q | null>(null);
  const ph = phaseFor(d.profile, today());
  const ts = useMemo(() => trackStatus(d.profile, d.workouts), [d.profile, d.workouts]);
  const a = q ? answer(q) : null;
  return (
    <div class="split">
      <div class="stack l">
        <section class="hero stack">
          <span class="eyebrow red">{ph.label} · {WEEK_TYPE_LABEL[ph.type]}</span>
          <p style={{ fontSize: '17px', fontWeight: 600 }}>{dailyBrief(d)}</p>
          <p class="tiny muted">Valmentaja on sääntöpohjainen: jokainen havainto perustuu dataasi ja merkitään tasolla Todettu / Arvio / Hypoteesi / Tavoite. Se ei kehu ilman mitattua syytä.</p>
        </section>
        <section class="stack">
          <div class="section-head"><h2>Havainnot</h2><span class="small muted">{ins.length}</span></div>
          {ins.length ? ins.map(i => <InsightCard i={i} />) : <p class="small muted">Ei huomautettavaa juuri nyt.</p>}
        </section>
      </div>
      <div class="stack l sticky">
        <section class="panel stack">
          <span class="eyebrow">Kysy valmentajalta</span>
          <div class="row wrap" style={{ gap: '6px' }}>{QUESTIONS.map(x => <button class="chip" aria-pressed={q === x.k} onClick={() => setQ(q === x.k ? null : x.k)}>{x.q}</button>)}</div>
          {a && (
            <div class="stack s fade-in" style={{ borderTop: '1px solid var(--line)', paddingTop: '12px' }}>
              <EvidenceTag level={a.evidence} />
              <p class="text-2">{a.text}</p>
              {a.links && <div class="row wrap">{a.links.map(l => l.href ? <a class="btn small outline" href={l.href}>{l.l}</a> : <button class="btn small outline" onClick={l.run}>{l.l}</button>)}</div>}
            </div>
          )}
        </section>
        <section class="panel stack s">
          <span class="eyebrow">Polkujen vaiheet</span>
          {ts.slice(0, 8).map(t => <a class="row between small" href={`#/harjoittelu/polku/${t.trackId}`} style={{ textDecoration: 'none' }}><span>{t.name}</span><span class="muted">{t.phase}/{t.maxPhase}{t.suggestion === 'advance' ? ' ↑' : t.suggestion === 'regress' ? ' ↓' : ''}</span></a>)}
          <a class="small" href="#/harjoittelu/kausi" style={{ color: 'var(--ice)' }}>Kaikki polut</a>
        </section>
        <section class="grid-2">
          <a class="panel row" href="#/valmentaja/tavoitteet" style={{ textDecoration: 'none', padding: '14px' }}><IconTarget size={20} /><b class="small">Tavoitteet</b></a>
          <a class="panel row" href="#/valmentaja/tapahtumat" style={{ textDecoration: 'none', padding: '14px' }}><IconFlag size={20} /><b class="small">Kilpailut</b></a>
          <a class="panel row" href="#/valmentaja/asetukset" style={{ textDecoration: 'none', padding: '14px' }}><IconSettings size={20} /><b class="small">Asetukset</b></a>
          <a class="panel row" href="#/valmentaja/varmuuskopio" style={{ textDecoration: 'none', padding: '14px' }}><IconDownload size={20} /><b class="small">Varmuuskopio</b></a>
        </section>
      </div>
    </div>
  );
}

// =====================================================================
// Tavoitteet
// =====================================================================
const GOAL_KIND: Record<Goal['kind'], string> = { outcome: 'Lopputulos', performance: 'Suoritus', process: 'Prosessi' };
const METRICS: { v: string; l: string; unit: string; lowerBetter?: boolean }[] = [
  { v: '', l: 'Ei automaattista seurantaa', unit: '' },
  { v: 'clubSpeed', l: 'Draiverin nopeus (sessio-ka)', unit: 'mph' },
  { v: 'handicap', l: 'Tasoitusarvio', unit: '', lowerBetter: true },
  { v: 'score18', l: 'Keskitulos 18 r (5 viim.)', unit: 'lyöntiä', lowerBetter: true },
  { v: 'hoursWeek', l: 'Harjoitustunnit / vk (4 vk ka)', unit: 'h' },
];

function goalCurrent(g: Goal): number | undefined {
  const d = getState();
  switch (g.metric) {
    case 'clubSpeed': { const s = speedSeries(d); return s.length ? s[s.length - 1].mean : undefined; }
    case 'handicap': return estimateIndex(d.rounds.filter(r => !r.scramble && r.mode === 'course'), d.profile.handicap).index ?? d.profile.handicap;
    case 'score18': { const rs = d.rounds.filter(r => !r.scramble && r.holes === 18).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5); return rs.length ? rs.reduce((a, r) => a + r.gross, 0) / rs.length : undefined; }
    case 'hoursWeek': return d.workouts.filter(w => w.date >= addDays(today(), -27)).reduce((a, w) => a + w.durationMin, 0) / 60 / 4;
    default: return undefined;
  }
}

function Goals() {
  const d = useData();
  const [edit, setEdit] = useState<Goal | null>(null);
  const suggestions: Omit<Goal, 'id' | 'createdAt'>[] = [
    { title: 'Mitattu draiverin nopeus 105 mph (sessiokeskiarvo)', kind: 'performance', metric: 'clubSpeed', baseline: d.profile.clubSpeedEstimate, target: 105, unit: 'mph', deadline: d.profile.seasonStart, status: 'active', note: 'Ensimmäinen välitavoite, ei yläraja. Lähtötaso on arvio, kunnes se mitataan.' },
    { title: 'Tasoitus alle 15', kind: 'outcome', metric: 'handicap', baseline: d.profile.handicap, target: 14.9, deadline: '2027-09-30', status: 'active' },
    { title: 'Ei 3-puttia useammin kuin 2 / kierros', kind: 'performance', status: 'active' },
    { title: 'Täysi rutiini jokaisella kenttälyönnillä', kind: 'process', status: 'active' },
  ].filter(s => !d.goals.some(g => g.title === s.title)) as Omit<Goal, 'id' | 'createdAt'>[];
  const groups = (['active', 'achieved', 'paused', 'dropped'] as Goal['status'][]).map(s => ({ s, list: d.goals.filter(g => g.status === s) }));
  return (
    <div class="stack l">
      <p class="text-2">Hyvä tavoitekokonaisuus sisältää lopputulos-, suoritus- ja prosessitavoitteita. Prosessitavoitteet ovat ne, joihin voit vaikuttaa joka päivä.</p>
      <button class="btn primary" style={{ alignSelf: 'flex-start' }} onClick={() => setEdit({ id: uid('g'), title: '', kind: 'performance', status: 'active', createdAt: nowIso() })}><IconPlus size={18} /> Uusi tavoite</button>
      {groups.map(({ s, list }) => list.length > 0 && (
        <section class="stack s">
          <span class="eyebrow">{s === 'active' ? 'Aktiiviset' : s === 'achieved' ? 'Saavutetut' : s === 'paused' ? 'Tauolla' : 'Luovutut'}</span>
          {list.map(g => {
            const cur = goalCurrent(g);
            const m = METRICS.find(x => x.v === g.metric);
            const prog = cur !== undefined && g.target !== undefined && g.baseline !== undefined && g.target !== g.baseline ? Math.max(0, Math.min(1, (cur - g.baseline) / (g.target - g.baseline))) : null;
            return (
              <button class="panel stack s" style={{ textAlign: 'left' }} onClick={() => setEdit(g)}>
                <div class="row between top"><b>{g.title}</b><span class="tag">{GOAL_KIND[g.kind]}</span></div>
                {cur !== undefined && <span class="small">Nyt <b>{fmt(cur, 1)}</b> {m?.unit} {g.target !== undefined && <span class="muted">· tavoite {fmt(g.target, 1)}{g.baseline !== undefined ? ` · lähtö ${fmt(g.baseline, 1)}` : ''}</span>}</span>}
                {prog !== null && <div class="bar green"><i style={{ width: `${prog * 100}%` }} /></div>}
                <span class="tiny muted">{g.deadline ? `Määräaika ${fmtDate(g.deadline, { year: true })}${g.deadline < today() && g.status === 'active' ? ' · ohi – arvioi tavoite' : ''}` : 'Ei määräaikaa'}{g.demo ? ' · esimerkki' : ''}</span>
              </button>
            );
          })}
        </section>
      ))}
      {suggestions.length > 0 && (
        <section class="stack s">
          <span class="eyebrow">Ehdotuksia</span>
          {suggestions.map(s => <button class="list-item" onClick={() => setEdit({ ...s, id: uid('g'), createdAt: nowIso() })}><IconPlus size={18} /><div class="grow"><b class="small">{s.title}</b><div class="meta">{GOAL_KIND[s.kind]}{s.note ? ` · ${s.note}` : ''}</div></div></button>)}
        </section>
      )}
      {edit && <GoalSheet g={edit} onClose={() => setEdit(null)} />}
    </div>
  );
}

function GoalSheet({ g, onClose }: { g: Goal; onClose: () => void }) {
  const d = useData();
  const exists = d.goals.some(x => x.id === g.id);
  const [x, setX] = useState(g);
  const m = METRICS.find(mm => mm.v === (x.metric ?? ''));
  return (
    <Sheet open onClose={onClose} title={exists ? 'Muokkaa tavoitetta' : 'Uusi tavoite'}>
      <div class="stack">
        <TextField label="Tavoite" value={x.title} onChange={v => setX({ ...x, title: v })} />
        <Seg value={x.kind} onChange={v => setX({ ...x, kind: v })} options={(Object.keys(GOAL_KIND) as Goal['kind'][]).map(k => ({ v: k, l: GOAL_KIND[k] }))} full />
        <Select label="Seuranta" value={x.metric ?? ''} onChange={v => setX({ ...x, metric: v || undefined, unit: METRICS.find(mm => mm.v === v)?.unit })} options={METRICS.map(mm => ({ v: mm.v, l: mm.l }))} />
        {x.metric && <div class="grid-2"><NumField label={`Lähtötaso${m?.unit ? ` (${m.unit})` : ''}`} value={x.baseline} onChange={v => setX({ ...x, baseline: v })} /><NumField label="Tavoitetaso" value={x.target} onChange={v => setX({ ...x, target: v })} /></div>}
        <Field label="Määräaika"><input class="input" type="date" value={x.deadline ?? ''} onInput={e => setX({ ...x, deadline: (e.target as HTMLInputElement).value || undefined })} /></Field>
        <Select label="Tila" value={x.status} onChange={v => setX({ ...x, status: v })} options={[{ v: 'active', l: 'Aktiivinen' }, { v: 'achieved', l: 'Saavutettu' }, { v: 'paused', l: 'Tauolla' }, { v: 'dropped', l: 'Luovuttu' }]} />
        <TextField label="Muistiinpano" value={x.note ?? ''} onChange={v => setX({ ...x, note: v || undefined })} multiline />
        <div class="row" style={{ justifyContent: 'flex-end' }}>
          {exists && <button class="btn danger" onClick={async () => { await remove('goals', g.id, 'Tavoite poistettu'); onClose(); }}><IconTrash size={16} /> Poista</button>}
          <button class="btn primary" disabled={!x.title.trim()} onClick={async () => { await save('goals', x, exists ? 'Tavoite päivitetty' : 'Tavoite lisätty'); onClose(); }}>Tallenna</button>
        </div>
      </div>
    </Sheet>
  );
}

// =====================================================================
// Kilpailut ja poissaolot
// =====================================================================
const EVENT_LABEL: Record<EventDay['kind'], string> = { competition: 'Kilpailu', 'important-round': 'Tärkeä kierros', trip: 'Matka (ei harjoittelua)', unavailable: 'Ei käytettävissä' };

function Events() {
  const d = useData();
  const [x, setX] = useState<EventDay>({ id: uid('ev'), date: addDays(today(), 7), title: '', kind: 'competition' });
  const list = [...d.events].sort((a, b) => a.date.localeCompare(b.date));
  const refresh = async (date: string) => { if (date >= mondayOf(today())) await ensureWeek(date, { regenerate: true }); };
  return (
    <div class="stack l" style={{ maxWidth: '760px' }}>
      <p class="text-2">Kilpailut ja poissaolot muokkaavat ohjelmaa automaattisesti: kilpailua edeltävänä päivänä ei raskasta voimaa eikä nopeutta, ja matka- ja poissaolopäiville ei suunnitella harjoituksia. Itse muokkaamasi ja tehdyt sessiot säilyvät.</p>
      <section class="panel stack">
        <TextField label="Nimi" value={x.title} onChange={v => setX({ ...x, title: v })} placeholder="esim. Seuran mestaruus" />
        <div class="grid-2">
          <Field label="Päivä"><input class="input" type="date" value={x.date} onInput={e => setX({ ...x, date: (e.target as HTMLInputElement).value || x.date })} /></Field>
          <Select label="Tyyppi" value={x.kind} onChange={v => setX({ ...x, kind: v })} options={(Object.keys(EVENT_LABEL) as EventDay['kind'][]).map(k => ({ v: k, l: EVENT_LABEL[k] }))} />
        </div>
        <button class="btn primary" disabled={!x.title.trim()} onClick={async () => {
          await save('events', { ...x, title: x.title.trim() }, 'Tapahtuma lisätty');
          await refresh(x.date);
          toast('Lisätty – viikon ohjelma päivitetty');
          setX({ id: uid('ev'), date: x.date, title: '', kind: x.kind });
        }}><IconPlus size={18} /> Lisää</button>
      </section>
      {!list.length && <Empty icon={<IconCalendar />} title="Ei kilpailuja tai poissaoloja" />}
      <div class="list">
        {list.map(e => (
          <div class="list-item" style={{ opacity: e.date < today() ? 0.5 : 1 }}>
            <IconFlag size={18} />
            <div class="grow"><b class="small">{e.title}</b><div class="meta">{fmtDate(e.date, { weekday: true, year: true })} · {EVENT_LABEL[e.kind]}{e.date >= today() ? ` · ${diffDays(e.date, today())} pv` : ''}</div></div>
            <button class="icon-btn" aria-label="Poista" onClick={async () => { await remove('events', e.id, 'Tapahtuma poistettu'); await refresh(e.date); }}><IconTrash size={18} /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

// =====================================================================
// Asetukset
// =====================================================================
function SettingsView() {
  const d = useData();
  const [p, setP] = useState<Profile>(d.profile);
  const [dirty, setDirty] = useState(false);
  const [regen, setRegen] = useState(false);
  const [demoDel, setDemoDel] = useState(false);
  const s = d.settings;
  useEffect(() => { if (!dirty) setP(d.profile); }, [d.profile]);
  const up = (patch: Partial<Profile>) => { setP({ ...p, ...patch }); setDirty(true); };
  const demo = hasDemo(d);
  return (
    <div class="stack l" style={{ maxWidth: '860px' }}>
      {dirty && (
        <div class="panel row between sticky-save" style={{ borderColor: 'var(--red)' }}>
          <span class="small"><b>Tallentamattomia muutoksia</b></span>
          <div class="row"><button class="btn small ghost" onClick={() => { setP(d.profile); setDirty(false); }}>Peru</button><button class="btn small primary" onClick={async () => { await saveProfile(p, 'Profiili päivitetty'); setDirty(false); setRegen(true); }}>Tallenna</button></div>
        </div>
      )}
      <section class="panel stack">
        <span class="eyebrow">Sovellus</span>
        <Field label="Teema"><Seg value={s.theme} onChange={v => saveSettings({ theme: v })} options={[{ v: 'dark', l: 'Tumma' }, { v: 'light', l: 'Vaalea' }, { v: 'system', l: 'Järjestelmä' }]} /></Field>
        <div class="list">
          <Toggle label="Äänimerkit" desc="Ajastimien piippaukset" checked={s.sound} onChange={v => saveSettings({ sound: v })} />
          <Toggle label="Värinä" desc="Ajastimien värinä (Android)" checked={s.haptics} onChange={v => saveSettings({ haptics: v })} />
          <Toggle label="Pidä näyttö päällä harjoituksessa" checked={s.keepAwake} onChange={v => saveSettings({ keepAwake: v })} />
          <Toggle label="Näytä esimerkkidata" desc="Esimerkit on merkitty ”Esimerkki”-tunnuksella eivätkä ne ole omaa dataasi" checked={s.showDemoData} onChange={v => saveSettings({ showDemoData: v })} />
        </div>
        <Stepper label="Muistuta varmuuskopiosta (päivää)" value={s.backupReminderDays} onChange={v => saveSettings({ backupReminderDays: v ?? 14 })} min={1} max={90} />
        <div class="row wrap">
          {demo ? <button class="btn small danger" onClick={() => setDemoDel(true)}><IconTrash size={16} /> Poista esimerkkidata</button>
            : <button class="btn small outline" onClick={async () => { await generateDemo(); await saveSettings({ showDemoData: true }); toast('Esimerkkidata lisätty (merkitty)'); }}>Lisää esimerkkidata</button>}
        </div>
      </section>

      <section class="panel stack">
        <span class="eyebrow">Pelaaja</span>
        <div class="grid-2">
          <TextField label="Nimi" value={p.name} onChange={v => up({ name: v })} />
          <Stepper label="Ikä" value={p.age} onChange={v => up({ age: v ?? p.age })} min={10} max={99} />
          <Stepper label="Tasoitus" value={p.handicap} onChange={v => up({ handicap: v ?? p.handicap })} step={0.1} min={-10} max={54} decimals={1} />
          <Stepper label="Draiverin nopeus" unit="mph" value={p.clubSpeedEstimate} onChange={v => up({ clubSpeedEstimate: v ?? p.clubSpeedEstimate })} step={0.5} min={50} max={150} decimals={1} />
          <NumField label="Paino (kg)" value={p.bodyWeightKg} onChange={v => up({ bodyWeightKg: v })} />
          <NumField label="Pituus (cm)" value={p.heightCm} onChange={v => up({ heightCm: v })} decimals={0} />
        </div>
        <Toggle label="Nopeus on mitattu" desc="Pois päältä = arvio. Mitattu data korvaa arvion automaattisesti." checked={p.clubSpeedVerified} onChange={v => up({ clubSpeedVerified: v })} />
        <div class="grid-3">
          <Stepper label="Paras pun." value={p.bestScores.red} onChange={v => up({ bestScores: { ...p.bestScores, red: v } })} min={50} max={150} />
          <Stepper label="Paras kelt." value={p.bestScores.yellow} onChange={v => up({ bestScores: { ...p.bestScores, yellow: v } })} min={50} max={150} />
          <Stepper label="Paras valk." value={p.bestScores.white} onChange={v => up({ bestScores: { ...p.bestScores, white: v } })} min={50} max={150} />
        </div>
        <p class="tiny muted">Scramble-tuloksia ei lasketa henkilökohtaisiksi tuloksiksi.</p>
      </section>

      <section class="panel stack">
        <span class="eyebrow">Jaksotus</span>
        <Field label="Kausi"><Seg value={p.seasonMode} onChange={(v: SeasonMode) => up({ seasonMode: v })} options={[{ v: 'auto', l: 'Automaattinen' }, { v: 'winter', l: 'Talvi' }, { v: 'season', l: 'Pelikausi' }]} /></Field>
        <div class="grid-2">
          <Field label="Talvijakson alku (ma)" hint="16 viikkoa tästä"><input class="input" type="date" value={p.winterStart} onInput={e => { const v = (e.target as HTMLInputElement).value; if (v) up({ winterStart: mondayOf(v) }); }} /></Field>
          <Field label="Pelikauden alku (ma)"><input class="input" type="date" value={p.seasonStart} onInput={e => { const v = (e.target as HTMLInputElement).value; if (v) up({ seasonStart: mondayOf(v) }); }} /></Field>
        </div>
        <Stepper label="Viikkobudjetti" unit="h" value={p.weeklyHoursBudget} onChange={v => up({ weeklyHoursBudget: v ?? p.weeklyHoursBudget })} min={2} max={40} />
        <p class="tiny muted">Budjetti on yläraja, ei vaatimus. Vähintään yksi lepopäivä viikossa.</p>
        <Field label="Lepopäivät"><RestDayPicker value={p.restDays} onChange={v => up({ restDays: v.length ? v : p.restDays })} /></Field>
      </section>

      <section class="panel stack">
        <span class="eyebrow">Ajankäyttö talvella · {fmt(allocTotal(p.winterAllocation), 1)} h</span>
        <AllocEditor value={p.winterAllocation} onChange={a => up({ winterAllocation: a })} budget={p.weeklyHoursBudget} keys={['swing', 'sim', 'putting', 'shortgame', 'fitness', 'analysis']} />
      </section>
      <section class="panel stack">
        <span class="eyebrow">Ajankäyttö pelikaudella · {fmt(allocTotal(p.seasonAllocation), 1)} h</span>
        <AllocEditor value={p.seasonAllocation} onChange={a => up({ seasonAllocation: a })} budget={p.weeklyHoursBudget} keys={['course', 'swing', 'putting', 'shortgame', 'fitness', 'analysis']} />
      </section>

      <section class="panel stack"><span class="eyebrow">Välineet</span><EquipmentPicker value={p.equipment} onChange={v => up({ equipment: v })} /></section>
      <section class="panel stack"><span class="eyebrow">Harjoituspaikat</span><LocationPicker value={p.locations} onChange={v => up({ locations: v })} /></section>
      <section class="panel stack">
        <span class="eyebrow">Terveys</span>
        <Field label="Pitkäaikaiset kipualueet (harjoitteet karsitaan)"><AreaPicker value={p.painAreas} onChange={v => up({ painAreas: v })} /></Field>
        <TextField label="Vammat / huomiot" value={p.injuries} onChange={v => up({ injuries: v })} multiline />
        <p class="tiny muted">{PAIN_GUIDANCE}</p>
      </section>

      <Confirm open={regen} title="Päivitä tulevat viikot?" body="Asetukset vaikuttavat ohjelmaan. Haluatko luoda tämän ja ensi viikon tulevat, muokkaamattomat sessiot uudelleen? Tehdyt ja itse muokatut säilyvät." confirmLabel="Päivitä ohjelma"
        onConfirm={async () => { await ensureWeek(today(), { regenerate: true }); await ensureWeek(addDays(mondayOf(today()), 7), { regenerate: true }); toast('Ohjelma päivitetty', { undo: false }); }} onClose={() => setRegen(false)} />
      <Confirm open={demoDel} title="Poista esimerkkidata?" body="Kaikki ”Esimerkki”-merkityt tiedot poistetaan pysyvästi. Omaa dataasi ei kosketa." danger confirmLabel="Poista"
        onConfirm={async () => { const n = await clearDemo(); toast(`${n} esimerkkitietuetta poistettu`); }} onClose={() => setDemoDel(false)} />
    </div>
  );
}

// =====================================================================
// Varmuuskopio
// =====================================================================
const stamp = () => new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');

function Backup() {
  const d = useData();
  const [busy, setBusy] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [mode, setMode] = useState<'replace' | 'merge'>('replace');
  const [confirm, setConfirm] = useState(false);
  const [report, setReport] = useState<RestoreReport | null>(null);
  const [err, setErr] = useState('');
  const [est, setEst] = useState<{ usage?: number; quota?: number; persisted?: boolean }>({});
  const [upd, setUpd] = useState('');
  const [installable, setInstallable] = useState(canInstall());
  const [reset, setReset] = useState(false);
  useEffect(() => onInstallable(() => setInstallable(true)), []);
  useEffect(() => {
    void (async () => {
      const e = await navigator.storage?.estimate?.().catch(() => undefined);
      const p = await navigator.storage?.persisted?.().catch(() => undefined);
      setEst({ usage: e?.usage, quota: e?.quota, persisted: p });
    })();
  }, [d.videos.length, report]);
  const mb = (b?: number) => (b !== undefined ? `${fmt(b / 1048576, 1)} Mt` : '–');
  const mark = () => saveSettings({ lastBackupAt: nowIso() });
  const run = async (label: string, f: () => Promise<void>) => {
    setBusy(label); setErr('');
    try { await f(); } catch (e) { if ((e as Error).name !== 'AbortError') setErr((e as Error).message || String(e)); } finally { setBusy(''); }
  };
  const lb = d.settings.lastBackupAt;
  return (
    <div class="stack l" style={{ maxWidth: '760px' }}>
      <section class={`panel stack s ${!lb || diffDays(today(), lb.slice(0, 10)) > d.settings.backupReminderDays ? 'warn-border' : ''}`}>
        <span class="eyebrow">Tila</span>
        <p class="small">{lb ? `Edellinen varmuuskopio ${fmtDate(lb.slice(0, 10), { year: true })} (${diffDays(today(), lb.slice(0, 10))} pv sitten).` : 'Varmuuskopiota ei ole vielä tehty.'}</p>
        <p class="tiny muted">Kaikki tiedot ovat vain tällä laitteella (selaimen tietokannassa). Jos sovelluksen tiedot tyhjennetään tai puhelin vaihtuu, data säilyy vain varmuuskopiossa. Tallennustila: {mb(est.usage)} / {mb(est.quota)}{est.persisted !== undefined ? ` · ${est.persisted ? 'pysyvä tallennus myönnetty' : 'selain voi tyhjentää tilan muistin loppuessa'}` : ''}.</p>
        {est.persisted === false && <button class="btn small outline" style={{ alignSelf: 'flex-start' }} onClick={async () => { const ok = await navigator.storage?.persist?.(); setEst({ ...est, persisted: !!ok }); toast(ok ? 'Pysyvä tallennus myönnetty' : 'Selain ei myöntänyt pysyvää tallennusta (asenna sovellus kotinäytölle)'); }}>Pyydä pysyvää tallennusta</button>}
      </section>

      <section class="panel stack">
        <span class="eyebrow">Vie</span>
        <button class="btn primary block" disabled={!!busy} onClick={() => run('zip', async () => { const z = await buildZipBackup(); await shareOrDownload(new Blob([z as BlobPart], { type: 'application/zip' }), `maxout-varmuuskopio-${stamp()}.zip`); await mark(); toast('Varmuuskopio luotu'); })}>
          <IconDownload size={18} /> {busy === 'zip' ? 'Luodaan…' : 'Täysi varmuuskopio (ZIP, sis. videot)'}
        </button>
        <button class="btn outline block" disabled={!!busy} onClick={() => run('json', async () => { const j = await buildBackup(); await shareOrDownload(new Blob([JSON.stringify(j, null, 1)], { type: 'application/json' }), `maxout-varmuuskopio-${stamp()}.json`); await mark(); toast('JSON-varmuuskopio luotu'); })}>
          <IconDownload size={18} /> Kevyt varmuuskopio (JSON, ilman videoita)
        </button>
        <button class="btn ghost block" disabled={!!busy} onClick={() => run('csv', async () => {
          const files = await csvExports();
          const z = createZip(files.map(f => ({ name: f.name, data: new TextEncoder().encode(f.csv) })));
          await shareOrDownload(new Blob([z as BlobPart], { type: 'application/zip' }), `maxout-csv-${stamp()}.zip`);
        })}><IconDownload size={18} /> CSV-taulukot (Excel / Sheets)</button>
        <p class="tiny muted">Android: jakovalikosta voit tallentaa tiedoston esim. Google Driveen tai lähettää sen itsellesi. Tiedosto ei kulje Max Outin palvelimien kautta – niitä ei ole.</p>
      </section>

      <section class="panel stack">
        <span class="eyebrow">Palauta</span>
        <label class="btn outline block"><IconUpload size={18} /> {file ? file.name : 'Valitse varmuuskopio (.zip tai .json)'}
          <input type="file" accept=".zip,.json,application/zip,application/json" hidden onChange={e => { setFile((e.target as HTMLInputElement).files?.[0] ?? null); setReport(null); setErr(''); }} />
        </label>
        <Seg value={mode} onChange={setMode} full options={[{ v: 'replace', l: 'Korvaa kaikki' }, { v: 'merge', l: 'Yhdistä' }]} />
        <p class="tiny muted">{mode === 'replace' ? 'Korvaa: nykyinen data poistetaan ja tilalle tulee varmuuskopion data (yhtenä transaktiona – kaikki tai ei mitään).' : 'Yhdistä: varmuuskopion tietueet lisätään; saman tunnisteen tietueet korvautuvat varmuuskopion versiolla.'}</p>
        <button class="btn primary block" disabled={!file || !!busy} onClick={() => setConfirm(true)}>{busy === 'restore' ? 'Palautetaan…' : 'Palauta'}</button>
        {report && (
          <div class="panel stack s" style={{ borderColor: 'var(--green)' }}>
            <b class="small"><IconCheck size={16} /> Palautus onnistui ({report.mode === 'replace' ? 'korvattu' : 'yhdistetty'})</b>
            <p class="tiny muted">{Object.entries(report.counts).filter(([, n]) => n).map(([k, n]) => `${k} ${n}`).join(' · ')} · videoita {report.videosRestored}</p>
            {report.warnings.map(w => <p class="tiny" style={{ color: 'var(--amber)' }}>{w}</p>)}
          </div>
        )}
      </section>
      {err && <p class="small" style={{ color: 'var(--red)' }}>Virhe: {err}</p>}

      <section class="panel stack">
        <span class="eyebrow">Sovellus</span>
        <p class="small">Versio {APP_VERSION}{isStandalone() ? ' · asennettu' : ''}</p>
        <div class="row wrap">
          <button class="btn small outline" onClick={async () => { setUpd('…'); const r = await checkForUpdate().catch(() => 'unavailable' as const); setUpd(r === 'update' ? 'Päivitys löytyi – se tarjotaan yläpalkissa.' : r === 'latest' ? 'Käytössä on uusin versio.' : 'Päivitystarkistus ei ole käytettävissä (kehitystila tai ei asennettu).'); }}><IconRefresh size={16} /> Tarkista päivitys</button>
          {installable && !isStandalone() && <button class="btn small primary" onClick={async () => { const ok = await promptInstall(); setInstallable(false); toast(ok ? 'Asennettu kotinäytölle' : 'Asennus peruttu'); }}>Asenna kotinäytölle</button>}
        </div>
        {upd && <p class="tiny muted">{upd}</p>}
        {!installable && !isStandalone() && <p class="tiny muted">Asennus: Chromen valikko ⋮ → ”Asenna sovellus” / ”Lisää aloitusnäytölle”.</p>}
        <p class="tiny muted">Päivitys ei koske tietoihisi: data on erillään sovelluksen koodista, ja tietorakenteen muutokset ajetaan migraatioina.</p>
      </section>

      <section class="panel stack s" style={{ borderColor: 'color-mix(in srgb, var(--red) 40%, transparent)' }}>
        <span class="eyebrow" style={{ color: 'var(--red)' }}>Vaaravyöhyke</span>
        <button class="btn danger small" style={{ alignSelf: 'flex-start' }} onClick={() => setReset(true)}><IconTrash size={16} /> Poista kaikki tiedot tältä laitteelta</button>
      </section>

      <Confirm open={confirm} title={mode === 'replace' ? 'Korvaa kaikki nykyiset tiedot?' : 'Yhdistä varmuuskopio?'} danger={mode === 'replace'} confirmLabel="Palauta"
        body={mode === 'replace' ? 'Nykyinen data korvataan varmuuskopion datalla. Tätä ei voi kumota – tee ensin varmuuskopio nykyisestä datasta, jos se on tarpeen.' : 'Varmuuskopion tietueet lisätään nykyisten joukkoon.'}
        onConfirm={() => file && run('restore', async () => { const r = await restoreFromFile(file, mode); setReport(r); toast('Palautus valmis'); })} onClose={() => setConfirm(false)} />
      <Confirm open={reset} title="Poista kaikki tiedot?" danger confirmLabel="Poista pysyvästi"
        body="Kaikki harjoitukset, kierrokset, lyönnit, videot, testit ja asetukset poistetaan tältä laitteelta pysyvästi. Tätä ei voi kumota. Tee varmuuskopio ensin."
        onConfirm={async () => { for (const st of STORES) await db.clearStore(st); localStorage.removeItem('maxout.activeSession'); location.hash = '#/'; location.reload(); }} onClose={() => setReset(false)} />
    </div>
  );
}

// =====================================================================
// Tietosuoja ja tiedot
// =====================================================================
function About() {
  return (
    <div class="stack l" style={{ maxWidth: '760px' }}>
      <Logo />
      <section class="panel stack s">
        <span class="eyebrow">Tietosuoja</span>
        <ul class="small text-2" style={{ margin: 0, paddingLeft: '18px' }}>
          <li>Kaikki tietosi tallennetaan vain tälle laitteelle (selaimen IndexedDB). Max Outilla ei ole palvelinta, käyttäjätiliä, analytiikkaa eikä mainoksia.</li>
          <li>Sovellus ei lähetä tietojasi minnekään. Varmuuskopiot kulkevat vain sinne, minne itse jaat ne.</li>
          <li>Ulkoiset videot (YouTube) ladataan vasta, kun painat ”Lataa video”. Ne upotetaan youtube-nocookie.com-osoitteesta; silloin YouTube näkee laitteesi IP-osoitteen kuten tavallisessa katselussa.</li>
          <li>YouTube-haku ja omat linkit avautuvat selaimessa erillisinä sivuina.</li>
          <li>Omat videosi tallennetaan laitteelle eikä niitä analysoida automaattisesti.</li>
        </ul>
      </section>
      <section class="panel stack s">
        <span class="eyebrow">Terveys ja vastuu</span>
        <p class="small text-2">Max Out on harjoittelun suunnittelu- ja seurantatyökalu, ei lääkinnällinen laite. Se ei tee diagnooseja. {PAIN_GUIDANCE}</p>
      </section>
      <section class="panel stack s">
        <span class="eyebrow">Sisältö ja näyttö</span>
        <p class="small text-2">Harjoitteet, testit ja tietopankki on koottu tutkimuskirjallisuuden, valmennuskäytäntöjen ja käyttäjän omien hypoteesien pohjalta. Jokaisessa sisällössä on näyttötaso (Tutkimus / Asiantuntija / Mielikuva / Hypoteesi). Osa raja-arvoista on sovelluksen tekijöiden asettamia lähtöarvoja – ne kerrotaan sisällössä ja niitä kannattaa säätää oman datan perusteella. Videoita ei ole kopioitu sovellukseen; ulkoiset videot upotetaan alkuperäisestä lähteestä.</p>
        <p class="small text-2">Animaatiohahmot ovat sovellusta varten piirrettyjä miespuolisia kaaviohahmoja.</p>
      </section>
      <section class="panel stack s">
        <span class="eyebrow">Avoimen lähdekoodin osat</span>
        <ul class="small text-2" style={{ margin: 0, paddingLeft: '18px' }}>
          <li>Preact – MIT</li>
          <li>Inter (fontti) – SIL Open Font License 1.1</li>
          <li>Barlow Condensed (fontti) – SIL Open Font License 1.1</li>
          <li>@fontsource-paketit – MIT</li>
        </ul>
        <p class="tiny muted">Kehitystyökalut (Vite, TypeScript, Vitest ym.) eivät sisälly sovellukseen. Täydellinen luettelo: docs/LISENSSIT.md.</p>
      </section>
      <p class="tiny muted">Max Out {APP_VERSION} · Maximize your potential.</p>
    </div>
  );
}

export { IconInfo, IconSpark, IconChevron, Scale, DemoTag };
