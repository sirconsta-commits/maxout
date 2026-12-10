/**
 * Harjoitussessio (soitin): harjoite kerrallaan, animaatio, ohjeet, ajastimet, kirjaus,
 * vaihto, ohitus, kipu-stop ja yhteenveto. Keskeneräinen sessio säilyy (localStorage),
 * vaikka sovellus suljettaisiin.
 */
import { useEffect, useMemo, useState } from 'preact/hooks';
import { go, useData, useWakeLock } from '../app/hooks';
import { dayPlan } from '../engine/today';
import { alternativesFor, KIND_LABEL } from '../engine/planner';
import { PAIN_GUIDANCE } from '../engine/readiness';
import { entrySuccess } from '../engine/progression';
import { drill } from '../content';
import type { Drill } from '../content/types';
import type { EntryLog, PlannedBlock, PlannedSession, SetLog, WorkoutSession } from '../data/models';
import { save } from '../data/store';
import { FigureAnim } from '../anim/Figure';
import { Confirm, Scale, Sheet, Stepper, TextField, toast } from '../ui/kit';
import { IconBack, IconBook, IconCheck, IconClose, IconPause, IconPlay, IconRefresh, IconSkip, IconStop, IconSwap, IconTimer, IconVideo, IconWarn } from '../ui/icons';
import { beep, buzz, useTimer } from '../ui/timer';
import { fmtClock, fmtMin, today } from '../lib/date';
import { nowIso, uid } from '../lib/id';
import { DrillDeep, DrillVideos, doseText, IntensityDots } from './DrillParts';

const LS_KEY = 'maxout.activeSession';

interface Active {
  key: string;              // plannedId tai 'drill:<id>'
  plannedId?: string;
  title: string;
  kind: PlannedSession['kind'];
  startedAt: string;
  idx: number;
  blocks: PlannedBlock[];
  entries: EntryLog[];
}

function loadActive(key: string): Active | null {
  try {
    const a = JSON.parse(localStorage.getItem(LS_KEY) ?? 'null') as Active | null;
    return a && a.key === key ? a : null;
  } catch { return null; }
}
export function activeSessionKey(): string | null {
  try { return (JSON.parse(localStorage.getItem(LS_KEY) ?? 'null') as Active | null)?.key ?? null; } catch { return null; }
}

const isStrength = (d?: Drill) => !!d && ['strength', 'power', 'mobility', 'warmup', 'recovery'].includes(d.category);

