/**
 * Harjoittelu: viikko-ohjelma (muokattava), kausisuunnitelma, harjoitekirjasto ja polut,
 * tietopankki ja sanasto, fyysiset testit sekä omat harjoitteet.
 */
import { useMemo, useState } from 'preact/hooks';
import { go, useData } from '../app/hooks';
import {
  allDrills, ARTICLES, article, CATEGORY_LABEL, drill, EVIDENCE_LABEL, isCustom, searchScore, TERMS, TESTS, track, trackDrills, trackPhases, TRACKS,
} from '../content';
import type { AssessmentTest, Drill, DrillCategory, Equipment, Location, MetricType } from '../content/types';
import type { Assessment, AssessmentResult, CustomDrill, PlannedBlock, PlannedSession, SessionKind } from '../data/models';
import { ensureWeek, moveSession, remove, save, saveProfile, skipSession } from '../data/store';
import { KIND_LABEL } from '../engine/planner';
import { phaseFor, winterOverview, WEEK_TYPE_LABEL } from '../engine/phase';
import { trackStatus } from '../engine/progression';
import { addDays, fmtDate, fmtMin, mondayOf, today, weekDates, weekKey, WEEKDAYS_LONG, WEEKDAYS_SHORT, isoWeek } from '../lib/date';
import { nowIso, uid } from '../lib/id';
import { fmt } from '../lib/stats';
import { FigureAnim } from '../anim/Figure';
import { CLIPS } from '../anim/clips';
import { Confirm, Empty, EvidenceTag, Field, NumField, PageHead, Scale, Select, Sheet, Stepper, TextField, toast, Chips } from '../ui/kit';
import { Markdown } from '../ui/md';
import { Sparkline } from '../ui/charts';
import { Tabs, hashQuery } from '../ui/tabs';
import {
  IconBack, IconBook, IconCalendar, IconChevron, IconEdit, IconPlay, IconPlus, IconRefresh, IconSearch, IconSkip, IconTrash, IconUndo, IconCheck, IconFlag, IconRuler,
} from '../ui/icons';
import { DrillDeep, DrillVideos, doseText, IntensityDots } from './DrillParts';
import { EquipmentPicker, LocationPicker } from './shared';

const TABS = [
  { href: '#/harjoittelu', key: '', label: 'Viikko' },
  { href: '#/harjoittelu/kausi', key: 'kausi', label: 'Kausi & polut' },
  { href: '#/harjoittelu/kirjasto', key: 'kirjasto', label: 'Harjoitteet' },
  { href: '#/harjoittelu/tieto', key: 'tieto', label: 'Tietopankki' },
  { href: '#/harjoittelu/testit', key: 'testit', label: 'Testit' },
];

export function Training({ route }: { route: string[] }) {
  const [sub, id] = route;
  switch (sub) {
    case 'muokkaa': return <SessionEditor id={id} />;
    case 'harjoite': return <DrillDetail id={id ?? ''} />;
    case 'polku': return <TrackView id={id ?? ''} />;
    case 'artikkeli': return <ArticleView id={id ?? ''} />;
    case 'oma-harjoite': return <CustomDrillEditor id={id} />;
    case 'testikerta': return <AssessmentRunner />;
    default: break;
  }
  const key = ['kausi', 'kirjasto', 'tieto', 'testit'].includes(sub ?? '') ? sub! : '';
  return (
    <div class="stack l">
      <PageHead eyebrow="Harjoittelu" title={key === '' ? 'Viikko-ohjelma' : key === 'kausi' ? 'Kausi & polut' : key === 'kirjasto' ? 'Harjoitteet' : key === 'tieto' ? 'Tietopankki' : 'Fyysiset testit'} />
      <Tabs items={TABS} current={key} />
      {key === '' && <WeekView />}
      {key === 'kausi' && <SeasonView />}
      {key === 'kirjasto' && <Library />}
      {key === 'tieto' && <Knowledge />}
      {key === 'testit' && <Tests />}
    </div>
  );
}

// =====================================================================
// Viikko
// =====================================================================
function WeekView() {
  const d = useData();
  const q = hashQuery();
  const [offset, setOffset] = useState(Number(q.get('vk') ?? 0) || 0);
  const t = today();
  const mon = addDays(mondayOf(t), offset * 7);
  const dates = weekDates(mon);
  const ph = phaseFor(d.profile, mon);
  const [menu, setMenu] = useState<PlannedSession | null>(null);
  const [regen, setRegen] = useState(false);
  const sessions = d.plan.filter(s => dates.includes(s.date));
  const total = sessions.filter(s => s.status !== 'skipped').reduce((a, s) => a + s.durationMin, 0);
  const doneMin = d.workouts.filter(w => dates.includes(w.date)).reduce((a, w) => a + w.durationMin, 0);
  const events = d.events.filter(e => dates.includes(e.date));
  const byKind = Object.entries(sessions.filter(s => s.status !== 'skipped').reduce<Record<string, number>>((a, s) => ({ ...a, [s.kind]: (a[s.kind] ?? 0) + s.durationMin }), {})).sort((a, b) => b[1] - a[1]);

  return (
    <div class="stack l">
      <div class="row between">
        <button class="icon-btn filled" aria-label="Edellinen viikko" onClick={() => setOffset(offset - 1)}><IconBack /></button>
        <div class="stack s center" style={{ gap: '2px' }}>
          <b>Viikko {isoWeek(mon).week} · {fmtDate(mon)}–{fmtDate(addDays(mon, 6))}</b>
          <span class="tiny muted">{ph.label} · {WEEK_TYPE_LABEL[ph.type]} · {ph.block}</span>
        </div>
        <button class="icon-btn filled" aria-label="Seuraava viikko" onClick={() => setOffset(offset + 1)}><IconChevron /></button>
      </div>

      <section class="panel stack s">
        <div class="row between"><span class="eyebrow">Viikon kuorma</span><span class="small"><b class="num">{fmt(doneMin / 60, 1)}</b> / {fmt(total / 60, 1)} h · budjetti {d.profile.weeklyHoursBudget} h</span></div>
        <div class="bar"><i style={{ width: `${Math.min(100, (doneMin / Math.max(1, total)) * 100)}%` }} /></div>
        <p class="tiny muted">{byKind.map(([k, m]) => `${KIND_LABEL[k as SessionKind]} ${fmt(m / 60, 1)} h`).join(' · ') || 'Ei suunniteltuja sessioita'}</p>
        <p class="tiny muted">Jakson tavoite: {ph.blockGoal}</p>
      </section>

      {offset !== 0 && <button class="btn small ghost" style={{ alignSelf: 'flex-start' }} onClick={() => setOffset(0)}>Palaa tähän viikkoon</button>}

      {!sessions.length && (
        <Empty icon={<IconCalendar />} title="Viikolle ei ole vielä ohjelmaa" action={<button class="btn primary" onClick={async () => { await ensureWeek(mon); toast('Viikko-ohjelma luotu'); }}>Luo viikko-ohjelma</button>}>
          Ohjelma luodaan profiilisi, jaksotuksen ja aikabudjetin mukaan. Voit muokata sitä vapaasti.
        </Empty>
      )}

      <div class="week-grid">
        {dates.map((date, i) => {
          const list = sessions.filter(s => s.date === date).sort((a, b) => a.order - b.order);
          const ev = events.filter(e => e.date === date);
          const rest = d.profile.restDays.includes(i);
          return (
            <section class={`day ${date === t ? 'today' : ''} ${date < t ? 'past' : ''}`}>
              <div class="row between">
                <div class="row" style={{ gap: '8px' }}><b class="day-name">{WEEKDAYS_SHORT[i]}</b><span class="small muted">{fmtDate(date)}</span></div>
                <a class="icon-btn" style={{ width: '34px', height: '34px' }} aria-label={`Lisää sessio ${WEEKDAYS_LONG[i]}`} href={`#/harjoittelu/muokkaa/uusi?pv=${date}`}><IconPlus size={18} /></a>
              </div>
              {ev.map(e => <span class="tag amber"><IconFlag size={12} /> {e.title}</span>)}
              {!list.length && <p class="tiny muted">{rest ? 'Lepopäivä' : 'Ei harjoitusta'}</p>}
              {list.map(s => (
                <button class={`sess ${s.status}`} onClick={() => setMenu(s)}>
                  <span class="k">{KIND_LABEL[s.kind]}</span>
                  <b>{s.title}</b>
                  <span class="tiny muted">{fmtMin(s.durationMin)} · {s.blocks.length} osaa{s.edited ? ' · muokattu' : ''}{s.demo ? ' · esimerkki' : ''}</span>
                </button>
              ))}
            </section>
          );
        })}
      </div>

      <div class="row wrap">
        <button class="btn outline small" onClick={() => setRegen(true)}><IconRefresh size={16} /> Luo viikko uudelleen</button>
        <a class="btn ghost small" href="#/valmentaja/tapahtumat"><IconFlag size={16} /> Kilpailut & poissaolot</a>
        <a class="btn ghost small" href="#/valmentaja/asetukset"><IconEdit size={16} /> Aikabudjetti & lepopäivät</a>
      </div>
      <p class="tiny muted">Uudelleenluonti koskee vain tulevia, muokkaamattomia sessioita. Tehdyt ja itse muokatut säilyvät. Toiminnon voi kumota.</p>

      <Confirm open={regen} title="Luo viikko uudelleen?" body="Tulevat, muokkaamattomat sessiot korvataan uusilla nykyisten asetusten mukaan. Tehdyt ja muokatut säilyvät." confirmLabel="Luo uudelleen"
        onConfirm={async () => { await ensureWeek(mon, { regenerate: true }); toast('Viikko luotu uudelleen', { undo: false }); }} onClose={() => setRegen(false)} />
      {menu && <SessionMenu s={menu} onClose={() => setMenu(null)} />}
    </div>
  );
}

