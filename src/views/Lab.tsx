/**
 * Swing Lab: lyöntiajatusten (A–F + omat) testaus vertailutesteillä, tulosten analyysi
 * ja omat videot (hidastus, ruutu kerrallaan, apuviivat, rinnakkaisvertailu).
 * Ei automaattista videoanalyysiä – kaikki arviot perustuvat syötettyyn dataan tai omaan katseluun.
 */
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { go, useData } from '../app/hooks';
import type { AppData } from '../data/store';
import { getState, remove, save } from '../data/store';
import { BUILTIN_HYPOTHESES, drill } from '../content';
import type { SwingHypothesis } from '../content/types';
import type { HypothesisRecord, Shot, ShotSession, VideoRecord } from '../data/models';
import { analyzeTechniques, balancedOrder, compare, LAB_METRICS, shotValue, type LabMetric } from '../engine/lab';
import { fmtDate, today } from '../lib/date';
import { nowIso, uid } from '../lib/id';
import { clean, fmt } from '../lib/stats';
import { BoxCompare, DispersionPlot, StrikeMap } from '../ui/charts';
import { Confirm, DemoTag, Empty, EvidenceTag, Field, PageHead, Scale, Select, Sheet, Stepper, TextField, toast } from '../ui/kit';
import { Markdown } from '../ui/md';
import { Tabs, hashQuery } from '../ui/tabs';
import {
  IconCamera, IconCheck, IconChevron, IconCompare, IconLab, IconLine, IconPause, IconPlay, IconPlus, IconStep, IconStepBack, IconTrash, IconUpload, IconVideo, IconEdit,
} from '../ui/icons';

// ---------------------------------------------------------------------
// Hypoteesit
// ---------------------------------------------------------------------
export type HypStatus = HypothesisRecord['status'];
export const STATUS_LABEL: Record<HypStatus, string> = { testing: 'Testissä', promising: 'Lupaava', adopted: 'Käytössä', rejected: 'Hylätty', paused: 'Tauolla' };
const STATUS_CLASS: Record<HypStatus, string> = { testing: 'ice', promising: 'green', adopted: 'red', rejected: '', paused: 'amber' };

export interface Hyp extends SwingHypothesis { status: HypStatus; notes: HypothesisRecord['notes']; recordId?: string; demo?: boolean }

export function hypotheses(d: AppData): Hyp[] {
  const builtin: Hyp[] = BUILTIN_HYPOTHESES.map(h => {
    const r = d.hypotheses.find(x => x.baseId === h.id);
    return { ...h, status: r?.status ?? 'testing', notes: r?.notes ?? [], recordId: r?.id };
  });
  const custom: Hyp[] = d.hypotheses.filter(r => !r.baseId).map(r => ({
    id: r.id, code: r.code ?? '?', name: r.name ?? 'Oma hypoteesi', summary: r.summary ?? '', cues: r.cues ?? [], whatToFeel: r.whatToFeel ?? '',
    biomechanics: r.biomechanics ?? '', risks: r.risks ?? [], videoCheckpoints: r.videoCheckpoints ?? [], keyMetrics: r.keyMetrics ?? [],
    evidence: 'hypoteesi', drills: r.drills ?? [], custom: true, status: r.status, notes: r.notes, recordId: r.id, demo: r.demo,
  }));
  return [...builtin, ...custom];
}

const PALETTE = ['var(--text-2)', 'var(--red)', 'var(--ice)', 'var(--amber)', 'var(--violet)', 'var(--green)', '#e879f9', '#94a3b8'];
export function hypColor(all: Hyp[], id: string) {
  const i = all.findIndex(h => h.id === id);
  return PALETTE[(i < 0 ? 7 : i) % PALETTE.length];
}

async function setHypStatus(h: Hyp, status: HypStatus) {
  const d = getState();
  const rec: HypothesisRecord = h.recordId ? { ...d.hypotheses.find(x => x.id === h.recordId)!, status, updatedAt: nowIso() } : { id: uid('hr'), baseId: h.id, status, notes: [], updatedAt: nowIso() };
  await save('hypotheses', rec, `${h.code}: ${STATUS_LABEL[status]}`);
}
async function addHypNote(h: Hyp, text: string) {
  const d = getState();
  const base: HypothesisRecord = h.recordId ? d.hypotheses.find(x => x.id === h.recordId)! : { id: uid('hr'), baseId: h.id, status: h.status, notes: [], updatedAt: nowIso() };
  await save('hypotheses', { ...base, notes: [...base.notes, { id: uid('n'), date: today(), text }], updatedAt: nowIso() }, 'Muistiinpano lisätty');
}
async function removeHypNote(h: Hyp, noteId: string) {
  const d = getState();
  const base = h.recordId ? d.hypotheses.find(x => x.id === h.recordId) : undefined;
  if (base) await save('hypotheses', { ...base, notes: base.notes.filter(n => n.id !== noteId), updatedAt: nowIso() }, 'Muistiinpano poistettu');
}

const TABS = [
  { href: '#/lab', key: '', label: 'Hypoteesit' },
  { href: '#/lab/testit', key: 'testit', label: 'Vertailutestit' },
  { href: '#/lab/videot', key: 'videot', label: 'Videot' },
];

export function Lab({ route }: { route: string[] }) {
  const [sub, id] = route;
  if (sub === 'hypoteesi' && id === 'uusi') return <HypEditor />;
  if (sub === 'hypoteesi' && id) return <HypDetail id={id} />;
  if (sub === 'muokkaa-hypoteesi' && id) return <HypEditor id={id} />;
  if (sub === 'testi' && id) return <TestRun id={id} />;
  if (sub === 'testi') return <TestSetup />;
  if (sub === 'video' && id) return <VideoPlayer id={id} />;
  if (sub === 'vertaa') return <VideoCompare />;
  const key = sub === 'testit' || sub === 'videot' ? sub : '';
  return (
    <div class="stack l">
      <PageHead eyebrow="Swing Lab" title={key === '' ? 'Hypoteesit' : key === 'testit' ? 'Vertailutestit' : 'Omat videot'}
        sub={key === '' ? 'Jokainen lyöntiajatus on hypoteesi, kunnes oma data tukee sitä. Testaa vuorottelevin lohkoin, toista eri päivinä ja päätä vasta sitten.' : undefined} />
      <Tabs items={TABS} current={key} />
      {key === '' && <HypList />}
      {key === 'testit' && <TestList />}
      {key === 'videot' && <VideoLibrary />}
    </div>
  );
}

function HypList() {
  const d = useData();
  const all = hypotheses(d);
  const res = useMemo(() => analyzeTechniques(d.shots), [d.shots]);
  return (
    <div class="stack l">
      <section class="hero stack">
        <span class="eyebrow">Testaa, älä arvaa</span>
        <p class="text-2">Vertailutesti: 2–4 tekniikkaa, 5 lyönnin lohkot vuorotellen (A B B A …), vähintään 8 + 8 lyöntiä vertailuun ja toisto toisena päivänä. Sovellus ei analysoi videota automaattisesti – päätelmät tehdään mitatusta datasta ja omasta katselusta.</p>
        <div class="row wrap"><a class="btn primary" href="#/lab/testi"><IconLab size={18} /> Uusi vertailutesti</a><a class="btn ghost" href="#/lab/hypoteesi/uusi"><IconPlus size={16} /> Oma hypoteesi</a></div>
      </section>
      <div class="grid-auto">
        {all.map(h => {
          const r = res.find(x => x.id === h.id);
          return (
            <a class="panel drill-card" href={`#/lab/hypoteesi/${h.id}`} style={{ borderLeft: `4px solid ${hypColor(all, h.id)}` }}>
              <div class="row between"><span class="mid-num" style={{ fontSize: '26px', fontStyle: 'italic' }}>{h.code}</span><span class={`tag ${STATUS_CLASS[h.status]}`}>{STATUS_LABEL[h.status]}</span></div>
              <b>{h.name}</b>
              <span class="small text-2 clamp-2">{h.summary}</span>
              <span class="tiny muted">{r ? `${r.n} lyöntiä · ${r.daysTested} päivää${r.metrics.clubSpeed?.n ? ` · ${fmt(r.metrics.clubSpeed.mean, 1)} mph` : ''}` : 'Ei vielä testattu'}{h.custom ? ' · oma' : ''}</span>
              {h.demo && <DemoTag />}
            </a>
          );
        })}
      </div>
    </div>
  );
}