export function SessionPlayer({ route }: { route: string[] }) {
  const d = useData();
  const [first, second] = route;
  const key = first === 'harjoite' ? `drill:${second}` : first ?? '';

  // Lähdesessio: mukautettu versio tälle päivälle, muuten alkuperäinen
  const source = useMemo((): { title: string; kind: PlannedSession['kind']; blocks: PlannedBlock[]; plannedId?: string } | null => {
    if (first === 'harjoite') {
      const dr = drill(second ?? '');
      if (!dr) return null;
      return { title: dr.name, kind: 'custom', blocks: [{ id: uid('b'), drillId: dr.id, durationMin: dr.dose.durationMin, sets: dr.dose.sets, reps: dr.dose.reps, balls: dr.dose.balls, priority: 1 }] };
    }
    const p = d.plan.find(s => s.id === first);
    if (!p) return null;
    const adapted = p.date === today() ? dayPlan(d, p.date).sessions.find(s => s.orig.id === p.id)?.adapted : undefined;
    const s = adapted && adapted.blocks.length ? adapted : p;
    return { title: s.title, kind: s.kind, blocks: s.blocks, plannedId: p.id };
  }, [first, second, d.ready]);

  const [act, setAct] = useState<Active | null>(() => loadActive(key));
  useEffect(() => {
    if (!act && source) {
      setAct({ key, plannedId: source.plannedId, title: source.title, kind: source.kind, startedAt: nowIso(), idx: 0, blocks: source.blocks, entries: source.blocks.map(b => ({ drillId: b.drillId, sets: [] })) });
    }
  }, [source]);
  useEffect(() => { if (act) localStorage.setItem(LS_KEY, JSON.stringify(act)); }, [act]);
  useWakeLock(!!act && d.settings.keepAwake);

  const [finish, setFinish] = useState(false);
  const [painOpen, setPainOpen] = useState(false);
  const [quit, setQuit] = useState(false);

  if (!source && !act) {
    return (
      <div class="app-main"><div class="panel stack">
        <h2>Sessiota ei löytynyt</h2>
        <p class="text-2">Se on voitu poistaa tai luoda uudelleen. Avaa viikko-ohjelma.</p>
        <a class="btn primary" href="#/harjoittelu">Viikko-ohjelma</a>
      </div></div>
    );
  }
  if (!act) return null;
  if (!act.blocks.length) {
    return (
      <div class="app-main"><div class="panel stack">
        <h2>Ei harjoitteita</h2>
        <p class="text-2">Tämän päivän tilannearvio karsi kaikki harjoitteet. Lepo on tänään paras valinta.</p>
        <a class="btn" href="#/">Takaisin</a>
      </div></div>
    );
  }

  const update = (patch: Partial<Active>) => setAct(a => (a ? { ...a, ...patch } : a));
  const setEntry = (i: number, e: Partial<EntryLog>) => setAct(a => (a ? { ...a, entries: a.entries.map((x, j) => (j === i ? { ...x, ...e } : x)) } : a));

  if (finish) {
    return <Finish act={act} onBack={() => setFinish(false)} onDone={() => { localStorage.removeItem(LS_KEY); go('/', true); }} pain={painOpen} />;
  }

  const i = Math.min(act.idx, act.blocks.length - 1);
  const block = act.blocks[i];
  const dr = drill(block.drillId);
  const entry = act.entries[i] ?? { drillId: block.drillId, sets: [] };

  const goNext = () => {
    if (i < act.blocks.length - 1) { update({ idx: i + 1 }); scrollTo({ top: 0 }); }
    else setFinish(true);
  };

  return (
    <div class="session" style={{ minHeight: '100dvh' }}>
      <div class="app-main" style={{ paddingBottom: 'calc(var(--safe-b) + 110px)', maxWidth: '1100px' }}>
        <div class="topbar">
          <button class="icon-btn" aria-label="Keskeytä" onClick={() => setQuit(true)}><IconClose /></button>
          <div class="stack s grow" style={{ gap: '4px', alignItems: 'center' }}>
            <span class="eyebrow" style={{ fontSize: '11px' }}>{KIND_LABEL[act.kind]} · {i + 1}/{act.blocks.length}</span>
            <div class="row" style={{ gap: '3px', width: '100%', maxWidth: '360px' }}>
              {act.blocks.map((_, j) => (
                <button aria-label={`Harjoite ${j + 1}`} onClick={() => update({ idx: j })} style={{ flex: 1, height: '5px', border: 0, padding: 0, borderRadius: '3px', background: j < i || act.entries[j]?.success !== undefined || act.entries[j]?.sets.length ? 'var(--red)' : j === i ? 'var(--text)' : 'var(--surface-3)', opacity: act.entries[j]?.skipped ? 0.35 : 1 }} />
              ))}
            </div>
          </div>
          <Elapsed since={act.startedAt} />
        </div>

        {!dr ? (
          <div class="panel stack"><b>Harjoitetta ei löydy ({block.drillId})</b><button class="btn" onClick={goNext}>Seuraava</button></div>
        ) : (
          <div class="split">
            <div class="stack l">
              <header class="stack s">
                <div class="row wrap" style={{ gap: '6px' }}>
                  <span class="tag red">{fmtMin(block.durationMin)}</span>
                  <IntensityDots n={dr.intensity} />
                  {entry.swappedFrom && <span class="tag ice">Vaihdettu</span>}
                </div>
                <h1 style={{ fontSize: '34px' }}>{dr.name}</h1>
                <p class="text-2">{dr.goal}</p>
              </header>
              {dr.animation && <FigureAnim clipId={dr.animation} label={dr.club} />}
              {dr.safety && <div class="panel row top" style={{ borderColor: 'var(--amber)', padding: '12px 14px' }}><IconWarn size={18} style={{ color: 'var(--amber)', flex: 'none' }} /><p class="small">{dr.safety}</p></div>}
              <section class="stack s">
                <span class="eyebrow">Suoritus</span>
                <ol class="cues">{dr.cues.map(c => <li>{c}</li>)}</ol>
                {dr.feel && <p class="small" style={{ color: 'var(--ice)' }}>Tuntuma: <i>{dr.feel}</i></p>}
              </section>
              <div class="row wrap" style={{ gap: '8px' }}>
                <InfoButton d={dr} />
                <VideoButton d={dr} />
                <SwapButton d={dr} onSwap={nd => {
                  setAct(a => a ? ({
                    ...a,
                    blocks: a.blocks.map((b, j) => j === i ? { ...b, drillId: nd.id, sets: nd.dose.sets, reps: nd.dose.reps, balls: nd.dose.balls } : b),
                    entries: a.entries.map((e, j) => j === i ? { drillId: nd.id, sets: [], swappedFrom: e.swappedFrom ?? block.drillId } : e),
                  }) : a);
                  toast(`Vaihdettu: ${nd.name}`);
                }} />
              </div>
            </div>

            <div class="stack l sticky">
              <section class="panel stack">
                <div class="row between"><span class="eyebrow">Annos</span><b class="small">{doseText(dr, { sets: block.sets, reps: block.reps, balls: block.balls, durationMin: block.durationMin })}</b></div>
                {block.note && <p class="small text-2">{block.note}</p>}
                {dr.club && <p class="small muted">Maila: {dr.club}</p>}
                <BlockTimer key={`${i}-${block.drillId}`} minutes={block.durationMin} workSec={dr.dose.workSec} sound={d.settings.sound} haptics={d.settings.haptics} />
              </section>

              <section class="panel stack">
                <span class="eyebrow">Kirjaa</span>
                {isStrength(dr)
                  ? <SetLogger d={dr} block={block} sets={entry.sets} onChange={sets => setEntry(i, { sets })} sound={d.settings.sound} haptics={d.settings.haptics} />
                  : <MetricLogger d={dr} entry={entry} onChange={e => setEntry(i, e)} />}
                <Scale label="Tuntuma" value={entry.feel} onChange={v => setEntry(i, { feel: v })} low="Huono" high="Erinomainen" />
                <TextField label="Muistiinpano" value={entry.note ?? ''} onChange={v => setEntry(i, { note: v })} placeholder="Mitä huomasit?" />
              </section>
            </div>
          </div>
        )}
      </div>

      <div class="session-bar">
        <button class="btn danger small" onClick={() => setPainOpen(true)} aria-label="Kipu – keskeytä"><IconStop size={14} /> Kipu</button>
        <button class="btn outline" onClick={() => { setEntry(i, { skipped: true }); goNext(); }}><IconSkip size={16} /> Ohita</button>
        <button class="btn primary grow" onClick={() => { if (!entry.skipped) setEntry(i, { durationMin: block.durationMin }); goNext(); }}>
          {i < act.blocks.length - 1 ? <>Valmis · seuraava</> : <><IconCheck size={18} /> Lopeta sessio</>}
        </button>
      </div>

      <Sheet open={painOpen} onClose={() => setPainOpen(false)} title="Kipu harjoituksessa">
        <div class="stack">
          <p>{PAIN_GUIDANCE}</p>
          <p class="small text-2">Terävä tai pistävä kipu: lopeta tämä harjoite. Älä yritä "lämmitellä kipua pois".</p>
          <button class="btn primary block" onClick={() => { setEntry(i, { skipped: true, note: [entry.note, 'Keskeytetty kivun vuoksi'].filter(Boolean).join(' · ') }); setPainOpen(false); goNext(); }}>Ohita tämä harjoite ja jatka kevyemmin</button>
          <button class="btn danger block" onClick={() => { setEntry(i, { skipped: true, note: 'Keskeytetty kivun vuoksi' }); setPainOpen(false); setFinish(true); }}>Lopeta koko sessio</button>
        </div>
      </Sheet>
      <Confirm open={quit} title="Keskeytä sessio?" body="Voit jatkaa myöhemmin – keskeneräinen sessio säilyy tällä laitteella. Voit myös hylätä sen." confirmLabel="Hylkää sessio" danger
        onConfirm={() => { localStorage.removeItem(LS_KEY); setQuit(false); go('/', true); }} onClose={() => setQuit(false)} />
      {quit && (
        <div style={{ position: 'fixed', zIndex: 82, left: 0, right: 0, bottom: 'calc(var(--safe-b) + 16px)', display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
          <button class="btn" style={{ pointerEvents: 'auto' }} onClick={() => { setQuit(false); go('/'); }}><IconPause size={16} /> Jatka myöhemmin</button>
        </div>
      )}
    </div>
  );
}

function Elapsed({ since }: { since: string }) {
  const [, f] = useState(0);
  useEffect(() => { const id = setInterval(() => f(x => x + 1), 1000); return () => clearInterval(id); }, []);
  const sec = Math.max(0, Math.round((Date.now() - new Date(since).getTime()) / 1000));
  return <span class="num tiny" style={{ minWidth: '42px', textAlign: 'right', fontSize: '15px' }}>{fmtClock(sec)}</span>;
}

/** Harjoitteen ajastin: lohkon kesto alaspäin tai työ-/lepojaksot (workSec). */
function BlockTimer({ minutes, workSec, sound, haptics }: { minutes: number; workSec?: number; sound: boolean; haptics: boolean }) {
  const [mode, setMode] = useState<'block' | 'work'>(workSec ? 'work' : 'block');
  const target = mode === 'work' && workSec ? workSec * 1000 : minutes * 60_000;
  const t = useTimer({ target, onDone: () => { beep(3, sound); buzz([200, 100, 200], haptics); } });
  useEffect(() => { t.reset(target); }, [target]);
  const rem = Math.ceil((t.remaining ?? 0) / 1000);
  const pct = t.target ? 1 - (t.remaining ?? 0) / t.target : 0;
  return (
    <div class="stack s">
      {workSec ? (
        <div class="seg" style={{ alignSelf: 'flex-start' }}>
          <button aria-pressed={mode === 'work'} onClick={() => setMode('work')}>Työ {workSec} s</button>
          <button aria-pressed={mode === 'block'} onClick={() => setMode('block')}>Koko harjoite</button>
        </div>
      ) : null}
      <div class="row between">
        <div class="row" style={{ gap: '8px' }}><IconTimer size={20} /><span class="mid-num" style={{ color: rem === 0 && t.target ? 'var(--green)' : undefined }}>{fmtClock(rem)}</span></div>
        <div class="row" style={{ gap: '6px' }}>
          <button class="icon-btn filled" aria-label="Nollaa" onClick={() => t.reset(target)}><IconRefresh size={18} /></button>
          <button class="icon-btn filled" style={{ background: t.running ? 'var(--surface-3)' : 'var(--red)', color: t.running ? undefined : '#fff' }} aria-label={t.running ? 'Pysäytä' : 'Käynnistä'} onClick={() => (t.running ? t.pause() : rem === 0 ? t.restart(target) : t.start())}>
            {t.running ? <IconPause size={18} /> : <IconPlay size={18} />}
          </button>
        </div>
      </div>
      <div class="bar"><i style={{ width: `${Math.min(100, pct * 100)}%` }} /></div>
    </div>
  );
}

/** Sarjakirjaus voima-/liikkuvuusharjoitteille + automaattinen palautusajastin */
function SetLogger({ d, block, sets, onChange, sound, haptics }: { d: Drill; block: PlannedBlock; sets: SetLog[]; onChange: (s: SetLog[]) => void; sound: boolean; haptics: boolean }) {
  const planned = block.sets ?? d.dose.sets ?? 1;
  const repsNum = parseInt(String(block.reps ?? d.dose.reps ?? '').match(/\d+/)?.[0] ?? '', 10);
  const [reps, setReps] = useState<number | undefined>(isFinite(repsNum) ? repsNum : undefined);
  const [kg, setKg] = useState<number | undefined>(sets[sets.length - 1]?.weightKg);
  const [side, setSide] = useState<'L' | 'R' | undefined>(d.dose.perSide ? 'R' : undefined);
  const rest = d.dose.restSec ?? 90;
  const t = useTimer({ target: rest * 1000, onDone: () => { beep(2, sound); buzz([150, 80, 150], haptics); } });
  const rem = Math.ceil((t.remaining ?? 0) / 1000);
  const loadable = ['strength', 'power'].includes(d.category);
  return (
    <div class="stack">
      <div class="row between"><span class="small text-2">Sarjat <b class="num">{sets.length}</b> / {planned}{d.dose.perSide ? ' (per puoli)' : ''}</span>{d.metric && <span class="tiny muted">{d.metric.label}</span>}</div>
      {sets.length > 0 && (
        <div class="stack s">
          {sets.map((s, j) => (
            <div class="row between small" style={{ padding: '6px 10px', background: 'var(--surface-2)', borderRadius: '10px' }}>
              <span class="muted">#{j + 1}{s.side ? ` ${s.side === 'L' ? 'vasen' : 'oikea'}` : ''}</span>
              <b class="num">{s.reps ?? '–'} toistoa{s.weightKg !== undefined ? ` × ${String(s.weightKg).replace('.', ',')} kg` : ''}{s.timeSec ? ` · ${s.timeSec} s` : ''}</b>
              <button class="icon-btn" style={{ width: '32px', height: '32px' }} aria-label="Poista sarja" onClick={() => onChange(sets.filter((_, k) => k !== j))}><IconClose size={16} /></button>
            </div>
          ))}
        </div>
      )}
      <div class={loadable ? 'grid-2' : ''}>
        <Stepper label={d.dose.workSec ? 'Toistot / pito' : 'Toistot'} value={reps} onChange={setReps} min={0} max={200} />
        {loadable && <Stepper label="Kuorma" unit="kg" value={kg} onChange={setKg} step={2.5} min={0} max={400} decimals={1} />}
      </div>
      {d.dose.perSide && (
        <div class="seg full"><button aria-pressed={side === 'L'} onClick={() => setSide('L')}>Vasen</button><button aria-pressed={side === 'R'} onClick={() => setSide('R')}>Oikea</button></div>
      )}
      <button class="btn block" onClick={() => {
        onChange([...sets, { reps, weightKg: loadable ? kg : undefined, side, timeSec: d.dose.workSec }]);
        if (d.dose.perSide) setSide(side === 'L' ? 'R' : 'L');
        t.restart(rest * 1000);
      }}><IconCheck size={18} /> Kirjaa sarja</button>
      {(t.running || (sets.length > 0 && rem === 0)) && (
        <div class="row between panel" style={{ padding: '10px 14px', background: 'var(--surface-2)' }}>
          <span class="small">{t.running ? 'Palautus' : 'Palautus ohi – seuraava sarja'}</span>
          <span class="mid-num" style={{ fontSize: '24px', color: t.running ? 'var(--ice)' : 'var(--green)' }}>{fmtClock(rem)}</span>
          {t.running && <button class="btn small ghost" onClick={() => t.reset(rest * 1000)}>Ohita</button>}
        </div>
      )}
    </div>
  );
}

/** Taitoharjoitteen mittari: arvo + onnistuminen */
function MetricLogger({ d, entry, onChange }: { d: Drill; entry: EntryLog; onChange: (e: Partial<EntryLog>) => void }) {
  const m = d.metric;
  const auto = entrySuccess({ ...entry, success: undefined }, d);
  if (m.type === 'pass') {
    return (
      <div class="stack s">
        <span class="small text-2">{m.label}{m.target ? ` · tavoite ${m.target}` : ''}</span>
        <div class="seg full">
          <button aria-pressed={entry.success === true} onClick={() => onChange({ success: true })}>Onnistui</button>
          <button aria-pressed={entry.success === false} onClick={() => onChange({ success: false })}>Ei vielä</button>
        </div>
      </div>
    );
  }
  const step = m.type === 'speed' ? 0.5 : m.type === 'percent' ? 5 : m.type === 'distance' ? 1 : 1;
  return (
    <div class="stack s">
      <Stepper label={m.label} unit={m.unit} value={entry.metricValue} onChange={v => onChange({ metricValue: v, success: undefined })} step={step} min={m.type === 'number' ? -999 : 0} decimals={m.type === 'speed' ? 1 : 1} />
      <div class="row between small">
        <span class="muted">{m.target ? `Tavoite ${m.target}` : 'Ei numeerista tavoitetta'}</span>
        {auto !== undefined && <span class={`tag ${auto ? 'green' : 'amber'}`}>{auto ? 'Tavoite täyttyi' : 'Alle tavoitteen'}</span>}
      </div>
      {m.targetValue === undefined && (
        <div class="seg full">
          <button aria-pressed={entry.success === true} onClick={() => onChange({ success: true })}>Onnistumiskriteeri täyttyi</button>
          <button aria-pressed={entry.success === false} onClick={() => onChange({ success: false })}>Ei vielä</button>
        </div>
      )}
      <p class="tiny muted">Onnistuminen: {d.successCriteria}</p>
    </div>
  );
}

function InfoButton({ d }: { d: Drill }) {
  const [o, setO] = useState(false);
  return (<>
    <button class="btn small outline" onClick={() => setO(true)}><IconBook size={16} /> Lisätietoa</button>
    <Sheet open={o} onClose={() => setO(false)} title={d.name} wide><DrillDeep d={d} /></Sheet>
  </>);
}
function VideoButton({ d }: { d: Drill }) {
  const [o, setO] = useState(false);
  return (<>
    <button class="btn small outline" onClick={() => setO(true)}><IconVideo size={16} /> Video</button>
    <Sheet open={o} onClose={() => setO(false)} title="Videot"><DrillVideos d={d} /></Sheet>
  </>);
}
function SwapButton({ d, onSwap }: { d: Drill; onSwap: (d: Drill) => void }) {
  const [o, setO] = useState(false);
  const p = useData().profile;
  const alts = useMemo(() => alternativesFor(d.id, p).slice(0, 12), [d.id]);
  return (<>
    <button class="btn small outline" onClick={() => setO(true)} disabled={!alts.length}><IconSwap size={16} /> Vaihda</button>
    <Sheet open={o} onClose={() => setO(false)} title="Vaihda harjoite">
      <p class="small muted" style={{ marginBottom: '10px' }}>Sama tarkoitus tai sama polku. Välineesi ja paikkasi huomioitu järjestyksessä.</p>
      <div class="list">
        {alts.map(a => (
          <button class="list-item" onClick={() => { onSwap(a); setO(false); }}>
            <div class="grow"><b>{a.name}</b><div class="meta clamp-2">{a.goal}</div></div>
            <IntensityDots n={a.intensity} />
          </button>
        ))}
      </div>
    </Sheet>
  </>);
}

function Finish({ act, onBack, onDone }: { act: Active; onBack: () => void; onDone: () => void; pain: boolean }) {
  const d = useData();
  const [rpe, setRpe] = useState<number | undefined>();
  const [feel, setFeel] = useState<number | undefined>();
  const [pain, setPain] = useState<number | undefined>(act.entries.some(e => e.note?.includes('kivun')) ? 3 : 0);
  const [notes, setNotes] = useState('');
  const started = new Date(act.startedAt).getTime();
  const realMin = Math.max(1, Math.round((Date.now() - started) / 60000));
  const plannedMin = act.blocks.reduce((a, b) => a + b.durationMin, 0);
  const [dur, setDur] = useState<number | undefined>(realMin > 600 ? plannedMin : realMin);
  const completed = act.entries.filter(e => !e.skipped).length;
  const successes = act.entries.filter((e, j) => entrySuccess(e, drill(act.blocks[j]?.drillId ?? '')) === true).length;

  const saveIt = async () => {
    const w: WorkoutSession = {
      id: uid('w'), plannedId: act.plannedId, date: today(), startedAt: act.startedAt, endedAt: nowIso(),
      durationMin: dur ?? realMin, kind: act.kind, title: act.title,
      entries: act.entries.map((e, j) => ({ ...e, drillId: act.blocks[j]?.drillId ?? e.drillId })),
      rpe: rpe ?? 5, feel, notes: notes.trim() || undefined, painDuring: pain,
    };
    await save('workouts', w);
    if (act.plannedId) {
      const p = d.plan.find(s => s.id === act.plannedId);
      if (p) await save('plan', { ...p, status: 'done', completedSessionId: w.id });
    }
    toast('Sessio tallennettu');
    onDone();
  };

  return (
    <div class="app-main" style={{ maxWidth: '640px' }}>
      <div class="topbar"><button class="icon-btn" onClick={onBack} aria-label="Takaisin"><IconBack /></button><span class="eyebrow">Yhteenveto</span><span style={{ width: '42px' }} /></div>
      <div class="stack l">
        <header class="stack s">
          <span class="eyebrow red">Sessio valmis</span>
          <h1>{act.title}</h1>
        </header>
        <div class="grid-3">
          <div class="panel stack s center"><span class="mid-num">{completed}</span><span class="tiny muted">tehty / {act.blocks.length}</span></div>
          <div class="panel stack s center"><span class="mid-num">{successes}</span><span class="tiny muted">tavoite täyttyi</span></div>
          <div class="panel stack s center"><span class="mid-num">{realMin}</span><span class="tiny muted">min kello</span></div>
        </div>
        <section class="panel stack">
          <Scale label="Kuinka raskas sessio oli? (RPE 1–10)" value={rpe} onChange={setRpe} n={10} low="1 = erittäin kevyt" high="10 = maksimaalinen" />
          <p class="tiny muted">Session RPE × kesto = harjoituskuorma. Sitä käytetään kuormituksen seurantaan, ei suorituksen arvosteluun.</p>
          <Scale label="Yleistuntuma" value={feel} onChange={setFeel} low="Huono" high="Erinomainen" />
          <Scale label="Kipu session aikana (0–10)" value={pain} onChange={setPain} n={11} start={0} low="Ei kipua" high="Pahin" />
          {(pain ?? 0) >= 4 && <p class="small" style={{ color: 'var(--amber)' }}>{PAIN_GUIDANCE}</p>}
          <Stepper label="Kesto" unit="min" value={dur} onChange={setDur} step={5} min={1} max={600} />
          <TextField label="Muistiinpanot" value={notes} onChange={setNotes} multiline placeholder="Mikä toimi? Mitä seuraavaksi?" />
        </section>
        <button class="btn primary xl block" onClick={saveIt} disabled={rpe === undefined}>Tallenna sessio</button>
        {rpe === undefined && <p class="tiny muted center">Valitse RPE tallentaaksesi.</p>}
      </div>
    </div>
  );
}