function SessionMenu({ s, onClose }: { s: PlannedSession; onClose: () => void }) {
  const [moveOpen, setMoveOpen] = useState(false);
  const [del, setDel] = useState(false);
  const mon = mondayOf(s.date);
  const choices = [...weekDates(addDays(mon, -7)), ...weekDates(mon), ...weekDates(addDays(mon, 7))].filter(x => x >= today() && x !== s.date);
  return (
    <Sheet open onClose={onClose} title={s.title}>
      <div class="stack">
        <p class="small muted">{KIND_LABEL[s.kind]} · {fmtDate(s.date, { weekday: true })} · {fmtMin(s.durationMin)} · {s.status === 'done' ? 'tehty' : s.status === 'skipped' ? 'ohitettu' : 'suunniteltu'}</p>
        <p class="text-2"><b>Tavoite:</b> {s.focus}</p>
        <p class="small muted">{s.why}</p>
        <div class="list">
          {s.blocks.map(b => { const dr = drill(b.drillId); return (
            <a class="list-item" href={`#/harjoittelu/harjoite/${b.drillId}`} onClick={onClose}>
              <div class="grow"><b class="small">{dr?.name ?? b.drillId}</b><div class="meta">{fmtMin(b.durationMin)}{dr ? ' · ' + doseText(dr, { sets: b.sets, reps: b.reps, balls: b.balls, durationMin: undefined }) : ''}</div></div>
              <span class={`tag ${b.priority === 1 ? 'red' : ''}`}>{b.priority === 1 ? 'Ydin' : b.priority === 2 ? 'Tärkeä' : 'Lisä'}</span>
            </a>
          ); })}
        </div>
        <div class="grid-2">
          {s.status === 'planned' && <a class="btn primary" href={`#/sessio/${s.id}`} onClick={onClose}><IconPlay size={16} /> Aloita</a>}
          <a class="btn outline" href={`#/harjoittelu/muokkaa/${s.id}`} onClick={onClose}><IconEdit size={16} /> Muokkaa</a>
          {s.status === 'planned' && <button class="btn outline" onClick={() => setMoveOpen(!moveOpen)}><IconCalendar size={16} /> Siirrä</button>}
          {s.status === 'planned' && <button class="btn outline" onClick={async () => { await skipSession(s.id); onClose(); }}><IconSkip size={16} /> Ohita</button>}
          {s.status !== 'planned' && <button class="btn outline" onClick={async () => { await save('plan', { ...s, status: 'planned', completedSessionId: undefined }, 'Palautettu suunnitelluksi'); onClose(); }}><IconUndo size={16} /> Palauta suunnitelluksi</button>}
          <button class="btn danger" onClick={() => setDel(true)}><IconTrash size={16} /> Poista</button>
        </div>
        {moveOpen && (
          <div class="chips">
            {choices.map(c => <button class="chip" onClick={async () => { await moveSession(s.id, c); onClose(); }}>{fmtDate(c, { weekday: true })}</button>)}
          </div>
        )}
      </div>
      <Confirm open={del} title="Poista sessio?" body="Session voi palauttaa Kumoa-painikkeella heti poiston jälkeen." confirmLabel="Poista" danger
        onConfirm={async () => { await remove('plan', s.id, 'Sessio poistettu'); onClose(); }} onClose={() => setDel(false)} />
    </Sheet>
  );
}