function HypDetail({ id }: { id: string }) {
  const d = useData();
  const all = hypotheses(d);
  const h = all.find(x => x.id === id);
  const [note, setNote] = useState('');
  const [deep, setDeep] = useState(false);
  const [del, setDel] = useState(false);
  const labShots = useMemo(() => d.shots.filter(s => s.hypothesisId && !s.excluded), [d.shots]);
  if (!h) return <Empty title="Hypoteesia ei löytynyt" action={<a class="btn" href="#/lab">Swing Lab</a>} />;
  const base = all.find(x => x.code === 'A')!;
  const res = analyzeTechniques(labShots);
  const mine = res.find(r => r.id === h.id);
  const baseRes = res.find(r => r.id === base.id);
  const comps = h.id !== base.id && mine && baseRes ? (['clubSpeed', 'smash', 'carry', 'offline', 'strike'] as LabMetric[]).map(m => compare(labShots, base.id, h.id, m)) : [];
  return (
    <div class="stack l">
      <PageHead backTo="#/lab" eyebrow={<>Hypoteesi {h.code}{h.custom ? ' · oma' : ''}</>} title={h.name} sub={h.summary}
        right={h.custom ? <><a class="icon-btn" aria-label="Muokkaa" href={`#/lab/muokkaa-hypoteesi/${h.id}`}><IconEdit /></a><button class="icon-btn" aria-label="Poista" onClick={() => setDel(true)}><IconTrash /></button></> : <EvidenceTag level={h.evidence} />} />
      <div class="seg" style={{ alignSelf: 'flex-start' }}>
        {(Object.keys(STATUS_LABEL) as HypStatus[]).map(s => <button aria-pressed={h.status === s} onClick={() => setHypStatus(h, s)}>{STATUS_LABEL[s]}</button>)}
      </div>
      <div class="split">
        <div class="stack l">
          {h.cues.length > 0 && <section class="stack s"><span class="eyebrow">Lyöntiajatukset testissä</span><ol class="cues">{h.cues.map(c => <li>{c}</li>)}</ol></section>}
          {h.whatToFeel && <section class="stack s"><span class="eyebrow">Mitä pitäisi tuntua</span><p class="text-2">{h.whatToFeel}</p></section>}
          {h.biomechanics && (
            <section class="stack s">
              <button class="btn outline small" style={{ alignSelf: 'flex-start' }} onClick={() => setDeep(!deep)}>{deep ? 'Piilota biomekaniikka' : 'Biomekaniikka: mitä nivelissä tapahtuu'}</button>
              {deep && <Markdown text={h.biomechanics} />}
            </section>
          )}
          {h.risks.length > 0 && <section class="stack s"><span class="eyebrow" style={{ color: 'var(--amber)' }}>Riskit ja väärintulkinnat</span><ul class="small text-2" style={{ margin: 0, paddingLeft: '18px' }}>{h.risks.map(r => <li>{r}</li>)}</ul></section>}
          {h.videoCheckpoints.length > 0 && <section class="stack s"><span class="eyebrow">Tarkista omalta videolta</span><ul class="small text-2" style={{ margin: 0, paddingLeft: '18px' }}>{h.videoCheckpoints.map(r => <li>{r}</li>)}</ul><a class="btn small ghost" style={{ alignSelf: 'flex-start' }} href={`#/lab/videot?hyp=${h.id}`}><IconVideo size={16} /> Kuvaa video tähän</a></section>}
          {h.drills.length > 0 && <section class="stack s"><span class="eyebrow">Harjoitteet</span><div class="chips">{h.drills.map(x => drill(x)).filter(Boolean).map(x => <a class="chip" href={`#/harjoittelu/harjoite/${x!.id}`}>{x!.name}</a>)}</div></section>}
          {h.sources?.length ? <section class="stack s"><span class="eyebrow">Lähteet</span><ul class="tiny muted" style={{ margin: 0, paddingLeft: '18px' }}>{h.sources.map(s => <li>{s.author ? `${s.author}${s.year ? ` ${s.year}` : ''}: ` : ''}{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a> : s.title}{s.note ? ` – ${s.note}` : ''}</li>)}</ul></section> : null}
        </div>
        <div class="stack l sticky">
          <section class="panel stack">
            <span class="eyebrow">Oma data (kaikki päivät)</span>
            {!mine ? <p class="small muted">Ei vielä lyöntejä tällä hypoteesilla.</p> : (
              <>
                <div class="grid-3">
                  <div class="stack s"><span class="tiny muted">Lyöntejä</span><b class="mid-num">{mine.n}</b></div>
                  <div class="stack s"><span class="tiny muted">Päiviä</span><b class="mid-num">{mine.daysTested}</b></div>
                  <div class="stack s"><span class="tiny muted">Keskellä</span><b class="mid-num">{mine.centerPct !== null ? `${Math.round(mine.centerPct)}%` : '–'}</b></div>
                </div>
                <MetricTable rows={[mine]} all={all} />
              </>
            )}
            {h.keyMetrics.length > 0 && <p class="tiny muted">Seurattavat mittarit: {h.keyMetrics.join(' · ')}</p>}
          </section>
          {comps.length > 0 && (
            <section class="panel stack s">
              <span class="eyebrow">Vertailu kontrolliin (A)</span>
              {comps.map(c => { const m = LAB_METRICS.find(x => x.key === c.metric)!; return (
                <div class="row between top small" style={{ gap: '10px' }}><span class="muted" style={{ minWidth: '110px' }}>{m.label}</span><span class="grow" style={{ color: c.verdict === 'ero-todennakoinen' ? 'var(--text)' : 'var(--text-2)' }}>{c.text}</span></div>
              ); })}
              <p class="tiny muted">{(mine?.daysTested ?? 0) < 2 ? 'Testattu vain yhtenä päivänä – toista toisena päivänä ennen päätöstä.' : 'Ero lasketaan kaikkien päivien lyönneistä. Päivien välinen vaihtelu voi olla suurempi kuin tekniikoiden ero.'}</p>
            </section>
          )}
          <section class="panel stack">
            <span class="eyebrow">Muistiinpanot</span>
            {h.notes.map(n => <div class="row between top small"><span><span class="muted">{fmtDate(n.date)}: </span>{n.text}</span><button class="icon-btn" style={{ width: '30px', height: '30px' }} aria-label="Poista muistiinpano" onClick={() => removeHypNote(h, n.id)}><IconTrash size={15} /></button></div>)}
            <TextField label="Uusi muistiinpano" value={note} onChange={setNote} multiline placeholder="Mitä huomasit? Miltä tuntui? Mitä videolla näkyi?" />
            <button class="btn small" disabled={!note.trim()} onClick={async () => { await addHypNote(h, note.trim()); setNote(''); }}>Lisää</button>
          </section>
        </div>
      </div>
      <Confirm open={del} title="Poista oma hypoteesi?" body="Hypoteesi poistetaan. Siihen liitetyt lyönnit säilyvät. Voit kumota poiston." danger confirmLabel="Poista"
        onConfirm={async () => { await remove('hypotheses', h.id, 'Hypoteesi poistettu'); go('/lab'); }} onClose={() => setDel(false)} />
    </div>
  );
}