// =====================================================================
// Session muokkaus / uusi sessio
// =====================================================================
function SessionEditor({ id }: { id?: string }) {
  const d = useData();
  const existing = d.plan.find(s => s.id === id);
  const q = hashQuery();
  const [s, setS] = useState<PlannedSession>(() => existing ?? {
    id: uid('ps'), date: q.get('pv') ?? today(), order: 9, kind: 'custom', title: 'Oma sessio', focus: '', why: 'Itse lisätty sessio.',
    blocks: [], durationMin: 0, intensity: 2, status: 'planned', edited: true, weekKey: weekKey(q.get('pv') ?? today()),
  });
  const [pick, setPick] = useState(false);
  const setBlock = (i: number, b: Partial<PlannedBlock>) => setS({ ...s, blocks: s.blocks.map((x, j) => (j === i ? { ...x, ...b } : x)) });
  const move = (i: number, dir: -1 | 1) => {
    const bl = [...s.blocks]; const j = i + dir;
    if (j < 0 || j >= bl.length) return;
    [bl[i], bl[j]] = [bl[j], bl[i]]; setS({ ...s, blocks: bl });
  };
  const total = s.blocks.reduce((a, b) => a + b.durationMin, 0);
  if (id && id !== 'uusi' && !existing) return <Empty title="Sessiota ei löytynyt" action={<a class="btn" href="#/harjoittelu">Viikko-ohjelma</a>} />;

  return (
    <div class="stack l" style={{ maxWidth: '760px' }}>
      <PageHead backTo="#/harjoittelu" eyebrow={existing ? 'Muokkaa sessiota' : 'Uusi sessio'} title={s.title || 'Sessio'} />
      <section class="panel stack">
        <TextField label="Nimi" value={s.title} onChange={v => setS({ ...s, title: v })} />
        <div class="grid-2">
          <Field label="Päivä"><input class="input" type="date" value={s.date} onInput={e => { const v = (e.target as HTMLInputElement).value; if (v) setS({ ...s, date: v, weekKey: weekKey(v) }); }} /></Field>
          <Select label="Tyyppi" value={s.kind} onChange={v => setS({ ...s, kind: v })} options={(Object.keys(KIND_LABEL) as SessionKind[]).map(k => ({ v: k, l: KIND_LABEL[k] }))} />
        </div>
        <TextField label="Tärkein tavoite" value={s.focus} onChange={v => setS({ ...s, focus: v })} placeholder="Mikä on tämän session yksi tärkein asia?" />
      </section>

      <section class="stack">
        <div class="section-head"><h2>Harjoitteet</h2><span class="small muted">{fmtMin(total)}</span></div>
        {!s.blocks.length && <p class="small muted">Lisää vähintään yksi harjoite.</p>}
        {s.blocks.map((b, i) => {
          const dr = drill(b.drillId);
          return (
            <div class="panel stack s">
              <div class="row between top">
                <div class="grow"><b>{dr?.name ?? b.drillId}</b><div class="tiny muted">{dr ? CATEGORY_LABEL[dr.category] : ''}</div></div>
                <div class="row" style={{ gap: '2px' }}>
                  <button class="icon-btn" aria-label="Siirrä ylös" onClick={() => move(i, -1)} disabled={i === 0} style={{ transform: 'rotate(90deg)' }}><IconBack size={18} /></button>
                  <button class="icon-btn" aria-label="Siirrä alas" onClick={() => move(i, 1)} disabled={i === s.blocks.length - 1} style={{ transform: 'rotate(90deg)' }}><IconChevron size={18} /></button>
                  <button class="icon-btn" aria-label="Poista harjoite" onClick={() => setS({ ...s, blocks: s.blocks.filter((_, j) => j !== i) })}><IconTrash size={18} /></button>
                </div>
              </div>
              <div class="grid-3">
                <Stepper label="Min" value={b.durationMin} onChange={v => setBlock(i, { durationMin: v ?? 5 })} step={5} min={5} max={300} />
                <Stepper label="Sarjat" value={b.sets} onChange={v => setBlock(i, { sets: v })} min={0} max={20} />
                <Stepper label="Pallot" value={b.balls} onChange={v => setBlock(i, { balls: v })} step={5} min={0} max={500} />
              </div>
              <div class="grid-2">
                <TextField label="Toistot" value={b.reps ?? ''} onChange={v => setBlock(i, { reps: v || undefined })} placeholder="esim. 8–10" />
                <Select label="Prioriteetti" value={String(b.priority) as '1' | '2' | '3'} onChange={v => setBlock(i, { priority: Number(v) as 1 | 2 | 3 })} options={[{ v: '1', l: 'Ydin (säilyy aina)' }, { v: '2', l: 'Tärkeä' }, { v: '3', l: 'Lisä (karsitaan ensin)' }]} />
              </div>
            </div>
          );
        })}
        <button class="btn outline" onClick={() => setPick(true)}><IconPlus size={18} /> Lisää harjoite</button>
      </section>

      <div class="row" style={{ justifyContent: 'flex-end' }}>
        <a class="btn ghost" href="#/harjoittelu">Peruuta</a>
        <button class="btn primary" disabled={!s.blocks.length || !s.title.trim()} onClick={async () => {
          const intensity = Math.max(1, ...s.blocks.map(b => drill(b.drillId)?.intensity ?? 1)) as PlannedSession['intensity'];
          await save('plan', { ...s, durationMin: total, intensity, edited: true }, existing ? 'Sessio päivitetty' : 'Sessio lisätty');
          go('/harjoittelu');
        }}><IconCheck size={18} /> Tallenna</button>
      </div>
      <DrillPicker open={pick} onClose={() => setPick(false)} onPick={dr => { setS({ ...s, blocks: [...s.blocks, { id: uid('b'), drillId: dr.id, durationMin: dr.dose.durationMin, sets: dr.dose.sets, reps: dr.dose.reps, balls: dr.dose.balls, priority: 2 }] }); setPick(false); }} />
    </div>
  );
}

export function DrillPicker({ open, onClose, onPick }: { open: boolean; onClose: () => void; onPick: (d: Drill) => void }) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<DrillCategory | 'all'>('all');
  const list = useMemo(() => filterDrills(q, cat).slice(0, 60), [q, cat, open]);
  return (
    <Sheet open={open} onClose={onClose} title="Valitse harjoite">
      <div class="stack">
        <SearchBox value={q} onChange={setQ} placeholder="Hae harjoitetta…" />
        <CategoryChips value={cat} onChange={setCat} />
        <div class="list">
          {list.map(dr => (
            <button class="list-item" onClick={() => onPick(dr)}>
              <div class="grow"><b class="small">{dr.name}</b><div class="meta clamp-2">{CATEGORY_LABEL[dr.category]} · {fmtMin(dr.dose.durationMin)} · {dr.goal}</div></div>
              <IconPlus size={18} />
            </button>
          ))}
        </div>
      </div>
    </Sheet>
  );
}

// =====================================================================
// Kausi, jaksot ja polut
// =====================================================================
function SeasonView() {
  const d = useData();
  const t = today();
  const ph = phaseFor(d.profile, t);
  const weeks = winterOverview(d.profile);
  const status = useMemo(() => trackStatus(d.profile, d.workouts), [d.profile, d.workouts]);
  const blocks = ['Perusta', 'Rakenne', 'Nopeus', 'Siirto'];
  return (
    <div class="stack l">
      <section class="panel stack">
        <div class="row between"><span class="eyebrow red">Nyt</span><span class="tag">{WEEK_TYPE_LABEL[ph.type]}</span></div>
        <h2>{ph.label}</h2>
        <p class="text-2">{ph.block}: {ph.blockGoal}</p>
        <p class="tiny muted">Talvijakso alkaa {fmtDate(d.profile.winterStart, { year: true })}, pelikausi {fmtDate(d.profile.seasonStart, { year: true })}. Muuta päivämääriä asetuksista.</p>
      </section>

      <section class="stack">
        <div class="section-head"><h2>Talvijakso 16 vk</h2></div>
        <div class="season-grid">
          {blocks.map((b, bi) => (
            <div class="stack s">
              <span class="eyebrow" style={{ fontSize: '11px' }}>{bi + 1}. {b}</span>
              <div class="row" style={{ gap: '4px' }}>
                {weeks.slice(bi * 4, bi * 4 + 4).map(w => {
                  const cur = mondayOf(t) === w.monday;
                  return (
                    <a href={`#/harjoittelu?vk=${Math.round((new Date(w.monday).getTime() - new Date(mondayOf(t)).getTime()) / 6048e5)}`} class={`wk ${w.type} ${cur ? 'cur' : ''}`} title={`Vk ${w.week}: ${WEEK_TYPE_LABEL[w.type]} (määrä ${Math.round(w.volume * 100)} %)`}
                      onClick={e => { e.preventDefault(); location.hash = `#/harjoittelu?vk=${Math.round((new Date(w.monday).getTime() - new Date(mondayOf(t)).getTime()) / 6048e5)}`; }}>
                      <span class="bar-v" style={{ height: `${w.volume * 100}%` }} />
                      <span class="tiny">{w.week}</span>
                    </a>
                  );
                })}
              </div>
              <span class="tiny muted">{weeks[bi * 4].blockGoal}</span>
            </div>
          ))}
        </div>
        <div class="row wrap tiny muted" style={{ gap: '14px' }}>
          <span><i class="lg test" /> Testiviikko</span><span><i class="lg build" /> Kehitys</span><span><i class="lg deload" /> Kevyt viikko</span>
        </div>
        <p class="small text-2">Jokaisessa 4 viikon jaksossa on 2–3 kehitysviikkoa ja yksi kevyt tai testiviikko. Testiviikoilla mitataan nopeus, fyysiset testit ja lyöntidata samoissa olosuhteissa. Määrää ei lisätä motivaation perusteella – kehitys tapahtuu palautuessa.</p>
      </section>

      <section class="panel stack s">
        <span class="eyebrow">Pelikausi</span>
        <p class="text-2">Kauden aikana ohjelma kulkee 4 viikon sykleissä: 3 normaalia viikkoa + 1 kevyempi. Painopiste on kentällä, taitojen ylläpidossa ja voiman säilyttämisessä (2 lyhyttä voimasessiota viikossa). Kilpailua edeltävänä päivänä ei raskasta voimaa eikä nopeutta.</p>
      </section>

      <section class="stack">
        <div class="section-head"><h2>Etenemispolut</h2></div>
        <div class="grid-auto">
          {status.map(st => (
            <a class="panel stack s" href={`#/harjoittelu/polku/${st.trackId}`} style={{ textDecoration: 'none' }}>
              <div class="row between"><b>{st.name}</b><span class="tag">{st.phase}/{st.maxPhase}</span></div>
              <div class="bar ice"><i style={{ width: `${(st.phase / st.maxPhase) * 100}%` }} /></div>
              <span class="tiny muted">{st.reason}</span>
              {st.suggestion && <span class={`tag ${st.suggestion === 'advance' ? 'green' : 'amber'}`} style={{ alignSelf: 'flex-start' }}>{st.suggestion === 'advance' ? 'Valmis etenemään' : 'Harkitse helpotusta'}</span>}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

function TrackView({ id }: { id: string }) {
  const d = useData();
  const tr = track(id);
  if (!tr) return <Empty title="Polkua ei löytynyt" action={<a class="btn" href="#/harjoittelu/kausi">Takaisin</a>} />;
  const phases = trackPhases(id);
  const cur = d.profile.trackPhase[id] ?? 1;
  const drills = trackDrills(id);
  return (
    <div class="stack l" style={{ maxWidth: '820px' }}>
      <PageHead backTo="#/harjoittelu/kausi" eyebrow={`Polku · ${CATEGORY_LABEL[tr.category]}`} title={tr.name} sub={tr.description} />
      {phases.length > 0 ? phases.map(p => (
        <section class={`panel stack s ${p === cur ? 'cur-phase' : ''}`}>
          <div class="row between">
            <span class="eyebrow">{p === cur ? <span style={{ color: 'var(--red)' }}>Vaihe {p} · nyt</span> : `Vaihe ${p}`}</span>
            {p !== cur && <button class="btn small ghost" onClick={() => saveProfile({ trackPhase: { ...d.profile.trackPhase, [id]: p } }, `${tr.name}: vaihe ${p}`)}>Aseta nykyiseksi</button>}
          </div>
          <div class="list">
            {drills.filter(x => (x.phase ?? 1) === p).map(x => (
              <a class="list-item" href={`#/harjoittelu/harjoite/${x.id}`}>
                <div class="grow"><b class="small">{x.name}</b><div class="meta clamp-2">{x.goal}</div></div>
                <IconChevron class="chev" size={18} />
              </a>
            ))}
          </div>
        </section>
      )) : (
        <div class="list">{drills.map(x => <a class="list-item" href={`#/harjoittelu/harjoite/${x.id}`}><b class="small grow">{x.name}</b><IconChevron class="chev" size={18} /></a>)}</div>
      )}
      <p class="tiny muted">Etenemissääntö: kun 2 kolmesta viimeisestä suorituksesta täyttää onnistumiskriteerin, valmentaja ehdottaa seuraavaa vaihetta. Kolme peräkkäistä epäonnistumista → ehdotetaan helpotusta. Päätös on aina sinun.</p>
    </div>
  );
}

// =====================================================================
// Harjoitekirjasto
// =====================================================================
function filterDrills(q: string, cat: DrillCategory | 'all') {
  let list = allDrills().filter(x => cat === 'all' || x.category === cat);
  if (q.trim()) {
    list = list.map(x => ({ x, s: searchScore([x.name, x.goal, ...(x.tags ?? []), x.cues.join(' '), CATEGORY_LABEL[x.category]], q) }))
      .filter(r => r.s > 0).sort((a, b) => b.s - a.s).map(r => r.x);
  } else list = list.sort((a, b) => a.name.localeCompare(b.name, 'fi'));
  return list;
}

function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <div class="search">
      <IconSearch size={18} />
      <input class="input" type="search" value={value} placeholder={placeholder} aria-label={placeholder} onInput={e => onChange((e.target as HTMLInputElement).value)} />
    </div>
  );
}
function CategoryChips({ value, onChange }: { value: DrillCategory | 'all'; onChange: (v: DrillCategory | 'all') => void }) {
  const cats = [...new Set(allDrills().map(x => x.category))];
  return <Chips value={value} onChange={onChange} options={[{ v: 'all' as const, l: 'Kaikki' }, ...cats.map(c => ({ v: c, l: CATEGORY_LABEL[c] }))]} />;
}

function Library() {
  const [q, setQ] = useState(hashQuery().get('q') ?? '');
  const [cat, setCat] = useState<DrillCategory | 'all'>((hashQuery().get('k') as DrillCategory) ?? 'all');
  const list = useMemo(() => filterDrills(q, cat), [q, cat]);
  const p = useData().profile;
  return (
    <div class="stack l">
      <SearchBox value={q} onChange={setQ} placeholder="Hae: esim. draiveri, Hogan, puttaus, kyynärpää…" />
      <CategoryChips value={cat} onChange={setCat} />
      <div class="row between"><span class="small muted">{list.length} harjoitetta</span><a class="btn small outline" href="#/harjoittelu/oma-harjoite"><IconPlus size={16} /> Oma harjoite</a></div>
      <div class="grid-auto">
        {list.map(x => (
          <a class="panel drill-card" href={`#/harjoittelu/harjoite/${x.id}`}>
            <div class="row between"><span class="tag">{CATEGORY_LABEL[x.category]}</span><IntensityDots n={x.intensity} /></div>
            <b>{x.name}</b>
            <span class="small text-2 clamp-2">{x.goal}</span>
            <span class="tiny muted">{fmtMin(x.dose.durationMin)}{x.phase ? ` · vaihe ${x.phase}` : ''}{isCustom(x.id) ? ' · oma' : ''}{x.track && p.trackPhase[x.track] === x.phase ? ' · nykyinen vaihe' : ''}</span>
          </a>
        ))}
      </div>
      {!list.length && <Empty icon={<IconSearch />} title="Ei osumia">Kokeile toista hakusanaa tai kategoriaa.</Empty>}
      <section class="stack">
        <div class="section-head"><h2>Polut</h2></div>
        <div class="chips">{TRACKS.filter(tr => trackPhases(tr.id).length).map(tr => <a class="chip" href={`#/harjoittelu/polku/${tr.id}`}>{tr.name}</a>)}</div>
      </section>
    </div>
  );
}

function DrillDetail({ id }: { id: string }) {
  const d = useData();
  const dr = drill(id);
  const [tab, setTab] = useState<'ohje' | 'syva' | 'video' | 'historia'>('ohje');
  const [del, setDel] = useState(false);
  const history = useMemo(() => d.workouts.flatMap(w => w.entries.filter(e => e.drillId === id && !e.skipped).map(e => ({ date: w.date, e }))).sort((a, b) => a.date.localeCompare(b.date)), [d.workouts, id]);
  if (!dr) return <Empty title="Harjoitetta ei löytynyt" action={<a class="btn" href="#/harjoittelu/kirjasto">Kirjasto</a>} />;
  const vals = history.map(h => h.e.metricValue).filter((v): v is number => v !== undefined);
  const custom = isCustom(dr.id);
  return (
    <div class="stack l">
      <PageHead backTo="#/harjoittelu/kirjasto" eyebrow={<>{CATEGORY_LABEL[dr.category]}{dr.track ? ` · ${track(dr.track)?.name ?? ''}` : ''}</>} title={dr.name} sub={dr.goal}
        right={custom ? <><a class="icon-btn" aria-label="Muokkaa" href={`#/harjoittelu/oma-harjoite/${dr.id}`}><IconEdit /></a><button class="icon-btn" aria-label="Poista" onClick={() => setDel(true)}><IconTrash /></button></> : undefined} />
      <div class="split">
        <div class="stack l">
          {dr.animation ? <FigureAnim clipId={dr.animation} label={dr.club} /> : <div class="stage" style={{ padding: '30px', textAlign: 'center' }}><span class="small muted">Tälle harjoitteelle ei ole animaatiota – katso ohjeet ja videot.</span></div>}
          <a class="btn primary block" href={`#/sessio/harjoite/${dr.id}`}><IconPlay size={18} /> Tee tämä harjoite nyt</a>
        </div>
        <div class="stack l">
          <div class="seg full">
            {(['ohje', 'syva', 'video', 'historia'] as const).map(k => <button aria-pressed={tab === k} onClick={() => setTab(k)}>{k === 'ohje' ? 'Ohje' : k === 'syva' ? 'Syvemmin' : k === 'video' ? 'Videot' : `Historia${history.length ? ` (${history.length})` : ''}`}</button>)}
          </div>
          {tab === 'ohje' && (
            <div class="stack l">
              <section class="stack s"><span class="eyebrow">Suoritus</span><ol class="cues">{dr.cues.map(c => <li>{c}</li>)}</ol>{dr.feel && <p class="small" style={{ color: 'var(--ice)' }}>Tuntuma: <i>{dr.feel}</i></p>}</section>
              <div class="grid-2">
                <div class="stack s"><span class="eyebrow">Annos</span><b>{doseText(dr)}</b></div>
                <div class="stack s"><span class="eyebrow">Mittari</span><b class="small">{dr.metric.label}</b>{dr.metric.target && <span class="tiny muted">Tavoite {dr.metric.target}</span>}</div>
              </div>
              <div class="stack s"><span class="eyebrow">Onnistuminen</span><p class="small text-2">{dr.successCriteria}</p></div>
              {dr.safety && <p class="small" style={{ color: 'var(--amber)' }}>{dr.safety}</p>}
              <div class="row wrap"><EvidenceTag level={dr.evidence} /><span class="tiny muted">{EVIDENCE_LABEL[dr.evidence]}</span></div>
            </div>
          )}
          {tab === 'syva' && <DrillDeep d={dr} />}
          {tab === 'video' && <DrillVideos d={dr} />}
          {tab === 'historia' && (
            <div class="stack">
              {vals.length > 1 && <div class="panel row between"><span class="small muted">{dr.metric.label}</span><Sparkline values={vals} width={160} height={36} /></div>}
              {!history.length && <Empty title="Ei vielä kirjauksia">Kirjaukset näkyvät täällä, kun teet harjoitteen sessiossa.</Empty>}
              <div class="list">
                {[...history].reverse().map(h => (
                  <div class="list-item">
                    <div class="grow"><b class="small">{fmtDate(h.date, { year: true })}</b><div class="meta">{h.e.metricValue !== undefined ? `${fmt(h.e.metricValue, 1)} ${dr.metric.unit ?? ''}` : h.e.sets.length ? `${h.e.sets.length} sarjaa` : '–'}{h.e.note ? ` · ${h.e.note}` : ''}</div></div>
                    {h.e.success !== undefined && <span class={`tag ${h.e.success ? 'green' : 'amber'}`}>{h.e.success ? 'Onnistui' : 'Ei vielä'}</span>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <Confirm open={del} title="Poista oma harjoite?" body="Harjoite poistetaan kirjastosta. Aiemmat kirjaukset säilyvät. Voit kumota poiston." confirmLabel="Poista" danger
        onConfirm={async () => { await remove('customDrills', dr.id, 'Harjoite poistettu'); go('/harjoittelu/kirjasto'); }} onClose={() => setDel(false)} />
    </div>
  );
}

// =====================================================================
// Oma harjoite
// =====================================================================
const METRIC_TYPES: { v: MetricType; l: string }[] = [
  { v: 'count', l: 'Lukumäärä' }, { v: 'percent', l: 'Prosentti' }, { v: 'number', l: 'Luku' }, { v: 'speed', l: 'Nopeus' },
  { v: 'distance', l: 'Matka' }, { v: 'time', l: 'Aika' }, { v: 'scale', l: 'Asteikko 1–5' }, { v: 'pass', l: 'Onnistui / ei' },
];

function CustomDrillEditor({ id }: { id?: string }) {
  const d = useData();
  const existing = id ? d.customDrills.find(x => x.id === id) : undefined;
  const [x, setX] = useState<CustomDrill>(() => existing ?? {
    id: uid('own'), custom: true, createdAt: nowIso(), name: '', category: 'swing', goal: '', cues: [], dose: { durationMin: 15 }, intensity: 2,
    metric: { label: 'Onnistuneet / 10', type: 'count', unit: '/10', targetValue: 7, target: '7/10' }, successCriteria: '', commonErrors: [], progression: '',
    equipment: ['club', 'balls'], locations: ['range', 'sim'], evidence: 'hypoteesi',
  });
  const [cuesTxt, setCuesTxt] = useState(x.cues.join('\n'));
  const [errTxt, setErrTxt] = useState(x.commonErrors.join('\n'));
  const ok = x.name.trim() && x.goal.trim();
  return (
    <div class="stack l" style={{ maxWidth: '760px' }}>
      <PageHead backTo="#/harjoittelu/kirjasto" eyebrow={existing ? 'Muokkaa omaa harjoitetta' : 'Uusi oma harjoite'} title={x.name || 'Oma harjoite'} sub="Omat harjoitteet toimivat kuten valmiit: niitä voi lisätä sessioihin, kirjata ja seurata." />
      <section class="panel stack">
        <TextField label="Nimi" value={x.name} onChange={v => setX({ ...x, name: v })} />
        <div class="grid-2">
          <Select label="Kategoria" value={x.category} onChange={v => setX({ ...x, category: v })} options={(Object.keys(CATEGORY_LABEL) as DrillCategory[]).map(c => ({ v: c, l: CATEGORY_LABEL[c] }))} />
          <Select label="Animaatio" value={x.animation ?? ''} onChange={v => setX({ ...x, animation: v || undefined })} options={[{ v: '', l: 'Ei animaatiota' }, ...CLIPS.map(c => ({ v: c.id, l: c.name }))]} />
        </div>
        <TextField label="Tavoite (yksi lause)" value={x.goal} onChange={v => setX({ ...x, goal: v })} />
        <TextField label="Suoritusohjeet (yksi per rivi)" value={cuesTxt} multiline onChange={v => { setCuesTxt(v); setX({ ...x, cues: v.split('\n').map(s => s.trim()).filter(Boolean) }); }} />
        <TextField label="Tuntuma (valinnainen)" value={x.feel ?? ''} onChange={v => setX({ ...x, feel: v || undefined })} />
      </section>
      <section class="panel stack">
        <span class="eyebrow">Annos</span>
        <div class="grid-2">
          <Stepper label="Kesto" unit="min" value={x.dose.durationMin} onChange={v => setX({ ...x, dose: { ...x.dose, durationMin: v ?? 5 } })} step={5} min={5} max={240} />
          <Stepper label="Sarjat" value={x.dose.sets} onChange={v => setX({ ...x, dose: { ...x.dose, sets: v } })} min={0} max={20} />
          <TextField label="Toistot" value={x.dose.reps ?? ''} onChange={v => setX({ ...x, dose: { ...x.dose, reps: v || undefined } })} />
          <Stepper label="Pallot" value={x.dose.balls} onChange={v => setX({ ...x, dose: { ...x.dose, balls: v } })} step={5} min={0} max={500} />
          <Stepper label="Lepo sarjojen välillä" unit="s" value={x.dose.restSec} onChange={v => setX({ ...x, dose: { ...x.dose, restSec: v } })} step={15} min={0} max={600} />
          <Stepper label="Työaika" unit="s" value={x.dose.workSec} onChange={v => setX({ ...x, dose: { ...x.dose, workSec: v } })} step={5} min={0} max={600} />
        </div>
        <Scale label="Intensiteetti" value={x.intensity} onChange={v => setX({ ...x, intensity: v as CustomDrill['intensity'] })} low="Hyvin kevyt" high="Maksimaalinen" />
      </section>
      <section class="panel stack">
        <span class="eyebrow">Mittari ja onnistuminen</span>
        <div class="grid-2">
          <TextField label="Mittarin nimi" value={x.metric.label} onChange={v => setX({ ...x, metric: { ...x.metric, label: v } })} />
          <Select label="Tyyppi" value={x.metric.type} onChange={v => setX({ ...x, metric: { ...x.metric, type: v } })} options={METRIC_TYPES} />
          <TextField label="Yksikkö" value={x.metric.unit ?? ''} onChange={v => setX({ ...x, metric: { ...x.metric, unit: v || undefined } })} />
          <NumField label="Tavoitearvo" value={x.metric.targetValue} onChange={v => setX({ ...x, metric: { ...x.metric, targetValue: v, target: v !== undefined ? `${v}${x.metric.unit ?? ''}` : undefined } })} />
        </div>
        <Seg2 value={x.metric.higherIsBetter === false ? 'low' : 'high'} onChange={v => setX({ ...x, metric: { ...x.metric, higherIsBetter: v === 'high' } })} />
        <TextField label="Onnistumiskriteeri" value={x.successCriteria} onChange={v => setX({ ...x, successCriteria: v })} multiline />
        <TextField label="Yleisimmät virheet (yksi per rivi)" value={errTxt} multiline onChange={v => { setErrTxt(v); setX({ ...x, commonErrors: v.split('\n').map(s => s.trim()).filter(Boolean) }); }} />
        <TextField label="Milloin edetään" value={x.progression} onChange={v => setX({ ...x, progression: v })} />
      </section>
      <section class="panel stack">
        <span class="eyebrow">Välineet ja paikat</span>
        <EquipmentPicker value={x.equipment} onChange={(v: Equipment[]) => setX({ ...x, equipment: v })} />
        <LocationPicker value={x.locations} onChange={(v: Location[]) => setX({ ...x, locations: v })} />
      </section>
      <div class="row" style={{ justifyContent: 'flex-end' }}>
        <a class="btn ghost" href="#/harjoittelu/kirjasto">Peruuta</a>
        <button class="btn primary" disabled={!ok} onClick={async () => {
          await save('customDrills', { ...x, successCriteria: x.successCriteria || x.metric.label, progression: x.progression || '–' }, existing ? 'Harjoite päivitetty' : 'Harjoite lisätty');
          go(`/harjoittelu/harjoite/${x.id}`, true);
        }}><IconCheck size={18} /> Tallenna</button>
      </div>
    </div>
  );
}
function Seg2({ value, onChange }: { value: 'high' | 'low'; onChange: (v: 'high' | 'low') => void }) {
  return <div class="seg"><button aria-pressed={value === 'high'} onClick={() => onChange('high')}>Suurempi on parempi</button><button aria-pressed={value === 'low'} onClick={() => onChange('low')}>Pienempi on parempi</button></div>;
}

// =====================================================================
// Tietopankki ja sanasto
// =====================================================================
const ART_CAT: Record<string, string> = {
  biomekaniikka: 'Biomekaniikka', 'mailan-toiminta': 'Mailan toiminta', nopeus: 'Nopeus', osuma: 'Osuma', 'pallon-lento': 'Pallon lento',
  'draiveri-vs-raudat': 'Draiveri vs. raudat', 'lavan-hallinta': 'Lavan hallinta', 'motorinen-oppiminen': 'Motorinen oppiminen', jaksotus: 'Jaksotus',
  voima: 'Voima', nopeusharjoittelu: 'Nopeusharjoittelu', liikkuvuus: 'Liikkuvuus', palautuminen: 'Palautuminen', lahipeli: 'Lähipeli',
  puttaaminen: 'Puttaaminen', strategia: 'Strategia', henkinen: 'Henkinen', mittarit: 'Mittarit', valineet: 'Välineet', hogan: 'Hogan',
  kasivarret: 'Käsivarret', ravinto: 'Ravinto', terveys: 'Terveys',
};

function Knowledge() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const [mode, setMode] = useState<'art' | 'gl'>('art');
  const arts = useMemo(() => {
    let l = ARTICLES.filter(a => cat === 'all' || a.category === cat);
    if (q.trim()) l = l.map(a => ({ a, s: searchScore([a.title, a.summary, ...(a.keywords ?? []), a.body, a.practice], q) })).filter(r => r.s > 0).sort((x, y) => y.s - x.s).map(r => r.a);
    return l;
  }, [q, cat]);
  const terms = useMemo(() => {
    const l = q.trim() ? TERMS.map(t => ({ t, s: searchScore([t.term, t.en ?? '', t.definition, t.practical], q) })).filter(r => r.s > 0).sort((x, y) => y.s - x.s).map(r => r.t) : [...TERMS].sort((a, b) => a.term.localeCompare(b.term, 'fi'));
    return l;
  }, [q]);
  const cats = [...new Set(ARTICLES.map(a => a.category))];
  return (
    <div class="stack l">
      <SearchBox value={q} onChange={setQ} placeholder="Hae tietopankista: esim. smash, ylinopeus, kyynärpää…" />
      <div class="seg"><button aria-pressed={mode === 'art'} onClick={() => setMode('art')}>Artikkelit ({arts.length})</button><button aria-pressed={mode === 'gl'} onClick={() => setMode('gl')}>Sanasto ({terms.length})</button></div>
      {mode === 'art' ? (
        <>
          <Chips value={cat} onChange={setCat} options={[{ v: 'all', l: 'Kaikki' }, ...cats.map(c => ({ v: c, l: ART_CAT[c] ?? c }))]} />
          <div class="grid-auto">
            {arts.map(a => (
              <a class="panel drill-card" href={`#/harjoittelu/artikkeli/${a.id}`}>
                <div class="row between"><span class="tag">{ART_CAT[a.category] ?? a.category}</span><EvidenceTag level={a.evidence} /></div>
                <b>{a.title}</b>
                <span class="small text-2 clamp-2">{a.summary}</span>
              </a>
            ))}
          </div>
          {!arts.length && <Empty icon={<IconBook />} title="Ei osumia" />}
          <p class="tiny muted">Näytön tasot: <b>Tutkimus</b> = vertaisarvioitu näyttö · <b>Asiantuntija</b> = laaja valmennuskonsensus · <b>Mielikuva</b> = toimiva tuntuma, ei väite mekaniikasta · <b>Hypoteesi</b> = testattava oletus.</p>
        </>
      ) : (
        <div class="list">
          {terms.map(t => (
            <details class="gloss">
              <summary><b>{t.term}</b>{t.en && t.en !== t.term ? <span class="muted small"> · {t.en}</span> : null}</summary>
              <div class="stack s" style={{ padding: '4px 0 14px' }}>
                <p class="text-2">{t.definition}</p>
                <p class="small"><b>Käytännössä:</b> {t.practical}</p>
                {t.typical && <p class="small muted">Tyypillisesti: {t.typical}</p>}
                {t.articleId && article(t.articleId) && <a class="small" href={`#/harjoittelu/artikkeli/${t.articleId}`} style={{ color: 'var(--ice)' }}>Lue lisää: {article(t.articleId)!.title}</a>}
              </div>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}

function ArticleView({ id }: { id: string }) {
  const a = article(id);
  if (!a) return <Empty title="Artikkelia ei löytynyt" action={<a class="btn" href="#/harjoittelu/tieto">Tietopankki</a>} />;
  return (
    <article class="stack l" style={{ maxWidth: '760px' }}>
      <PageHead backTo="#/harjoittelu/tieto" eyebrow={ART_CAT[a.category] ?? a.category} title={a.title} sub={a.summary} right={<EvidenceTag level={a.evidence} />} />
      <Markdown text={a.body} />
      <section class="panel stack s" style={{ borderColor: 'var(--ice)' }}><span class="eyebrow" style={{ color: 'var(--ice)' }}>Omassa harjoittelussa</span><Markdown text={a.practice} /></section>
      {a.drills?.length ? (
        <section class="stack s"><span class="eyebrow">Liittyvät harjoitteet</span>
          <div class="chips">{a.drills.map(x => drill(x)).filter(Boolean).map(x => <a class="chip" href={`#/harjoittelu/harjoite/${x!.id}`}>{x!.name}</a>)}</div>
        </section>
      ) : null}
      {a.related?.length ? (
        <section class="stack s"><span class="eyebrow">Lue myös</span>
          <div class="list">{a.related.map(r => article(r)).filter(Boolean).map(r => <a class="list-item" href={`#/harjoittelu/artikkeli/${r!.id}`}><span class="grow small">{r!.title}</span><IconChevron class="chev" size={16} /></a>)}</div>
        </section>
      ) : null}
      <section class="stack s">
        <span class="eyebrow">Lähteet</span>
        <ul class="small text-2" style={{ margin: 0, paddingLeft: '18px' }}>
          {a.sources.map(s => <li>{s.author ? `${s.author}${s.year ? ` ${s.year}` : ''}. ` : ''}{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a> : s.title}{s.note ? <span class="muted"> – {s.note}</span> : null}</li>)}
        </ul>
        <p class="tiny muted">Lähdeviitteet on koottu sovelluksen sisältöä laadittaessa. Tarkista alkuperäislähde ennen kuin nojaat yksittäiseen lukuun.</p>
      </section>
    </article>
  );
}

// =====================================================================
// Fyysiset testit
// =====================================================================
const AREA_LABEL: Record<AssessmentTest['area'], string> = { mobility: 'Liikkuvuus', strength: 'Voima', balance: 'Tasapaino', core: 'Keskivartalo', speed: 'Nopeus', power: 'Räjähtävyys', health: 'Terveys' };
const UNIT: Record<AssessmentTest['measure']['type'], string> = { pass3: '0–2', cm: 'cm', deg: '°', sec: 's', kg: 'kg', reps: 'toistoa', mph: 'mph', m: 'm', scale: '1–5' };

export function rateResult(t: AssessmentTest, v?: number): 'good' | 'ok' | 'limited' | null {
  if (v === undefined) return null;
  if (t.measure.type === 'pass3') return v >= 2 ? 'good' : v >= 1 ? 'ok' : 'limited';
  const th = t.thresholds;
  if (!th) return null;
  if (th.higherIsBetter) return v >= th.good ? 'good' : v >= th.ok ? 'ok' : 'limited';
  return v <= th.good ? 'good' : v <= th.ok ? 'ok' : 'limited';
}
export const RATE_LABEL = { good: 'Hyvä', ok: 'Riittävä', limited: 'Rajoittunut' } as const;
export const RATE_CLASS = { good: 'green', ok: 'ice', limited: 'amber' } as const;

export function resultValue(t: AssessmentTest, r: AssessmentResult): number | undefined {
  if (!t.bilateral) return r.value;
  const xs = [r.left, r.right].filter((x): x is number => x !== undefined);
  if (!xs.length) return undefined;
  return t.thresholds?.higherIsBetter === false ? Math.max(...xs) : Math.min(...xs);
}

function Tests() {
  const d = useData();
  const [open, setOpen] = useState<AssessmentTest | null>(null);
  const latest = useMemo(() => {
    const m = new Map<string, { date: string; r: AssessmentResult }>();
    for (const a of [...d.assessments].sort((x, y) => x.date.localeCompare(y.date))) for (const r of a.results) m.set(r.testId, { date: a.date, r });
    return m;
  }, [d.assessments]);
  const areas = [...new Set(TESTS.map(t => t.area))];
  return (
    <div class="stack l">
      <section class="hero stack">
        <span class="eyebrow">Alkuarviointi & uudelleentestaus</span>
        <p class="text-2">Testaa samoissa olosuhteissa 6–8 viikon välein (testiviikoilla). Tulokset ohjaavat ohjelmaan lisättäviä liikkuvuus- ja voimaharjoitteita. Testit eivät ole diagnooseja.</p>
        <div class="row wrap">
          <a class="btn primary" href="#/harjoittelu/testikerta"><IconRuler size={18} /> Aloita testikerta</a>
          <a class="btn ghost" href="#/kehitys/kunto">Tuloshistoria</a>
        </div>
      </section>
      {areas.map(ar => (
        <section class="stack s">
          <div class="section-head"><h2>{AREA_LABEL[ar]}</h2></div>
          <div class="list">
            {TESTS.filter(t => t.area === ar).map(t => {
              const l = latest.get(t.id);
              const rate = l ? rateResult(t, resultValue(t, l.r)) : null;
              return (
                <button class="list-item" onClick={() => setOpen(t)}>
                  <div class="grow"><b class="small">{t.name}</b><div class="meta clamp-2">{t.purpose}</div></div>
                  {l ? <span class={`tag ${rate ? RATE_CLASS[rate] : ''}`}>{fmtResult(t, l.r)}</span> : <span class="tag">Ei testattu</span>}
                </button>
              );
            })}
          </div>
        </section>
      ))}
      {open && <TestSheet t={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

export function fmtResult(t: AssessmentTest, r: AssessmentResult) {
  const u = t.measure.unit ?? UNIT[t.measure.type];
  if (t.bilateral) return `V ${r.left ?? '–'} / O ${r.right ?? '–'} ${u}`;
  return `${r.value ?? '–'} ${u}`;
}

function TestSheet({ t, onClose }: { t: AssessmentTest; onClose: () => void }) {
  return (
    <Sheet open onClose={onClose} title={t.name} wide>
      <div class="stack l">
        <div class="row wrap"><span class="tag">{AREA_LABEL[t.area]}</span><EvidenceTag level={t.evidence} /></div>
        <p class="text-2">{t.purpose}</p>
        {t.animation && <FigureAnim clipId={t.animation} />}
        <section class="stack s"><span class="eyebrow">Suoritus</span><ol class="cues">{t.howTo.map(h => <li style={{ fontSize: '14px', fontWeight: 500 }}>{h}</li>)}</ol></section>
        {t.safety && <p class="small" style={{ color: 'var(--amber)' }}>{t.safety}</p>}
        <section class="stack s"><span class="eyebrow">Tulkinta</span><p class="small text-2">{t.interpretation}</p>
          {t.thresholds && <p class="tiny muted">Rajat: hyvä {t.thresholds.higherIsBetter ? '≥' : '≤'} {t.thresholds.good}, riittävä {t.thresholds.higherIsBetter ? '≥' : '≤'} {t.thresholds.ok} {t.measure.unit ?? UNIT[t.measure.type]}{t.asymmetryPct ? ` · puoliero yli ${t.asymmetryPct} % huomioidaan` : ''}</p>}
        </section>
        {t.ifLimited.length > 0 && (
          <section class="stack s"><span class="eyebrow">Jos rajoittunut</span>
            <div class="chips">{t.ifLimited.map(x => drill(x)).filter(Boolean).map(x => <a class="chip" href={`#/harjoittelu/harjoite/${x!.id}`} onClick={onClose}>{x!.name}</a>)}</div>
          </section>
        )}
        {t.sources?.length ? <ul class="tiny muted" style={{ margin: 0, paddingLeft: '18px' }}>{t.sources.map(s => <li>{s}</li>)}</ul> : null}
      </div>
    </Sheet>
  );
}

function AssessmentRunner() {
  const d = useData();
  const areas = [...new Set(TESTS.map(t => t.area))];
  const [sel, setSel] = useState<string[]>(() => TESTS.filter(t => t.area !== 'speed').map(t => t.id));
  const [step, setStep] = useState(-1);
  const [results, setResults] = useState<Record<string, AssessmentResult>>({});
  const [date, setDate] = useState(today());
  const [notes, setNotes] = useState('');
  const list = TESTS.filter(t => sel.includes(t.id));
  const prev = (id: string) => {
    for (const a of [...d.assessments].sort((x, y) => y.date.localeCompare(x.date))) { const r = a.results.find(r => r.testId === id); if (r) return { date: a.date, r }; }
    return null;
  };

  if (step === -1) {
    return (
      <div class="stack l" style={{ maxWidth: '760px' }}>
        <PageHead backTo="#/harjoittelu/testit" eyebrow="Testikerta" title="Valitse testit" sub="Tee testit lämmittelyn jälkeen, samassa järjestyksessä ja samoilla välineillä kuin aiemmin. Ohita testi, jos se aiheuttaa kipua." />
        <Field label="Päivä"><input class="input" type="date" value={date} onInput={e => setDate((e.target as HTMLInputElement).value || today())} /></Field>
        {areas.map(ar => (
          <section class="stack s">
            <div class="row between"><span class="eyebrow">{AREA_LABEL[ar]}</span>
              <button class="btn small ghost" onClick={() => { const ids = TESTS.filter(t => t.area === ar).map(t => t.id); const all = ids.every(i => sel.includes(i)); setSel(all ? sel.filter(s => !ids.includes(s)) : [...new Set([...sel, ...ids])]); }}>Valitse kaikki / ei mitään</button>
            </div>
            <div class="chips" style={{ flexWrap: 'wrap', overflow: 'visible' }}>
              {TESTS.filter(t => t.area === ar).map(t => <button class="chip" aria-pressed={sel.includes(t.id)} onClick={() => setSel(sel.includes(t.id) ? sel.filter(s => s !== t.id) : [...sel, t.id])}>{t.name}</button>)}
            </div>
          </section>
        ))}
        <button class="btn primary xl block" disabled={!list.length} onClick={() => setStep(0)}>Aloita ({list.length} testiä)</button>
      </div>
    );
  }

  if (step >= list.length) {
    const done = Object.values(results).filter(r => r.value !== undefined || r.left !== undefined || r.right !== undefined || r.painful);
    return (
      <div class="stack l" style={{ maxWidth: '760px' }}>
        <PageHead eyebrow="Testikerta" title="Yhteenveto" />
        <div class="list">
          {list.map(t => { const r = results[t.id]; const rate = r ? rateResult(t, resultValue(t, r)) : null; return (
            <div class="list-item"><div class="grow"><b class="small">{t.name}</b><div class="meta">{r ? fmtResult(t, r) : 'Ohitettu'}{r?.painful ? ' · kipua' : ''}</div></div>{rate && <span class={`tag ${RATE_CLASS[rate]}`}>{RATE_LABEL[rate]}</span>}</div>
          ); })}
        </div>
        <TextField label="Muistiinpanot" value={notes} onChange={setNotes} multiline />
        <div class="row" style={{ justifyContent: 'flex-end' }}>
          <button class="btn ghost" onClick={() => setStep(list.length - 1)}>Takaisin</button>
          <button class="btn primary" disabled={!done.length} onClick={async () => {
            const a: Assessment = { id: uid('as'), date, createdAt: nowIso(), results: done, notes: notes.trim() || undefined };
            await save('assessments', a, 'Testikerta tallennettu');
            go('/kehitys/kunto', true);
          }}><IconCheck size={18} /> Tallenna ({done.length})</button>
        </div>
      </div>
    );
  }

  const t = list[step];
  const r = results[t.id] ?? { testId: t.id };
  const setR = (p: Partial<AssessmentResult>) => setResults({ ...results, [t.id]: { ...r, ...p } });
  const pv = prev(t.id);
  const u = t.measure.unit ?? UNIT[t.measure.type];
  const asym = t.bilateral && r.left !== undefined && r.right !== undefined && Math.max(r.left, r.right) > 0 ? Math.abs(r.left - r.right) / Math.max(r.left, r.right) * 100 : null;
  const stepSize = t.measure.type === 'deg' ? 5 : t.measure.type === 'kg' ? 1 : t.measure.type === 'cm' ? 1 : t.measure.type === 'mph' ? 0.5 : 1;
  const input = (label: string, v: number | undefined, on: (v: number | undefined) => void) => t.measure.type === 'pass3'
    ? <Field label={label}><div class="seg full">{[0, 1, 2].map(n => <button aria-pressed={v === n} onClick={() => on(n)}>{n === 0 ? 'Ei onnistu' : n === 1 ? 'Osittain' : 'Onnistuu'}</button>)}</div></Field>
    : <Stepper label={label} unit={u} value={v} onChange={on} step={stepSize} min={t.measure.type === 'cm' ? -100 : 0} max={1000} decimals={1} />;
  return (
    <div class="stack l" style={{ maxWidth: '760px' }}>
      <div class="topbar"><button class="icon-btn" aria-label="Takaisin" onClick={() => setStep(step - 1)}><IconBack /></button><span class="eyebrow">{step + 1}/{list.length} · {AREA_LABEL[t.area]}</span><span style={{ width: '42px' }} /></div>
      <div class="bar"><i style={{ width: `${((step + 1) / list.length) * 100}%` }} /></div>
      <h1 style={{ fontSize: '30px' }}>{t.name}</h1>
      <p class="text-2">{t.purpose}</p>
      {t.animation && <FigureAnim clipId={t.animation} />}
      <ol class="cues">{t.howTo.map(h => <li style={{ fontSize: '14px', fontWeight: 500 }}>{h}</li>)}</ol>
      {t.safety && <p class="small" style={{ color: 'var(--amber)' }}>{t.safety}</p>}
      <section class="panel stack">
        {t.bilateral ? <div class="grid-2">{input('Vasen', r.left, v => setR({ left: v }))}{input('Oikea', r.right, v => setR({ right: v }))}</div> : input('Tulos', r.value, v => setR({ value: v }))}
        {asym !== null && t.asymmetryPct && asym > t.asymmetryPct && <p class="small" style={{ color: 'var(--amber)' }}>Puoliero {Math.round(asym)} % (raja {t.asymmetryPct} %).</p>}
        {pv && <p class="tiny muted">Edellinen {fmtDate(pv.date, { year: true })}: {fmtResult(t, pv.r)}</p>}
        <button class="list-item" role="switch" aria-checked={!!r.painful} onClick={() => setR({ painful: !r.painful })}><span class="grow">Testi aiheutti kipua</span><span class="toggle" aria-checked={!!r.painful} /></button>
        {r.painful && <p class="small" style={{ color: 'var(--amber)' }}>Kirjaa kivun sijainti muistiinpanoon. Toistuva kipu → arvio fysioterapeutilla tai lääkärillä.</p>}
        <TextField label="Muistiinpano" value={r.note ?? ''} onChange={v => setR({ note: v || undefined })} />
      </section>
      <div class="row">
        <button class="btn ghost" onClick={() => { const n = { ...results }; delete n[t.id]; setResults(n); setStep(step + 1); }}>Ohita</button>
        <button class="btn primary grow" onClick={() => setStep(step + 1)}>{step < list.length - 1 ? 'Seuraava' : 'Yhteenveto'}</button>
      </div>
    </div>
  );
}