function lines(s: string) { return s.split('\n').map(x => x.trim()).filter(Boolean); }

function HypEditor({ id }: { id?: string }) {
  const d = useData();
  const ex = id ? d.hypotheses.find(x => x.id === id && !x.baseId) : undefined;
  const nextCode = String.fromCharCode(71 + d.hypotheses.filter(x => !x.baseId).length); // G, H, …
  const [f, setF] = useState({
    code: ex?.code ?? nextCode, name: ex?.name ?? '', summary: ex?.summary ?? '', cues: (ex?.cues ?? []).join('\n'), whatToFeel: ex?.whatToFeel ?? '',
    risks: (ex?.risks ?? []).join('\n'), checks: (ex?.videoCheckpoints ?? []).join('\n'), metrics: (ex?.keyMetrics ?? ['Mailanpään nopeus', 'Smash factor', 'Sivuttaishajonta']).join('\n'),
  });
  const set = (k: keyof typeof f) => (v: string) => setF({ ...f, [k]: v });
  return (
    <div class="stack l" style={{ maxWidth: '760px' }}>
      <PageHead backTo="#/lab" eyebrow={ex ? 'Muokkaa hypoteesia' : 'Oma hypoteesi'} title={f.name || 'Uusi hypoteesi'} sub="Kirjaa ajatus niin, että sen voi testata: mitä teet, mitä pitäisi tuntua ja mistä mittarista näet, toimiiko se." />
      <section class="panel stack">
        <div class="grid-2"><TextField label="Koodi" value={f.code} onChange={set('code')} /><TextField label="Nimi" value={f.name} onChange={set('name')} /></div>
        <TextField label="Tiivistelmä" value={f.summary} onChange={set('summary')} multiline />
        <TextField label="Lyöntiajatukset (1–3, yksi per rivi)" value={f.cues} onChange={set('cues')} multiline />
        <TextField label="Mitä pitäisi tuntua" value={f.whatToFeel} onChange={set('whatToFeel')} />
        <TextField label="Riskit (yksi per rivi)" value={f.risks} onChange={set('risks')} multiline />
        <TextField label="Videolta tarkistettavat kohdat (yksi per rivi)" value={f.checks} onChange={set('checks')} multiline />
        <TextField label="Mittarit (yksi per rivi)" value={f.metrics} onChange={set('metrics')} multiline />
      </section>
      <div class="row" style={{ justifyContent: 'flex-end' }}>
        <a class="btn ghost" href="#/lab">Peruuta</a>
        <button class="btn primary" disabled={!f.name.trim()} onClick={async () => {
          const rec: HypothesisRecord = {
            ...(ex ?? { id: uid('hyp'), status: 'testing', notes: [] }), updatedAt: nowIso(),
            code: f.code.trim() || '?', name: f.name.trim(), summary: f.summary.trim(), cues: lines(f.cues), whatToFeel: f.whatToFeel.trim(),
            risks: lines(f.risks), videoCheckpoints: lines(f.checks), keyMetrics: lines(f.metrics), biomechanics: ex?.biomechanics ?? '', evidence: 'hypoteesi', drills: ex?.drills ?? [], custom: true,
          };
          await save('hypotheses', rec, ex ? 'Hypoteesi päivitetty' : 'Hypoteesi lisätty');
          go(`/lab/hypoteesi/${rec.id}`, true);
        }}><IconCheck size={18} /> Tallenna</button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------
// Vertailutestit
// ---------------------------------------------------------------------
function TestList() {
  const d = useData();
  const all = hypotheses(d);
  const sessions = d.shotSessions.filter(s => s.type === 'lab').sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
  return (
    <div class="stack l">
      <a class="btn primary" style={{ alignSelf: 'flex-start' }} href="#/lab/testi"><IconPlus size={18} /> Uusi vertailutesti</a>
      {!sessions.length && <Empty icon={<IconLab />} title="Ei vielä testejä">Ensimmäinen testi kannattaa tehdä A (normaali lyönti) vs. B (Hoganin yhteys) draiverilla tai 7-raudalla.</Empty>}
      <div class="list">
        {sessions.map(s => {
          const n = d.shots.filter(x => x.sessionId === s.id).length;
          return (
            <a class="list-item" href={`#/lab/testi/${s.id}`}>
              <div class="grow"><b class="small">{s.title}</b><div class="meta">{fmtDate(s.date, { year: true })} · {s.club ?? '–'} · {n} lyöntiä · {(s.hypothesisIds ?? []).map(id => all.find(h => h.id === id)?.code ?? '?').join(' vs ')}</div></div>
              {s.demo && <DemoTag />}
              <IconChevron class="chev" size={18} />
            </a>
          );
        })}
      </div>
    </div>
  );
}

const CLUBS = ['Draiveri', '3-puu', 'Hybridi', '5-rauta', '7-rauta', '9-rauta', 'PW', '52°', '56°'];

function TestSetup() {
  const d = useData();
  const all = hypotheses(d);
  const q = hashQuery();
  const [ids, setIds] = useState<string[]>(() => [all[0].id, q.get('hyp') && q.get('hyp') !== all[0].id ? q.get('hyp')! : all[1].id]);
  const [club, setClub] = useState('Draiveri');
  const [blocks, setBlocks] = useState<number | undefined>(2);
  const [size, setSize] = useState<number | undefined>(5);
  const [loc, setLoc] = useState<ShotSession['location']>('sim');
  const [device, setDevice] = useState('');
  const [warm, setWarm] = useState(true);
  const [fat, setFat] = useState<number | undefined>(2);
  const [pressure, setPressure] = useState(false);
  const order = balancedOrder(ids, blocks ?? 2);
  const total = order.length * (size ?? 5);
  const toggle = (id: string) => setIds(ids.includes(id) ? ids.filter(x => x !== id) : ids.length >= 4 ? ids : [...ids, id]);
  return (
    <div class="stack l" style={{ maxWidth: '820px' }}>
      <PageHead backTo="#/lab/testit" eyebrow="Uusi vertailutesti" title="Testin asetukset" sub="Pidä kaikki muu vakiona: sama maila, pallo, lämmittely ja kohde. Vain lyöntiajatus vaihtuu." />
      <section class="panel stack">
        <span class="eyebrow">Tekniikat (2–4)</span>
        <div class="list">
          {all.map(h => (
            <button class="list-item" role="checkbox" aria-checked={ids.includes(h.id)} onClick={() => toggle(h.id)}>
              <span class="mid-num" style={{ fontSize: '22px', width: '28px', color: ids.includes(h.id) ? hypColor(all, h.id) : 'var(--faint)' }}>{h.code}</span>
              <div class="grow"><b class="small">{h.name}</b><div class="meta clamp-2">{h.summary}</div></div>
              <span class="toggle" aria-checked={ids.includes(h.id)} />
            </button>
          ))}
        </div>
        <p class="tiny muted">Ensimmäinen valittu toimii vertailukohtana (yleensä A = normaali lyönti).</p>
      </section>
      <section class="panel stack">
        <Field label="Maila"><div class="chips" style={{ flexWrap: 'wrap', overflow: 'visible' }}>{CLUBS.map(c => <button class="chip" aria-pressed={club === c} onClick={() => setClub(c)}>{c}</button>)}</div></Field>
        <div class="grid-2">
          <Stepper label="Lohkoja / tekniikka" value={blocks} onChange={setBlocks} min={1} max={6} />
          <Stepper label="Lyöntejä / lohko" value={size} onChange={setSize} min={3} max={10} />
        </div>
        <Select label="Paikka" value={loc} onChange={setLoc} options={[{ v: 'sim', l: 'Simulaattori' }, { v: 'range', l: 'Range' }, { v: 'home', l: 'Koti / verkko' }, { v: 'course', l: 'Kenttä' }, { v: 'other', l: 'Muu' }]} />
        <TextField label="Mittalaite (valinnainen)" value={device} onChange={setDevice} placeholder="esim. Trackman, GCQuad, Mevo+, ei laitetta" />
        <button class="list-item" role="switch" aria-checked={warm} onClick={() => setWarm(!warm)}><span class="grow">Lämmittely tehty</span><span class="toggle" aria-checked={warm} /></button>
        <button class="list-item" role="switch" aria-checked={pressure} onClick={() => setPressure(!pressure)}><div class="grow"><div>Painetesti</div><div class="meta">Jokaisella lyönnillä tavoite (esim. väylä), ei toistoja</div></div><span class="toggle" aria-checked={pressure} /></button>
        <Scale label="Väsymys nyt" value={fat} onChange={setFat} low="Virkeä" high="Väsynyt" />
      </section>
      <section class="panel stack s">
        <span class="eyebrow">Lohkojärjestys · {total} lyöntiä</span>
        <div class="row wrap" style={{ gap: '4px' }}>{order.map(id => <span class="tag" style={{ background: hypColor(all, id), color: 'var(--bg)' }}>{all.find(h => h.id === id)?.code}</span>)}</div>
        <p class="tiny muted">Järjestys peilataan (A B, B A, …), jotta väsymys ja lämpeneminen jakautuvat tasaisesti.</p>
        {total < 16 && <p class="small" style={{ color: 'var(--amber)' }}>Alle 8 lyöntiä per tekniikka: tulos jää suuntaa-antavaksi.</p>}
      </section>
      <button class="btn primary xl block" disabled={ids.length < 2} onClick={async () => {
        const s: ShotSession = {
          id: uid('ss'), date: today(), createdAt: nowIso(), type: 'lab', title: `${ids.map(i => all.find(h => h.id === i)?.code).join(' vs ')} · ${club}`,
          location: loc, device: device.trim() || undefined, club, warmupDone: warm, fatigueStart: fat, hypothesisIds: ids, blockOrder: order, blockSize: size ?? 5, pressure,
        };
        await save('shotSessions', s);
        go(`/lab/testi/${s.id}`, true);
      }}>Aloita testi</button>
    </div>
  );
}

type Fields = { speed: boolean; ball: boolean; carry: boolean; offline: boolean; strike: boolean; feel: boolean; f2p: boolean };
const FIELD_LABEL: Record<keyof Fields, string> = { speed: 'Mailan nopeus', ball: 'Pallon nopeus', carry: 'Carry', offline: 'Sivupoikkeama', strike: 'Osumakohta', feel: 'Rentous', f2p: 'Face to path' };

function TestRun({ id }: { id: string }) {
  const d = useData();
  const all = hypotheses(d);
  const s = d.shotSessions.find(x => x.id === id);
  const shots = useMemo(() => d.shots.filter(x => x.sessionId === id).sort((a, b) => (a.idx ?? 0) - (b.idx ?? 0)), [d.shots, id]);
  const [tab, setTab] = useState<'kirjaa' | 'tulokset'>(shots.length >= (s?.blockOrder?.length ?? 0) * (s?.blockSize ?? 5) && shots.length ? 'tulokset' : 'kirjaa');
  const [del, setDel] = useState(false);
  if (!s) return <Empty title="Testiä ei löytynyt" action={<a class="btn" href="#/lab/testit">Testit</a>} />;
  return (
    <div class="stack l">
      <PageHead backTo="#/lab/testit" eyebrow={<>{fmtDate(s.date, { year: true })} · {s.club}{s.demo ? ' · esimerkki' : ''}</>} title={s.title}
        right={<button class="icon-btn" aria-label="Poista testi" onClick={() => setDel(true)}><IconTrash /></button>} />
      <div class="seg" style={{ alignSelf: 'flex-start' }}>
        <button aria-pressed={tab === 'kirjaa'} onClick={() => setTab('kirjaa')}>Kirjaa lyönnit</button>
        <button aria-pressed={tab === 'tulokset'} onClick={() => setTab('tulokset')}>Tulokset ({shots.length})</button>
      </div>
      {tab === 'kirjaa' ? <ShotEntry s={s} shots={shots} all={all} onDone={() => setTab('tulokset')} /> : <Results s={s} shots={shots} all={all} />}
      <Confirm open={del} title="Poista testi?" body={`Testi ja sen ${shots.length} lyöntiä poistetaan. Voit kumota testin poiston (lyönnit palautuvat erikseen kumoamalla).`} danger confirmLabel="Poista"
        onConfirm={async () => { for (const x of shots) await remove('shots', x.id); await remove('shotSessions', s.id, 'Testi poistettu'); go('/lab/testit', true); }} onClose={() => setDel(false)} />
    </div>
  );
}

function loadFields(): Fields {
  try { return { speed: true, ball: true, carry: true, offline: true, strike: true, feel: true, f2p: false, ...JSON.parse(localStorage.getItem('maxout.labFields') ?? '{}') }; }
  catch { return { speed: true, ball: true, carry: true, offline: true, strike: true, feel: true, f2p: false }; }
}

function ShotEntry({ s, shots, all, onDone }: { s: ShotSession; shots: Shot[]; all: Hyp[]; onDone: () => void }) {
  const order = s.blockOrder ?? s.hypothesisIds ?? [];
  const size = s.blockSize ?? 5;
  const n = shots.length;
  const blockIdx = Math.min(Math.floor(n / size), Math.max(0, order.length - 1));
  const over = n >= order.length * size;
  const [manual, setManual] = useState<string | null>(null);
  const hypId = manual ?? order[blockIdx];
  const h = all.find(x => x.id === hypId);
  const [fields, setFields] = useState<Fields>(loadFields);
  const [cfg, setCfg] = useState(false);
  const [v, setV] = useState<Partial<Shot>>({});
  const [fin, setFin] = useState(false);
  const [fatEnd, setFatEnd] = useState<number | undefined>(s.fatigueEnd);
  const [notes, setNotes] = useState(s.notes ?? '');
  useEffect(() => { localStorage.setItem('maxout.labFields', JSON.stringify(fields)); }, [fields]);
  const has = Object.entries(v).some(([, x]) => x !== undefined);
  const inBlock = n - blockIdx * size;

  const add = async () => {
    const shot: Shot = { id: uid('sh'), sessionId: s.id, date: s.date, createdAt: nowIso(), club: s.club ?? '', hypothesisId: hypId, block: manual ? undefined : blockIdx, idx: n, ...v,
      smash: v.ballSpeed && v.clubSpeed ? Math.round((v.ballSpeed / v.clubSpeed) * 100) / 100 : undefined };
    await save('shots', shot);
    setV(x => ({ feelRelax: x.feelRelax }));
    if ((n + 1) % size === 0 && !manual) { toast(n + 1 >= order.length * size ? 'Kaikki lohkot tehty' : 'Lohko valmis – vaihda ajatus'); }
  };

  return (
    <div class="split">
      <div class="stack l">
        <section class="hero stack s" style={{ borderLeft: `5px solid ${hypColor(all, hypId)}` }}>
          <div class="row between">
            <span class="eyebrow">{over && !manual ? 'Suunnitellut lohkot tehty' : `Lohko ${blockIdx + 1}/${order.length} · lyönti ${Math.min(size, inBlock + 1)}/${size}`}</span>
            <span class="mid-num" style={{ fontSize: '34px', fontStyle: 'italic', color: hypColor(all, hypId) }}>{h?.code}</span>
          </div>
          <h2 style={{ fontSize: '24px' }}>{h?.name}</h2>
          {h?.cues.length ? <ol class="cues">{h.cues.slice(0, 3).map(c => <li>{c}</li>)}</ol> : null}
          {s.pressure && <p class="small" style={{ color: 'var(--amber)' }}>Painetesti: valitse kohde jokaiselle lyönnille ja tee täysi rutiini.</p>}
          <div class="row" style={{ gap: '3px', marginTop: '6px' }}>
            {order.map((id, i) => <i style={{ flex: 1, height: '6px', borderRadius: '3px', background: hypColor(all, id), opacity: i < blockIdx || over ? 1 : i === blockIdx ? 0.65 : 0.2 }} />)}
          </div>
        </section>
        {(over || manual) && (
          <div class="row wrap">
            <span class="small muted">Lisälyönnit tekniikalla:</span>
            {(s.hypothesisIds ?? []).map(id => <button class="chip" aria-pressed={hypId === id} onClick={() => setManual(id)}>{all.find(x => x.id === id)?.code}</button>)}
          </div>
        )}
        <section class="stack s">
          <div class="section-head"><h2 style={{ fontSize: '20px' }}>Viimeisimmät</h2><span class="small muted">{n} lyöntiä</span></div>
          <div class="list">
            {[...shots].reverse().slice(0, 8).map(x => (
              <div class="list-item" style={{ opacity: x.excluded ? 0.4 : 1 }}>
                <span class="mid-num" style={{ fontSize: '18px', width: '22px', color: hypColor(all, x.hypothesisId ?? '') }}>{all.find(hh => hh.id === x.hypothesisId)?.code}</span>
                <div class="grow small">{[x.clubSpeed && `${fmt(x.clubSpeed, 1)} mph`, x.ballSpeed && `pallo ${fmt(x.ballSpeed, 1)}`, x.carry && `${fmt(x.carry, 0)} m`, x.offline !== undefined && `${x.offline > 0 ? 'O' : x.offline < 0 ? 'V' : ''} ${fmt(Math.abs(x.offline), 0)} m`, x.feelRelax && `rentous ${x.feelRelax}`].filter(Boolean).join(' · ') || 'Ei arvoja'}</div>
                <button class="btn small ghost" onClick={() => save('shots', { ...x, excluded: !x.excluded })}>{x.excluded ? 'Palauta' : 'Hylkää'}</button>
                <button class="icon-btn" style={{ width: '32px', height: '32px' }} aria-label="Poista lyönti" onClick={() => remove('shots', x.id, 'Lyönti poistettu')}><IconTrash size={15} /></button>
              </div>
            ))}
          </div>
          <p class="tiny muted">”Hylkää” = mittausvirhe tai selvä ei-yritys (esim. pallo putosi). Hylätyt eivät vaikuta tuloksiin.</p>
        </section>
      </div>
      <div class="stack l sticky">
        <section class="panel stack">
          <div class="row between"><span class="eyebrow">Lyönti #{n + 1}</span><button class="btn small ghost" onClick={() => setCfg(true)}>Kentät</button></div>
          <div class="grid-2">
            {fields.speed && <Stepper label="Mailan nopeus" unit="mph" value={v.clubSpeed} onChange={x => setV({ ...v, clubSpeed: x })} step={0.5} min={40} max={160} decimals={1} placeholder={shots[shots.length - 1]?.clubSpeed?.toString().replace(".", ",")} />}
            {fields.ball && <Stepper label="Pallon nopeus" unit="mph" value={v.ballSpeed} onChange={x => setV({ ...v, ballSpeed: x })} step={0.5} min={40} max={230} decimals={1} />}
            {fields.carry && <Stepper label="Carry" unit="m" value={v.carry} onChange={x => setV({ ...v, carry: x })} step={1} min={0} max={350} decimals={1} />}
            {fields.offline && <Stepper label="Sivu (+ oikea)" unit="m" value={v.offline} onChange={x => setV({ ...v, offline: x })} step={1} min={-150} max={150} decimals={1} />}
            {fields.f2p && <Stepper label="Face to path" unit="°" value={v.faceToPath} onChange={x => setV({ ...v, faceToPath: x })} step={0.5} min={-20} max={20} decimals={1} />}
          </div>
          {fields.strike && (
            <Field label="Osumakohta (napauta lapaa)">
              <div class="row" style={{ justifyContent: 'center' }}>
                <StrikeMap pts={[...shots.slice(-10).filter(x => x.strikeX !== undefined).map(x => ({ x: x.strikeX!, y: x.strikeY!, c: 'var(--faint)' })), ...(v.strikeX !== undefined ? [{ x: v.strikeX, y: v.strikeY!, c: 'var(--red)' }] : [])]} size={260} onPick={(x, y) => setV({ ...v, strikeX: Math.round(x * 100) / 100, strikeY: Math.round(y * 100) / 100 })} />
              </div>
            </Field>
          )}
          {fields.feel && <Scale label="Rentous / vaivattomuus" value={v.feelRelax} onChange={x => setV({ ...v, feelRelax: x })} low="Jännittynyt" high="Vaivaton" />}
          <button class="btn primary xl block" onClick={add} disabled={!has}><IconCheck size={20} /> Tallenna lyönti</button>
          <button class="btn ghost small" onClick={() => setV({})}>Tyhjennä</button>
        </section>
        <button class="btn outline block" onClick={() => setFin(true)}>Lopeta testi</button>
      </div>

      <Sheet open={cfg} onClose={() => setCfg(false)} title="Kirjattavat kentät">
        <div class="stack s">
          {(Object.keys(FIELD_LABEL) as (keyof Fields)[]).map(k => <button class="list-item" role="switch" aria-checked={fields[k]} onClick={() => setFields({ ...fields, [k]: !fields[k] })}><span class="grow">{FIELD_LABEL[k]}</span><span class="toggle" aria-checked={fields[k]} /></button>)}
          <p class="tiny muted">Ilman mittalaitetta: käytä osumakohtaa (osumateippi / jalkasuihke) ja rentousarviota. Nopeutta ei arvata.</p>
        </div>
      </Sheet>
      <Sheet open={fin} onClose={() => setFin(false)} title="Lopeta testi">
        <div class="stack">
          <Scale label="Väsymys lopussa" value={fatEnd} onChange={setFatEnd} low="Virkeä" high="Väsynyt" />
          <TextField label="Muistiinpanot" value={notes} onChange={setNotes} multiline placeholder="Olosuhteet, tuntemukset, mikä muuttui…" />
          <button class="btn primary block" onClick={async () => { await save('shotSessions', { ...s, fatigueEnd: fatEnd, notes: notes.trim() || undefined }); setFin(false); onDone(); }}>Tallenna ja näytä tulokset</button>
        </div>
      </Sheet>
    </div>
  );
}

function MetricTable({ rows, all }: { rows: ReturnType<typeof analyzeTechniques>; all: Hyp[] }) {
  const ms = LAB_METRICS.filter(m => rows.some(r => (r.metrics[m.key]?.n ?? 0) > 0));
  if (!ms.length) return <p class="small muted">Ei mitattuja arvoja.</p>;
  return (
    <div style={{ overflowX: 'auto' }}>
      <table class="data">
        <thead><tr><th /><th>Mittari</th><th>n</th><th>Ka.</th><th>Med.</th><th>SD</th></tr></thead>
        <tbody>
          {rows.flatMap(r => ms.map((m, i) => { const sm = r.metrics[m.key]; if (!sm?.n) return null; return (
            <tr>
              <td>{i === 0 ? <b style={{ color: hypColor(all, r.id) }}>{all.find(h => h.id === r.id)?.code}</b> : ''}</td>
              <td>{m.label}</td><td>{sm.n}</td><td><b>{fmt(sm.mean, m.digits)}</b>{m.unit ? ` ${m.unit}` : ''}</td><td>{fmt(sm.median, m.digits)}</td><td>{fmt(sm.sd, m.digits)}</td>
            </tr>
          ); }))}
        </tbody>
      </table>
    </div>
  );
}

function Results({ s, shots, all }: { s: ShotSession; shots: Shot[]; all: Hyp[] }) {
  const valid = shots.filter(x => !x.excluded);
  const res = analyzeTechniques(valid);
  const ids = (s.hypothesisIds ?? []).filter(id => res.some(r => r.id === id));
  const base = ids[0];
  const metrics: LabMetric[] = ['clubSpeed', 'ballSpeed', 'smash', 'carry', 'offline', 'strike', 'feelRelax'];
  if (!valid.length) return <Empty title="Ei lyöntejä vielä">Kirjaa lyöntejä, niin tulokset näkyvät täällä.</Empty>;
  const ordered = ids.map(id => res.find(r => r.id === id)!).filter(Boolean);
  const hasDisp = valid.some(x => x.carry !== undefined && x.offline !== undefined);
  const hasSpeed = valid.some(x => x.clubSpeed !== undefined);
  return (
    <div class="stack l">
      <section class="panel stack s" style={{ borderColor: 'var(--ice)' }}>
        <span class="eyebrow" style={{ color: 'var(--ice)' }}>Miten lukea tuloksia</span>
        <p class="small text-2">Yksi testipäivä ei vielä todista mitään. ”Todennäköinen ero” vaatii vähintään 8 + 8 lyöntiä, p &lt; 0,05 ja kohtalaisen efektikoon – ja silloinkin se pitää toistaa toisena päivänä. Hajontaa verrataan sivupoikkeaman vaihteluna, ei keskiarvona.</p>
      </section>
      <section class="panel stack"><span class="eyebrow">Yhteenveto tekniikoittain</span><MetricTable rows={ordered} all={all} />
        <div class="row wrap tiny muted" style={{ gap: '12px' }}>{ordered.map(r => <span><b style={{ color: hypColor(all, r.id) }}>{all.find(h => h.id === r.id)?.code}</b>: osumia keskellä {r.centerPct !== null ? `${Math.round(r.centerPct)} %` : '–'} · sivuhajonta {r.dispersion ? `±${fmt(r.dispersion.sd, 1)} m` : '–'}</span>)}</div>
      </section>
      {base && ids.length > 1 && (
        <section class="panel stack s">
          <span class="eyebrow">Vertailu: {all.find(h => h.id === base)?.code} (vertailukohta)</span>
          {ids.slice(1).map(o => (
            <div class="stack s" style={{ paddingTop: '8px', borderTop: '1px solid var(--line)' }}>
              <b style={{ color: hypColor(all, o) }}>{all.find(h => h.id === o)?.code} vs {all.find(h => h.id === base)?.code}</b>
              {metrics.map(m => { const c = compare(valid, base, o, m); const meta = LAB_METRICS.find(x => x.key === m)!; if (c.verdict === 'liian-vahan-dataa' && !clean(valid.map(x => shotValue(x, m))).length) return null; return (
                <div class="row top small" style={{ gap: '10px' }}><span class="muted" style={{ minWidth: '120px' }}>{meta.label}</span><span class="grow">{isFinite(c.diff) ? <b>{c.diff > 0 ? '+' : ''}{fmt(c.diff, meta.digits)} {meta.unit} · </b> : null}{c.text}</span></div>
              ); })}
            </div>
          ))}
        </section>
      )}
      {hasSpeed && <section class="panel stack"><span class="eyebrow">Mailanpään nopeus</span><BoxCompare groups={ordered.map(r => ({ label: all.find(h => h.id === r.id)?.code ?? '?', color: hypColor(all, r.id), vals: clean(valid.filter(x => x.hypothesisId === r.id).map(x => x.clubSpeed)) }))} unit="mph" /></section>}
      {hasDisp && <section class="panel stack"><span class="eyebrow">Hajonta</span><DispersionPlot groups={ordered.map(r => ({ id: r.id, label: all.find(h => h.id === r.id)?.code ?? '?', color: hypColor(all, r.id), pts: valid.filter(x => x.hypothesisId === r.id && x.carry !== undefined && x.offline !== undefined).map(x => ({ x: x.offline!, y: x.carry! })) }))} /></section>}
      {valid.some(x => x.strikeX !== undefined) && (
        <section class="panel stack"><span class="eyebrow">Osumakohdat</span>
          <div class="row wrap" style={{ justifyContent: 'center' }}>{ordered.map(r => <div class="stack s center"><b style={{ color: hypColor(all, r.id) }}>{all.find(h => h.id === r.id)?.code}</b><StrikeMap size={200} color={hypColor(all, r.id)} pts={valid.filter(x => x.hypothesisId === r.id && x.strikeX !== undefined).map(x => ({ x: x.strikeX!, y: x.strikeY! }))} /></div>)}</div>
        </section>
      )}
      <section class="panel stack s">
        <span class="eyebrow">Olosuhteet</span>
        <p class="small text-2">{[s.device && `Laite: ${s.device}`, s.warmupDone ? 'Lämmittely tehty' : 'Ei lämmittelyä', s.fatigueStart && `väsymys alussa ${s.fatigueStart}/5`, s.fatigueEnd && `lopussa ${s.fatigueEnd}/5`, s.pressure && 'painetesti'].filter(Boolean).join(' · ')}</p>
        {s.notes && <p class="small">{s.notes}</p>}
        <p class="tiny muted">Päätä hypoteesin tila sen omalla sivulla, kun dataa on vähintään kahdelta päivältä.</p>
        <div class="row wrap">{ids.map(id => <a class="chip" href={`#/lab/hypoteesi/${id}`}>{all.find(h => h.id === id)?.code}: {STATUS_LABEL[all.find(h => h.id === id)?.status ?? 'testing']}</a>)}</div>
      </section>
    </div>
  );
}

// ---------------------------------------------------------------------
// Videot
// ---------------------------------------------------------------------
function useObjectUrl(blob?: Blob) {
  const [url, setUrl] = useState<string | undefined>();
  useEffect(() => {
    if (!blob) { setUrl(undefined); return; }
    const u = URL.createObjectURL(blob); setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [blob]);
  return url;
}

async function makeThumb(blob: Blob): Promise<{ thumb?: string; duration?: number }> {
  return new Promise(resolve => {
    const v = document.createElement('video');
    const u = URL.createObjectURL(blob);
    let done = false;
    const finish = (r: { thumb?: string; duration?: number }) => { if (done) return; done = true; URL.revokeObjectURL(u); resolve(r); };
    v.muted = true; v.playsInline = true; v.preload = 'metadata'; v.src = u;
    v.onloadedmetadata = () => { v.currentTime = Math.min(0.5, (v.duration || 1) / 3); };
    v.onseeked = () => {
      try {
        const c = document.createElement('canvas');
        const w = 240; c.width = w; c.height = Math.round((v.videoHeight / Math.max(1, v.videoWidth)) * w) || 135;
        c.getContext('2d')!.drawImage(v, 0, 0, c.width, c.height);
        finish({ thumb: c.toDataURL('image/jpeg', 0.7), duration: isFinite(v.duration) ? v.duration : undefined });
      } catch { finish({ duration: isFinite(v.duration) ? v.duration : undefined }); }
    };
    v.onerror = () => finish({});
    setTimeout(() => finish({}), 6000);
  });
}

function VideoLibrary() {
  const d = useData();
  const all = hypotheses(d);
  const q = hashQuery();
  const hypId = q.get('hyp') ?? undefined;
  const drillId = q.get('drill') ?? undefined;
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState<string>(hypId ?? 'all');
  const [est, setEst] = useState<{ usage?: number; quota?: number }>({});
  useEffect(() => { void navigator.storage?.estimate?.().then(e => setEst(e)).catch(() => {}); }, [d.videos.length]);
  const vids = d.videos.filter(v => filter === 'all' || v.hypothesisId === filter || v.drillId === filter).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const onFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    try {
      for (const f of Array.from(files)) {
        if (!f.type.startsWith('video/')) { toast(`${f.name}: ei videotiedosto`); continue; }
        const meta = await makeThumb(f);
        const rec: VideoRecord = { id: uid('vid'), createdAt: nowIso(), date: today(), name: f.name.replace(/\.[^.]+$/, '') || 'Video', mime: f.type, size: f.size, blob: f, durationSec: meta.duration, thumb: meta.thumb, hypothesisId: hypId, drillId, view: 'DTL', lines: [] };
        await save('videos', rec, 'Video lisätty');
      }
    } catch (e) {
      toast('Tallennus epäonnistui – tallennustila voi olla täynnä');
      console.error(e);
    } finally { setBusy(false); }
  };
  const mb = (b?: number) => (b !== undefined ? `${fmt(b / 1048576, 0)} Mt` : '–');
  return (
    <div class="stack l">
      <section class="hero stack">
        <span class="eyebrow">Omat videot</span>
        <p class="text-2">Videot tallennetaan vain tälle laitteelle (ei pilveä). Katso hidastettuna, ruutu kerrallaan, piirrä apuviivoja ja vertaa kahta videota rinnakkain. Kuvaa takaa kohdelinjalta (DTL) ja edestä (FO) samalta korkeudelta ja etäisyydeltä joka kerta.</p>
        {(hypId || drillId) && <p class="small">Uudet videot liitetään: <b>{hypId ? all.find(h => h.id === hypId)?.name : drill(drillId ?? '')?.name}</b></p>}
        <div class="row wrap">
          <label class="btn primary"><IconCamera size={18} /> Kuvaa<input type="file" accept="video/*" capture="environment" hidden onChange={e => { void onFiles((e.target as HTMLInputElement).files); (e.target as HTMLInputElement).value = ''; }} /></label>
          <label class="btn outline"><IconUpload size={18} /> Lisää galleriasta<input type="file" accept="video/*" multiple hidden onChange={e => { void onFiles((e.target as HTMLInputElement).files); (e.target as HTMLInputElement).value = ''; }} /></label>
          <a class={`btn ghost ${d.videos.length < 2 ? 'disabled' : ''}`} href="#/lab/vertaa" aria-disabled={d.videos.length < 2}><IconCompare size={18} /> Vertaa kahta</a>
        </div>
        {busy && <p class="small muted">Tallennetaan…</p>}
        <p class="tiny muted">Tallennustila käytössä {mb(est.usage)} / {mb(est.quota)}. Videot sisältyvät ZIP-varmuuskopioon, mutta kasvattavat sitä nopeasti.</p>
      </section>
      <div class="chips">
        <button class="chip" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>Kaikki ({d.videos.length})</button>
        {all.filter(h => d.videos.some(v => v.hypothesisId === h.id)).map(h => <button class="chip" aria-pressed={filter === h.id} onClick={() => setFilter(h.id)}>{h.code}</button>)}
      </div>
      {!vids.length && <Empty icon={<IconVideo />} title="Ei videoita">Kuvaa lyönti puhelimella (mieluiten 60–240 fps hidastus) ja lisää se tähän.</Empty>}
      <div class="video-grid">
        {vids.map(v => (
          <a class="video-card" href={`#/lab/video/${v.id}`}>
            {v.thumb ? <img src={v.thumb} alt="" /> : <div class="video-ph"><IconVideo size={30} /></div>}
            <div class="stack s" style={{ gap: '2px', padding: '8px 10px' }}>
              <b class="small clamp-2">{v.name}</b>
              <span class="tiny muted">{fmtDate(v.date)} · {v.view ?? ''}{v.hypothesisId ? ` · ${all.find(h => h.id === v.hypothesisId)?.code ?? ''}` : ''} · {mb(v.size)}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

const RATES = [1, 0.5, 0.25, 0.1];
const FRAME = 1 / 30;

function VideoStage({ v, onLines, compact, register }: { v: VideoRecord; onLines?: (l: NonNullable<VideoRecord['lines']>) => void; compact?: boolean; register?: (el: HTMLVideoElement | null) => void }) {
  const url = useObjectUrl(v.blob);
  const ref = useRef<HTMLVideoElement>(null);
  const [t, setT] = useState(0);
  const [dur, setDur] = useState(v.durationSec ?? 0);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(compact ? 1 : 0.25);
  const [draw, setDraw] = useState(false);
  const [pending, setPending] = useState<{ x: number; y: number } | null>(null);
  const lines = v.lines ?? [];
  useEffect(() => { register?.(ref.current); return () => register?.(null); }, [url]);
  useEffect(() => { if (ref.current) ref.current.playbackRate = rate; }, [rate, url]);
  const step = (dir: number) => { const el = ref.current; if (!el) return; el.pause(); el.currentTime = Math.max(0, Math.min(el.duration || 0, el.currentTime + dir * FRAME)); };
  if (!v.blob) return <div class="stage" style={{ padding: '30px' }}><p class="small muted">Videotiedostoa ei ole tällä laitteella{v.url ? '' : ' (esimerkkidata tai palautettu ilman videoita)'}.</p>{v.url && <a class="btn outline" href={v.url} target="_blank" rel="noopener noreferrer">Avaa linkki</a>}</div>;
  return (
    <div class="stack s">
      <div class="video-stage">
        <video ref={ref} src={url} playsInline muted preload="auto"
          onTimeUpdate={e => setT((e.target as HTMLVideoElement).currentTime)} onLoadedMetadata={e => { setDur((e.target as HTMLVideoElement).duration); (e.target as HTMLVideoElement).playbackRate = rate; }}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
        <svg class={`overlay ${draw ? 'drawing' : ''}`} viewBox="0 0 1000 1000" preserveAspectRatio="none"
          onClick={e => {
            if (!draw || !onLines) return;
            const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
            const p = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
            if (!pending) setPending(p);
            else { onLines([...lines, { x1: pending.x, y1: pending.y, x2: p.x, y2: p.y }]); setPending(null); }
          }}>
          {lines.map(l => <line x1={l.x1 * 1000} y1={l.y1 * 1000} x2={l.x2 * 1000} y2={l.y2 * 1000} stroke="#ff3d2e" stroke-width="4" vector-effect="non-scaling-stroke" />)}
          {pending && <circle cx={pending.x * 1000} cy={pending.y * 1000} r="8" fill="#4cc9f0" />}
        </svg>
      </div>
      <input type="range" min="0" max={Math.max(0.01, dur)} step="0.001" value={t} aria-label="Videon kohta" style={{ width: '100%', accentColor: 'var(--red)' }}
        onInput={e => { const el = ref.current; if (el) { el.pause(); el.currentTime = Number((e.target as HTMLInputElement).value); } }} />
      <div class="row between wrap" style={{ gap: '6px' }}>
        <div class="row" style={{ gap: '4px' }}>
          <button class="icon-btn filled" aria-label="Edellinen ruutu" onClick={() => step(-1)}><IconStepBack size={18} /></button>
          <button class="icon-btn filled" style={{ background: 'var(--red)', color: '#fff' }} aria-label={playing ? 'Pysäytä' : 'Toista'} onClick={() => { const el = ref.current; if (!el) return; if (el.paused) void el.play(); else el.pause(); }}>{playing ? <IconPause size={18} /> : <IconPlay size={18} />}</button>
          <button class="icon-btn filled" aria-label="Seuraava ruutu" onClick={() => step(1)}><IconStep size={18} /></button>
          <span class="num tiny" style={{ marginLeft: '6px' }}>{t.toFixed(2).replace('.', ',')} s</span>
        </div>
        <div class="seg">{RATES.map(r => <button aria-pressed={rate === r} onClick={() => setRate(r)}>{r === 1 ? '1×' : r === 0.5 ? '½×' : r === 0.25 ? '¼×' : '0,1×'}</button>)}</div>
        {onLines && (
          <div class="row" style={{ gap: '4px' }}>
            <button class={`btn small ${draw ? 'primary' : 'outline'}`} onClick={() => { setDraw(!draw); setPending(null); }}><IconLine size={16} /> {draw ? 'Piirto päällä' : 'Viiva'}</button>
            {lines.length > 0 && <button class="btn small ghost" onClick={() => onLines(lines.slice(0, -1))}>Poista viimeinen</button>}
          </div>
        )}
      </div>
      {draw && <p class="tiny muted">Napauta kaksi pistettä videon päällä: viiva piirtyy niiden välille (esim. mailan varren linja tai pään korkeus). Ruutu kerrallaan -painikkeet: ≈ 1/30 s.</p>}
    </div>
  );
}

function VideoPlayer({ id }: { id: string }) {
  const d = useData();
  const all = hypotheses(d);
  const v = d.videos.find(x => x.id === id);
  const [del, setDel] = useState(false);
  if (!v) return <Empty title="Videota ei löytynyt" action={<a class="btn" href="#/lab/videot">Videot</a>} />;
  const upd = (p: Partial<VideoRecord>) => save('videos', { ...v, ...p });
  const h = all.find(x => x.id === v.hypothesisId);
  return (
    <div class="stack l">
      <PageHead backTo="#/lab/videot" eyebrow={<>{fmtDate(v.date, { year: true })}{v.demo ? ' · esimerkki' : ''}</>} title={v.name} right={<button class="icon-btn" aria-label="Poista video" onClick={() => setDel(true)}><IconTrash /></button>} />
      <div class="split">
        <VideoStage v={v} onLines={lines => upd({ lines })} />
        <div class="stack l sticky">
          {h?.videoCheckpoints.length ? (
            <section class="panel stack s"><span class="eyebrow">Tarkistuslista · {h.code}</span><ul class="small text-2" style={{ margin: 0, paddingLeft: '18px' }}>{h.videoCheckpoints.map(c => <li>{c}</li>)}</ul></section>
          ) : null}
          <section class="panel stack">
            <TextField label="Nimi" value={v.name} onChange={x => upd({ name: x })} />
            <div class="grid-2">
              <Select label="Kuvakulma" value={v.view ?? 'other'} onChange={x => upd({ view: x })} options={[{ v: 'DTL', l: 'Takaa (DTL)' }, { v: 'FO', l: 'Edestä (FO)' }, { v: 'other', l: 'Muu' }]} />
              <TextField label="Maila" value={v.club ?? ''} onChange={x => upd({ club: x || undefined })} />
            </div>
            <Select label="Hypoteesi" value={v.hypothesisId ?? ''} onChange={x => upd({ hypothesisId: x || undefined })} options={[{ v: '', l: '–' }, ...all.map(x => ({ v: x.id, l: `${x.code} · ${x.name}` }))]} />
            <TextField label="Havainnot" value={v.notes ?? ''} onChange={x => upd({ notes: x || undefined })} multiline placeholder="Mitä näet? Kirjaa havainto, älä tulkintaa." />
            <p class="tiny muted">Sovellus ei analysoi videota automaattisesti. Havainnot ovat omiasi – vertaa niitä mitattuun dataan.</p>
          </section>
        </div>
      </div>
      <Confirm open={del} title="Poista video?" body="Video poistetaan tältä laitteelta. Voit kumota poiston heti sen jälkeen." danger confirmLabel="Poista"
        onConfirm={async () => { await remove('videos', v.id, 'Video poistettu'); go('/lab/videot', true); }} onClose={() => setDel(false)} />
    </div>
  );
}

function VideoCompare() {
  const d = useData();
  const vids = [...d.videos].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const [a, setA] = useState(vids[1]?.id ?? '');
  const [b, setB] = useState(vids[0]?.id ?? '');
  const els = useRef<(HTMLVideoElement | null)[]>([null, null]);
  const va = vids.find(x => x.id === a), vb = vids.find(x => x.id === b);
  const both = (f: (el: HTMLVideoElement) => void) => els.current.forEach(el => el && f(el));
  if (vids.length < 2) return <Empty title="Tarvitaan vähintään kaksi videota" action={<a class="btn" href="#/lab/videot">Videot</a>} />;
  return (
    <div class="stack l">
      <PageHead backTo="#/lab/videot" eyebrow="Swing Lab" title="Vertaa rinnakkain" sub="Kohdista molemmat samaan vaiheeseen (esim. osuma) omilla ruutupainikkeilla, sitten ohjaa yhdessä." />
      <div class="grid-2">
        <Select label="Vasen" value={a} onChange={setA} options={vids.map(v => ({ v: v.id, l: `${v.name} (${fmtDate(v.date)})` }))} />
        <Select label="Oikea" value={b} onChange={setB} options={vids.map(v => ({ v: v.id, l: `${v.name} (${fmtDate(v.date)})` }))} />
      </div>
      <div class="row wrap panel" style={{ gap: '6px', justifyContent: 'center' }}>
        <span class="small muted">Yhdessä:</span>
        <button class="icon-btn filled" aria-label="Molemmat edellinen ruutu" onClick={() => both(el => { el.pause(); el.currentTime = Math.max(0, el.currentTime - FRAME); })}><IconStepBack size={18} /></button>
        <button class="icon-btn filled" style={{ background: 'var(--red)', color: '#fff' }} aria-label="Molemmat toista" onClick={() => both(el => { void el.play(); })}><IconPlay size={18} /></button>
        <button class="icon-btn filled" aria-label="Molemmat pysäytä" onClick={() => both(el => el.pause())}><IconPause size={18} /></button>
        <button class="icon-btn filled" aria-label="Molemmat seuraava ruutu" onClick={() => both(el => { el.pause(); el.currentTime = el.currentTime + FRAME; })}><IconStep size={18} /></button>
        <div class="seg">{RATES.map(r => <button onClick={() => both(el => { el.playbackRate = r; })}>{r === 1 ? '1×' : r === 0.5 ? '½×' : r === 0.25 ? '¼×' : '0,1×'}</button>)}</div>
      </div>
      <div class="compare-grid">
        {va && <div key={va.id}><VideoStage v={va} compact register={el => { els.current[0] = el; }} /></div>}
        {vb && <div key={vb.id}><VideoStage v={vb} compact register={el => { els.current[1] = el; }} /></div>}
      </div>
    </div>
  );
}
