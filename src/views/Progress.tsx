/**
 * Kehitys: yleiskuva ja trendit, kierrokset (reikäkohtaisesti), lyöntidata (+ CSV-tuonti),
 * fyysiset testit, harjoitushistoria ja palautuminen. Kaikki kirjaukset muokattavissa ja poistettavissa.
 */
import { useMemo, useState } from 'preact/hooks';
import { go, useData } from '../app/hooks';
import { db, remove, save } from '../data/store';
import type { CheckIn, HoleData, LossCause, Round, Shot, ShotSession, WorkoutSession } from '../data/models';
import { TESTS, drill } from '../content';
import { aggregateRounds, BENCHMARKS, estimateIndex, sgPutting, weakAreas } from '../engine/golfstats';
import { speedSeries, plateau } from '../engine/insights';
import { loadStatus } from '../engine/load';
import { KIND_LABEL } from '../engine/planner';
import { computeReadiness } from '../engine/readiness';
import { addDays, fmtDate, fmtMin, mondayOf, today, isoWeek } from '../lib/date';
import { nowIso, uid } from '../lib/id';
import { clean, fmt, mean, summarize } from '../lib/stats';
import { StackedBars, TrendChart } from '../ui/charts';
import { Confirm, DemoTag, Empty, Field, NumField, PageHead, Scale, Select, Sheet, Stat, Stepper, TextField, toast } from '../ui/kit';
import { Tabs, hashQuery } from '../ui/tabs';
import { IconBall, IconCheck, IconChevron, IconEdit, IconFlag, IconPlus, IconTrash, IconUpload, IconDumbbell } from '../ui/icons';
import { fmtResult, rateResult, resultValue, RATE_CLASS, RATE_LABEL } from './Training';
import type { SessionKind } from '../data/models';

const TABS = [
  { href: '#/kehitys', key: '', label: 'Yleiskuva' },
  { href: '#/kehitys/kierrokset', key: 'kierrokset', label: 'Kierrokset' },
  { href: '#/kehitys/lyonnit', key: 'lyonnit', label: 'Lyöntidata' },
  { href: '#/kehitys/kunto', key: 'kunto', label: 'Fyysiset testit' },
  { href: '#/kehitys/harjoittelu', key: 'harjoittelu', label: 'Harjoittelu' },
  { href: '#/kehitys/palautuminen', key: 'palautuminen', label: 'Palautuminen' },
];

export function Progress({ route }: { route: string[] }) {
  const [sub, id] = route;
  if (sub === 'kierros') return <RoundForm id={id} />;
  if (sub === 'lyontisessio') return <ShotSessionView id={id ?? ''} />;
  if (sub === 'tuonti') return <CsvImport />;
  const q = hashQuery();
  if (sub === 'kierrokset' && q.has('uusi')) return <RoundForm />;
  const key = TABS.some(t => t.key === sub) ? sub ?? '' : '';
  return (
    <div class="stack l">
      <PageHead eyebrow="Kehitys" title={TABS.find(t => t.key === key)?.label ?? 'Kehitys'} />
      <Tabs items={TABS} current={key} />
      {key === '' && <Overview />}
      {key === 'kierrokset' && <Rounds />}
      {key === 'lyonnit' && <Shots openNew={q.has('uusi')} />}
      {key === 'kunto' && <Fitness />}
      {key === 'harjoittelu' && <Workouts />}
      {key === 'palautuminen' && <Recovery />}
    </div>
  );
}

// =====================================================================
// Yleiskuva
// =====================================================================
function Overview() {
  const d = useData();
  const sp = useMemo(() => speedSeries(d), [d.shots]);
  const pl = plateau(sp.map(s => ({ date: s.date, value: s.mean })));
  const personal = d.rounds.filter(r => !r.scramble && r.mode === 'course');
  const idx = estimateIndex(personal, d.profile.handicap);
  const best = (tee: Round['tee']) => { const xs = personal.filter(r => r.tee === tee && r.holes === 18).map(r => r.gross); return xs.length ? Math.min(...xs) : undefined; };
  const bests = { red: best('red') ?? d.profile.bestScores.red, yellow: best('yellow') ?? d.profile.bestScores.yellow, white: best('white') ?? d.profile.bestScores.white };
  const last = sp[sp.length - 1];
  const bestSpeed = sp.length ? Math.max(...sp.map(s => s.max)) : undefined;
  const bestMean = sp.length ? Math.max(...sp.map(s => s.mean)) : undefined;
  const weeks = Array.from({ length: 8 }, (_, i) => mondayOf(addDays(today(), -7 * (7 - i))));
  const kinds: SessionKind[] = ['swing', 'speed', 'sim', 'course', 'putting', 'shortgame', 'strength', 'mobility', 'analysis', 'test', 'custom'];
  const colors: Record<string, string> = { swing: 'var(--red)', speed: '#ff8a3d', sim: 'var(--ice)', course: 'var(--green)', putting: 'var(--violet)', shortgame: 'var(--amber)', strength: '#94a3b8', mobility: '#64748b', analysis: '#e879f9', test: '#f472b6', custom: '#475569' };
  const bars = weeks.map(m => {
    const ws = d.workouts.filter(w => w.date >= m && w.date <= addDays(m, 6));
    const values: Record<string, number> = {};
    for (const w of ws) values[w.kind] = (values[w.kind] ?? 0) + w.durationMin / 60;
    const plan = d.plan.filter(s => s.date >= m && s.date <= addDays(m, 6) && s.status !== 'skipped').reduce((a, s) => a + s.durationMin, 0) / 60;
    return { label: `vk ${isoWeek(m).week}`, values, plan: plan || undefined };
  });
  const usedKinds = kinds.filter(k => bars.some(b => b.values[k]));
  const roundPts = personal.filter(r => r.holes === 18).sort((a, b) => a.date.localeCompare(b.date)).map(r => ({ x: r.date, y: r.gross, label: `${r.course} (${r.tee})` }));
  const hasDemo = d.settings.showDemoData && (d.rounds.some(r => r.demo) || d.shots.some(s => s.demo) || d.workouts.some(w => w.demo));
  return (
    <div class="stack l">
      {hasDemo && <div class="panel row" style={{ borderColor: 'var(--amber)' }}><DemoTag /><span class="small">Näkymässä on esimerkkidataa. Piilota se asetuksista, kun alat kirjata omaa dataa.</span></div>}
      <div class="kpi-grid">
        <div class="panel"><Stat label="Draiverin nopeus" value={last ? fmt(last.mean, 1) : fmt(d.profile.clubSpeedEstimate, 0)} unit="mph" sub={last ? `${fmtDate(last.date)} · ${last.n} lyöntiä (ka)` : 'ARVIO – ei vielä mitattu'} color={last ? undefined : 'var(--amber)'} /></div>
        <div class="panel"><Stat label="Tasoitus" value={idx.index !== null ? fmt(idx.index, 1) : fmt(d.profile.handicap, 1)} sub={idx.index !== null ? 'arvio omista kierroksista' : 'profiilin tasoitus'} /></div>
        <div class="panel"><Stat label={`Paras 18 r${bests.white !== undefined ? ' · valk.' : bests.yellow !== undefined ? ' · kelt.' : bests.red !== undefined ? ' · pun.' : ''}`} value={bests.white ?? bests.yellow ?? bests.red ?? '–'} sub={`pun ${bests.red ?? '–'} · kelt ${bests.yellow ?? '–'} · valk ${bests.white ?? '–'}`} /></div>
        <div class="panel"><Stat label="Harjoittelu 4 vk" value={fmt(d.workouts.filter(w => w.date >= addDays(today(), -27)).reduce((a, w) => a + w.durationMin, 0) / 60, 1)} unit="h" sub={`${d.workouts.filter(w => w.date >= addDays(today(), -27)).length} sessiota`} /></div>
      </div>

      <section class="panel stack">
        <div class="row between"><span class="eyebrow">Draiverin mailanpään nopeus</span><a class="small muted" href="#/kehitys/lyonnit">Lyöntidata</a></div>
        {sp.length ? (
          <>
            <TrendChart points={sp.map(s => ({ x: s.date, y: s.mean, label: `${s.n} lyöntiä, max ${fmt(s.max, 1)}` }))} unit="mph" goal={105} />
            <div class="row wrap small" style={{ gap: '16px' }}>
              <span>Paras sessiokeskiarvo <b>{fmt(bestMean, 1)}</b></span><span>Kovin yksittäinen <b>{fmt(bestSpeed, 1)}</b></span>
              {pl && <span class="muted">Trendi {pl.perMonth >= 0 ? '+' : ''}{fmt(pl.perMonth, 1)} mph / 4 vk{pl.flat ? ' · tasanne' : ''}</span>}
            </div>
            <p class="tiny muted">105 mph on ensimmäinen välitavoite, ei yläraja. Keskiarvo kertoo kehityksestä enemmän kuin yksittäinen huippu.</p>
          </>
        ) : <Empty icon={<IconBall />} title="Nopeutta ei ole vielä mitattu" action={<a class="btn small primary" href="#/kehitys/lyonnit?uusi">Kirjaa lyöntidata</a>}>{d.profile.clubSpeedEstimate} mph on arvio. Mittaa vähintään 10 draiverilyöntiä.</Empty>}
      </section>

      <section class="panel stack">
        <div class="row between"><span class="eyebrow">Viikkotunnit osa-alueittain</span><a class="small muted" href="#/kehitys/harjoittelu">Historia</a></div>
        {usedKinds.length ? <StackedBars bars={bars} keys={usedKinds} colors={colors} labels={Object.fromEntries(usedKinds.map(k => [k, KIND_LABEL[k]]))} /> : <p class="small muted">Ei kirjattuja sessioita viimeiseltä 8 viikolta.</p>}
      </section>

      <section class="panel stack">
        <div class="row between"><span class="eyebrow">Kierrostulokset (18 r, ei scramble)</span><a class="small muted" href="#/kehitys/kierrokset">Kierrokset</a></div>
        {roundPts.length ? <TrendChart points={roundPts} betterLow digits={0} color="var(--green)" window={3} /> : <p class="small muted">Ei kirjattuja 18 reiän kierroksia.</p>}
      </section>
    </div>
  );
}

// =====================================================================
// Kierrokset
// =====================================================================
const TEE_LABEL: Record<Round['tee'], string> = { red: 'Punainen', blue: 'Sininen', yellow: 'Keltainen', white: 'Valkoinen', black: 'Musta', other: 'Muu' };
const LOSS_LABEL: Record<LossCause, string> = { 'tee-penalty': 'Avaus: OB / rangaistus', 'approach-miss': 'Lähestymisen huti', 'short-game': 'Lähipeli', 'three-putt': '3-putti', bunker: 'Bunkkeri', 'chunk-thin': 'Läski / ohut', mental: 'Henkinen', strategy: 'Strategia', other: 'Muu' };

function Rounds() {
  const d = useData();
  const [edit, setEdit] = useState<Round | null>(null);
  const rounds = [...d.rounds].sort((a, b) => b.date.localeCompare(a.date));
  const personal = rounds.filter(r => !r.scramble);
  const agg = aggregateRounds(personal.slice(0, 20));
  const weak = weakAreas(agg);
  const idx = estimateIndex(personal.filter(r => r.mode === 'course'), d.profile.handicap);
  const sgs = personal.map(r => sgPutting(r)).filter((x): x is { sg: number; holes: number } => !!x);
  const b = BENCHMARKS;
  const row = (label: string, v: number | null, unit: string, k: keyof typeof b.hcp10, digits = 0) => (
    <tr><td>{label}</td><td><b>{v === null ? '–' : fmt(v, digits)}{v !== null ? unit : ''}</b></td><td class="muted">{fmt(b.hcp20[k], digits)}{unit}</td><td class="muted">{fmt(b.hcp10[k], digits)}{unit}</td><td class="muted">{fmt(b.hcp5[k], digits)}{unit}</td></tr>
  );
  return (
    <div class="stack l">
      <div class="row wrap"><a class="btn primary" href="#/kehitys/kierrokset?uusi"><IconPlus size={18} /> Kirjaa kierros</a></div>
      <div class="kpi-grid">
        <div class="panel"><Stat label="Tasoitusarvio" value={idx.index !== null ? fmt(idx.index, 1) : '–'} sub={idx.note} /></div>
        <div class="panel"><Stat label="Keskitulos /18" value={agg.n ? fmt(agg.scoreAvg, 1) : '–'} sub={agg.n ? `mediaani ${fmt(agg.scoreMedian, 0)} · n = ${agg.n}` : 'ei kierroksia'} /></div>
        <div class="panel"><Stat label="SG puttaus" value={sgs.length ? `${mean(sgs.map(s => s.sg)) >= 0 ? '+' : ''}${fmt(mean(sgs.map(s => s.sg)), 1)}` : '–'} sub={sgs.length ? `vs. PGA Tour -taso · ${sgs.length} kierrosta` : 'vaatii ensimmäisen putin etäisyyden joka reiältä'} /></div>
      </div>
      {agg.n > 0 && (
        <section class="panel stack">
          <span class="eyebrow">Tilastot vs. vertailutasot (suuntaa-antavia)</span>
          <div style={{ overflowX: 'auto' }}>
            <table class="data">
              <thead><tr><th /><th>Sinä</th><th>hcp 20</th><th>hcp 10</th><th>hcp 5</th></tr></thead>
              <tbody>
                {row('Väylät', agg.firPct, ' %', 'fir')}
                {row('GIR', agg.girPct, ' %', 'gir')}
                {row('Putit /18', agg.puttsAvg, '', 'putts', 1)}
                {row('3-putit /18', agg.threePuttsAvg, '', 'threePutts', 1)}
                {row('Up & down', agg.upDownPct, ' %', 'upDown')}
                {row('Rangaistukset /18', agg.penaltiesAvg, '', 'penalties', 1)}
              </tbody>
            </table>
          </div>
          {weak.length > 0 && <p class="small"><b>Suurin ero seuraavaan tasoon:</b> {weak[0].label} – {weak[0].detail}. <span class="muted">(Arvio, {agg.n} kierrosta.)</span></p>}
          {agg.n < 5 && <p class="tiny muted">Alle 5 kierroksen tilastot vaihtelevat paljon. Älä tee suuria muutoksia yksittäisten kierrosten perusteella.</p>}
        </section>
      )}
      {!rounds.length && <Empty icon={<IconFlag />} title="Ei kierroksia">Kirjaa kierros heti pelin jälkeen. Mitä enemmän tilastoja (väylät, GIR, putit), sitä tarkemmin valmentaja löytää lyöntien menetyksen syyt.</Empty>}
      <div class="list">
        {rounds.map(r => (
          <button class="list-item" onClick={() => setEdit(r)}>
            <div class="stack s center" style={{ width: '52px', gap: 0 }}><span class="mid-num">{r.gross}</span><span class="tiny muted">{r.holes} r</span></div>
            <div class="grow"><b class="small">{r.course}</b><div class="meta">{fmtDate(r.date, { year: true })} · {TEE_LABEL[r.tee]} · par {r.par}{r.mode === 'sim' ? ' · simulaattori' : ''}{r.scramble ? ' · scramble (ei lasketa)' : ''}{r.competitive ? ' · kilpailu' : ''}</div></div>
            {r.demo && <DemoTag />}
            <IconChevron class="chev" size={18} />
          </button>
        ))}
      </div>
      {edit && (
        <Sheet open onClose={() => setEdit(null)} title={edit.course}>
          <RoundSummary r={edit} />
          <div class="row" style={{ justifyContent: 'flex-end', marginTop: '14px' }}>
            <button class="btn danger" onClick={async () => { await remove('rounds', edit.id, 'Kierros poistettu'); setEdit(null); }}><IconTrash size={16} /> Poista</button>
            <a class="btn primary" href={`#/kehitys/kierros/${edit.id}`} onClick={() => setEdit(null)}><IconEdit size={16} /> Muokkaa</a>
          </div>
        </Sheet>
      )}
    </div>
  );
}

function RoundSummary({ r }: { r: Round }) {
  const sg = sgPutting(r);
  const items: [string, string | number | undefined][] = [
    ['Tulos', `${r.gross} (${r.gross - r.par >= 0 ? '+' : ''}${r.gross - r.par})`], ['Väylät', r.fairways !== undefined ? `${r.fairways}/${r.fairwaysPossible ?? '–'}` : undefined],
    ['GIR', r.gir], ['Putit', r.putts], ['3-putit', r.threePutts], ['Up & down', r.upDownAtt ? `${r.upDownMade ?? 0}/${r.upDownAtt}` : undefined],
    ['Bunkkeri', r.sandAtt ? `${r.sandMade ?? 0}/${r.sandAtt}` : undefined], ['Rangaistukset', r.penalties], ['Kadonneet', r.lostBalls], ['SG puttaus', sg ? `${sg.sg >= 0 ? '+' : ''}${fmt(sg.sg, 2)}` : undefined],
    ['CR / slope', r.courseRating ? `${fmt(r.courseRating, 1)} / ${r.slope ?? '–'}` : undefined],
  ];
  return (
    <div class="stack">
      <div class="grid-3">{items.filter(([, v]) => v !== undefined).map(([k, v]) => <div class="stack s" style={{ gap: 0 }}><span class="tiny muted">{k}</span><b>{v}</b></div>)}</div>
      {r.lossCauses && Object.keys(r.lossCauses).length > 0 && <p class="small"><span class="muted">Menetetyt lyönnit: </span>{Object.entries(r.lossCauses).filter(([, n]) => n).map(([k, n]) => `${LOSS_LABEL[k as LossCause]} ${n}`).join(' · ')}</p>}
      {r.notes && <p class="small text-2">{r.notes}</p>}
    </div>
  );
}

function blankHoles(n: number, par: number): HoleData[] {
  const pars18 = [4, 4, 3, 5, 4, 4, 3, 4, 5, 4, 4, 3, 5, 4, 4, 3, 4, 5];
  const pars = n === 9 ? pars18.slice(0, 9) : pars18;
  const sum = pars.reduce((a, b) => a + b, 0);
  return pars.map((p, i) => ({ n: i + 1, par: sum === par ? p : p }));
}

function RoundForm({ id }: { id?: string }) {
  const d = useData();
  const ex = id ? d.rounds.find(r => r.id === id) : undefined;
  const [r, setR] = useState<Round>(() => ex ?? {
    id: uid('rd'), date: today(), createdAt: nowIso(), mode: 'course', course: '', tee: 'yellow', holes: 18, par: 72, gross: 0, handicapAtTime: d.profile.handicap,
  });
  const [holeMode, setHoleMode] = useState(!!ex?.holeData?.length);
  const set = (p: Partial<Round>) => setR({ ...r, ...p });
  const holes = r.holeData ?? blankHoles(r.holes, r.par);
  const setHole = (i: number, p: Partial<HoleData>) => {
    const hd = holes.map((h, j) => (j === i ? { ...h, ...p } : h));
    // Laske yhteenvedot reikätiedoista
    const nums = (f: (h: HoleData) => number | undefined) => hd.map(f).filter((x): x is number => x !== undefined);
    const scores = nums(h => h.score);
    const fwHoles = hd.filter(h => h.par >= 4);
    setR({
      ...r, holeData: hd,
      par: hd.reduce((a, h) => a + h.par, 0),
      gross: scores.length === hd.length ? scores.reduce((a, b) => a + b, 0) : r.gross,
      putts: nums(h => h.putts).length ? nums(h => h.putts).reduce((a, b) => a + b, 0) : r.putts,
      threePutts: hd.filter(h => (h.putts ?? 0) >= 3).length,
      fairways: fwHoles.filter(h => h.fairway === 'hit').length, fairwaysPossible: fwHoles.length,
      gir: hd.filter(h => h.gir).length,
      upDownAtt: hd.filter(h => h.upDownAtt).length, upDownMade: hd.filter(h => h.upDownMade).length,
      sandAtt: hd.filter(h => h.sandAtt).length, sandMade: hd.filter(h => h.sandMade).length,
      penalties: nums(h => h.penalties).reduce((a, b) => a + b, 0),
    });
  };
  const ok = r.course.trim() && r.gross > 0;
  const loss = r.lossCauses ?? {};
  return (
    <div class="stack l" style={{ maxWidth: '860px' }}>
      <PageHead backTo="#/kehitys/kierrokset" eyebrow={ex ? 'Muokkaa kierrosta' : 'Uusi kierros'} title={r.course || 'Kierros'} />
      <section class="panel stack">
        <div class="grid-2">
          <Field label="Päivä"><input class="input" type="date" value={r.date} onInput={e => set({ date: (e.target as HTMLInputElement).value || today() })} /></Field>
          <Select label="Missä" value={r.mode} onChange={v => set({ mode: v })} options={[{ v: 'course', l: 'Kenttä' }, { v: 'sim', l: 'Simulaattori' }]} />
        </div>
        <TextField label="Kenttä" value={r.course} onChange={v => set({ course: v })} placeholder="esim. Kotikenttä" />
        <div class="grid-3">
          <Select label="Tii" value={r.tee} onChange={v => set({ tee: v })} options={(Object.keys(TEE_LABEL) as Round['tee'][]).map(t => ({ v: t, l: TEE_LABEL[t] }))} />
          <Select label="Reiät" value={String(r.holes) as '9' | '18'} onChange={v => set({ holes: Number(v) as 9 | 18, par: v === '9' ? 36 : 72, holeData: undefined })} options={[{ v: '18', l: '18' }, { v: '9', l: '9' }]} />
          <Stepper label="Par" value={r.par} onChange={v => set({ par: v ?? r.par })} min={27} max={80} />
        </div>
        <div class="grid-2">
          <NumField label="Course rating (CR)" value={r.courseRating} onChange={v => set({ courseRating: v })} hint="Tasoitusarvioon tarvitaan CR ja slope" />
          <NumField label="Slope" value={r.slope} onChange={v => set({ slope: v })} decimals={0} />
        </div>
        <button class="list-item" role="switch" aria-checked={!!r.scramble} onClick={() => set({ scramble: !r.scramble })}><div class="grow"><div>Scramble / joukkuepeli</div><div class="meta">Ei lasketa henkilökohtaisiin tuloksiin eikä tilastoihin</div></div><span class="toggle" aria-checked={!!r.scramble} /></button>
        <button class="list-item" role="switch" aria-checked={!!r.competitive} onClick={() => set({ competitive: !r.competitive })}><span class="grow">Kilpailukierros</span><span class="toggle" aria-checked={!!r.competitive} /></button>
      </section>

      <div class="seg" style={{ alignSelf: 'flex-start' }}>
        <button aria-pressed={!holeMode} onClick={() => setHoleMode(false)}>Pikakirjaus</button>
        <button aria-pressed={holeMode} onClick={() => { setHoleMode(true); if (!r.holeData) set({ holeData: blankHoles(r.holes, r.par) }); }}>Reikä reiältä</button>
      </div>

      {!holeMode ? (
        <section class="panel stack">
          <div class="grid-2">
            <Stepper label="Lyönnit" value={r.gross || undefined} onChange={v => set({ gross: v ?? 0 })} min={20} max={200} />
            <Stepper label="Putit" value={r.putts} onChange={v => set({ putts: v })} min={0} max={80} />
            <Stepper label="Väylät osuttu" value={r.fairways} onChange={v => set({ fairways: v })} min={0} max={18} />
            <Stepper label="Väyliä mahdollisia" value={r.fairwaysPossible ?? (r.holes === 9 ? 7 : 14)} onChange={v => set({ fairwaysPossible: v })} min={0} max={18} />
            <Stepper label="GIR" value={r.gir} onChange={v => set({ gir: v })} min={0} max={18} />
            <Stepper label="3-putit" value={r.threePutts} onChange={v => set({ threePutts: v })} min={0} max={18} />
            <Stepper label="Up & down onnistui" value={r.upDownMade} onChange={v => set({ upDownMade: v })} min={0} max={18} />
            <Stepper label="Up & down yritykset" value={r.upDownAtt} onChange={v => set({ upDownAtt: v })} min={0} max={18} />
            <Stepper label="Bunkkerista ylös & sisään" value={r.sandMade} onChange={v => set({ sandMade: v })} min={0} max={18} />
            <Stepper label="Bunkkeriyritykset" value={r.sandAtt} onChange={v => set({ sandAtt: v })} min={0} max={18} />
            <Stepper label="Rangaistuslyönnit" value={r.penalties} onChange={v => set({ penalties: v })} min={0} max={40} />
            <Stepper label="Kadonneet pallot" value={r.lostBalls} onChange={v => set({ lostBalls: v })} min={0} max={30} />
          </div>
        </section>
      ) : (
        <section class="panel stack">
          <p class="tiny muted">Ensimmäisen putin etäisyys (m) mahdollistaa puttauksen strokes gained -arvion. Tasoituksen net double bogey -korjaus vaatii reikien SI:n.</p>
          <div class="holes">
            {holes.map((h, i) => (
              <div class="hole">
                <div class="row between"><b class="num">{h.n}</b><span class="tiny muted">par</span></div>
                <div class="seg full">{[3, 4, 5].map(p => <button aria-pressed={h.par === p} onClick={() => setHole(i, { par: p })}>{p}</button>)}</div>
                <div class="grid-2" style={{ gap: '6px' }}>
                  <Stepper label="Tulos" value={h.score} onChange={v => setHole(i, { score: v })} min={1} max={15} />
                  <Stepper label="Putit" value={h.putts} onChange={v => setHole(i, { putts: v })} min={0} max={6} />
                </div>
                <div class="grid-2" style={{ gap: '6px' }}>
                  <NumField label="1. putti (m)" value={h.firstPuttM} onChange={v => setHole(i, { firstPuttM: v })} />
                  <NumField label="SI" value={h.si} onChange={v => setHole(i, { si: v })} decimals={0} />
                </div>
                {h.par >= 4 && <div class="seg full">{(['left', 'hit', 'right'] as const).map(f => <button aria-pressed={h.fairway === f} onClick={() => setHole(i, { fairway: f })}>{f === 'left' ? '← V' : f === 'hit' ? 'Väylä' : 'O →'}</button>)}</div>}
                <div class="row wrap" style={{ gap: '4px' }}>
                  <button class="chip" aria-pressed={!!h.gir} onClick={() => setHole(i, { gir: !h.gir })}>GIR</button>
                  <button class="chip" aria-pressed={!!h.upDownAtt} onClick={() => setHole(i, { upDownAtt: !h.upDownAtt, upDownMade: h.upDownAtt ? false : h.upDownMade })}>U&D yritys</button>
                  {h.upDownAtt && <button class="chip" aria-pressed={!!h.upDownMade} onClick={() => setHole(i, { upDownMade: !h.upDownMade })}>U&D ✓</button>}
                  <button class="chip" aria-pressed={!!h.sandAtt} onClick={() => setHole(i, { sandAtt: !h.sandAtt })}>Bunkkeri</button>
                  <button class="chip" aria-pressed={(h.penalties ?? 0) > 0} onClick={() => setHole(i, { penalties: ((h.penalties ?? 0) + 1) % 4 })}>Rang. {h.penalties ?? 0}</button>
                </div>
              </div>
            ))}
          </div>
          <p class="small">Yhteensä <b>{r.gross || '–'}</b> · putit {r.putts ?? '–'} · väylät {r.fairways ?? 0}/{r.fairwaysPossible ?? 0} · GIR {r.gir ?? 0}</p>
        </section>
      )}

      <section class="panel stack">
        <span class="eyebrow">Mihin lyönnit menivät? (arvio)</span>
        <div class="grid-2">
          {(Object.keys(LOSS_LABEL) as LossCause[]).map(k => <Stepper label={LOSS_LABEL[k]} value={loss[k]} onChange={v => set({ lossCauses: { ...loss, [k]: v } })} min={0} max={30} />)}
        </div>
        <TextField label="Muistiinpanot" value={r.notes ?? ''} onChange={v => set({ notes: v || undefined })} multiline placeholder="Mikä toimi? Missä tilanteissa lyönnit menivät?" />
      </section>

      <div class="row" style={{ justifyContent: 'flex-end' }}>
        <a class="btn ghost" href="#/kehitys/kierrokset">Peruuta</a>
        <button class="btn primary" disabled={!ok} onClick={async () => {
          await save('rounds', { ...r, holeData: holeMode ? r.holeData : r.holeData }, ex ? 'Kierros päivitetty' : 'Kierros tallennettu');
          go('/kehitys/kierrokset', true);
        }}><IconCheck size={18} /> Tallenna</button>
      </div>
      {!ok && <p class="tiny muted" style={{ textAlign: 'right' }}>Anna kentän nimi ja lyöntimäärä.</p>}
    </div>
  );
}

// =====================================================================
// Lyöntidata
// =====================================================================
function Shots({ openNew }: { openNew: boolean }) {
  const d = useData();
  const [creating, setCreating] = useState(openNew);
  const sessions = d.shotSessions.filter(s => s.type !== 'lab').sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
  const byClub = useMemo(() => {
    const m = new Map<string, Shot[]>();
    for (const s of d.shots.filter(x => !x.excluded)) { const k = s.club || '–'; m.set(k, [...(m.get(k) ?? []), s]); }
    return [...m.entries()].sort((a, b) => b[1].length - a[1].length);
  }, [d.shots]);
  return (
    <div class="stack l">
      <div class="row wrap">
        <button class="btn primary" onClick={() => setCreating(true)}><IconPlus size={18} /> Uusi lyöntisessio</button>
        <a class="btn outline" href="#/kehitys/tuonti"><IconUpload size={18} /> Tuo CSV</a>
      </div>
      {byClub.length > 0 && (
        <section class="panel stack">
          <span class="eyebrow">Mailoittain (kaikki data, myös Swing Lab)</span>
          <div style={{ overflowX: 'auto' }}>
            <table class="data">
              <thead><tr><th>Maila</th><th>n</th><th>Nopeus ka</th><th>SD</th><th>Smash</th><th>Carry ka</th><th>Carry SD</th><th>Sivu SD</th></tr></thead>
              <tbody>{byClub.map(([club, ss]) => {
                const cs = summarize(ss.map(s => s.clubSpeed)), ca = summarize(ss.map(s => s.carry)), off = summarize(ss.map(s => s.offline));
                const sm = summarize(ss.map(s => s.smash ?? (s.ballSpeed && s.clubSpeed ? s.ballSpeed / s.clubSpeed : undefined)));
                return <tr><td><b>{club}</b></td><td>{ss.length}</td><td>{cs.n ? fmt(cs.mean, 1) : '–'}</td><td>{cs.n > 1 ? fmt(cs.sd, 1) : '–'}</td><td>{sm.n ? fmt(sm.mean, 2) : '–'}</td><td>{ca.n ? fmt(ca.mean, 0) : '–'}</td><td>{ca.n > 1 ? fmt(ca.sd, 1) : '–'}</td><td>{off.n > 1 ? fmt(off.sd, 1) : '–'}</td></tr>;
              })}</tbody>
            </table>
          </div>
          <p class="tiny muted">Nopeudet mph, matkat m. SD = keskihajonta (pienempi = tasaisempi).</p>
        </section>
      )}
      {!sessions.length && <Empty icon={<IconBall />} title="Ei lyöntisessioita">Kirjaa lyönnit launch monitorista tai simulaattorista käsin tai tuo CSV-tiedosto.</Empty>}
      <div class="list">
        {sessions.map(s => (
          <a class="list-item" href={`#/kehitys/lyontisessio/${s.id}`}>
            <div class="grow"><b class="small">{s.title}</b><div class="meta">{fmtDate(s.date, { year: true })} · {d.shots.filter(x => x.sessionId === s.id).length} lyöntiä{s.device ? ` · ${s.device}` : ''}</div></div>
            {s.demo && <DemoTag />}
            <IconChevron class="chev" size={18} />
          </a>
        ))}
      </div>
      {creating && <NewShotSession onClose={() => setCreating(false)} />}
    </div>
  );
}

function NewShotSession({ onClose }: { onClose: () => void }) {
  const [type, setType] = useState<ShotSession['type']>('speed');
  const [club, setClub] = useState('Draiveri');
  const [loc, setLoc] = useState<ShotSession['location']>('sim');
  const [device, setDevice] = useState('');
  const [date, setDate] = useState(today());
  return (
    <Sheet open onClose={onClose} title="Uusi lyöntisessio">
      <div class="stack">
        <Select label="Tyyppi" value={type} onChange={setType} options={[{ v: 'speed', l: 'Nopeusmittaus' }, { v: 'range', l: 'Harjoitus / range' }]} />
        <TextField label="Maila" value={club} onChange={setClub} />
        <div class="grid-2">
          <Select label="Paikka" value={loc} onChange={setLoc} options={[{ v: 'sim', l: 'Simulaattori' }, { v: 'range', l: 'Range' }, { v: 'home', l: 'Koti' }, { v: 'course', l: 'Kenttä' }, { v: 'other', l: 'Muu' }]} />
          <Field label="Päivä"><input class="input" type="date" value={date} onInput={e => setDate((e.target as HTMLInputElement).value || today())} /></Field>
        </div>
        <TextField label="Mittalaite" value={device} onChange={setDevice} placeholder="esim. Trackman, Mevo+, PRGR" />
        {type === 'speed' && <p class="tiny muted">Nopeusmittaus: lämmittele kunnolla, lyö 10–15 täyttä draiveria ja kirjaa jokainen. Sama laite ja olosuhteet joka kerta.</p>}
        <button class="btn primary block" onClick={async () => {
          const s: ShotSession = { id: uid('ss'), date, createdAt: nowIso(), type, title: `${type === 'speed' ? 'Nopeusmittaus' : 'Harjoitus'} · ${club}`, location: loc, device: device.trim() || undefined, club };
          await save('shotSessions', s);
          onClose(); go(`/kehitys/lyontisessio/${s.id}`);
        }}>Aloita kirjaus</button>
      </div>
    </Sheet>
  );
}

function ShotSessionView({ id }: { id: string }) {
  const d = useData();
  const s = d.shotSessions.find(x => x.id === id);
  const shots = d.shots.filter(x => x.sessionId === id).sort((a, b) => (a.idx ?? 0) - (b.idx ?? 0));
  const [v, setV] = useState<Partial<Shot>>({});
  const [del, setDel] = useState(false);
  if (!s) return <Empty title="Sessiota ei löytynyt" action={<a class="btn" href="#/kehitys/lyonnit">Lyöntidata</a>} />;
  const valid = shots.filter(x => !x.excluded);
  const cs = summarize(valid.map(x => x.clubSpeed));
  const ca = summarize(valid.map(x => x.carry));
  const top5 = clean(valid.map(x => x.clubSpeed)).sort((a, b) => b - a).slice(0, 5);
  return (
    <div class="stack l">
      <PageHead backTo="#/kehitys/lyonnit" eyebrow={`${fmtDate(s.date, { year: true })}${s.device ? ` · ${s.device}` : ''}`} title={s.title} right={<button class="icon-btn" aria-label="Poista sessio" onClick={() => setDel(true)}><IconTrash /></button>} />
      <div class="kpi-grid">
        <div class="panel"><Stat label="Nopeus ka" value={cs.n ? fmt(cs.mean, 1) : '–'} unit="mph" sub={cs.n ? `med ${fmt(cs.median, 1)} · SD ${fmt(cs.sd, 1)} · n ${cs.n}` : ''} /></div>
        <div class="panel"><Stat label="Top 5 ka" value={top5.length ? fmt(mean(top5), 1) : '–'} unit="mph" sub={cs.n ? `max ${fmt(cs.max, 1)}` : ''} /></div>
        <div class="panel"><Stat label="Carry ka" value={ca.n ? fmt(ca.mean, 0) : '–'} unit="m" sub={ca.n > 1 ? `SD ${fmt(ca.sd, 1)}` : ''} /></div>
      </div>
      <div class="split">
        <section class="panel stack">
          <span class="eyebrow">Lisää lyönti #{shots.length + 1}</span>
          <div class="grid-2">
            <Stepper label="Mailan nopeus" unit="mph" value={v.clubSpeed} onChange={x => setV({ ...v, clubSpeed: x })} step={0.5} min={30} max={160} decimals={1} />
            <Stepper label="Pallon nopeus" unit="mph" value={v.ballSpeed} onChange={x => setV({ ...v, ballSpeed: x })} step={0.5} min={30} max={230} decimals={1} />
            <Stepper label="Carry" unit="m" value={v.carry} onChange={x => setV({ ...v, carry: x })} min={0} max={350} decimals={1} />
            <Stepper label="Sivu (+ oikea)" unit="m" value={v.offline} onChange={x => setV({ ...v, offline: x })} min={-150} max={150} decimals={1} />
            <Stepper label="Attack angle" unit="°" value={v.attackAngle} onChange={x => setV({ ...v, attackAngle: x })} step={0.5} min={-15} max={15} decimals={1} />
            <Stepper label="Spin" unit="rpm" value={v.spin} onChange={x => setV({ ...v, spin: x })} step={100} min={0} max={12000} />
            <Stepper label="Lähtökulma" unit="°" value={v.launch} onChange={x => setV({ ...v, launch: x })} step={0.5} min={-10} max={60} decimals={1} />
            <Stepper label="Face to path" unit="°" value={v.faceToPath} onChange={x => setV({ ...v, faceToPath: x })} step={0.5} min={-20} max={20} decimals={1} />
          </div>
          <button class="btn primary block" disabled={!Object.values(v).some(x => x !== undefined)} onClick={async () => {
            await save('shots', { id: uid('sh'), sessionId: s.id, date: s.date, createdAt: nowIso(), club: s.club ?? '', idx: shots.length, ...v, smash: v.ballSpeed && v.clubSpeed ? Math.round(v.ballSpeed / v.clubSpeed * 100) / 100 : undefined });
            setV({});
          }}><IconCheck size={18} /> Tallenna lyönti</button>
        </section>
        <section class="stack s">
          <div style={{ overflowX: 'auto' }}>
            <table class="data">
              <thead><tr><th>#</th><th>Nop.</th><th>Pallo</th><th>Smash</th><th>Carry</th><th>Sivu</th><th>AoA</th><th>Spin</th><th /></tr></thead>
              <tbody>{shots.map((x, i) => (
                <tr style={{ opacity: x.excluded ? 0.4 : 1 }}>
                  <td>{i + 1}</td><td>{fmt(x.clubSpeed, 1)}</td><td>{fmt(x.ballSpeed, 1)}</td><td>{fmt(x.smash, 2)}</td><td>{fmt(x.carry, 0)}</td><td>{fmt(x.offline, 0)}</td><td>{fmt(x.attackAngle, 1)}</td><td>{fmt(x.spin, 0)}</td>
                  <td class="row" style={{ gap: '2px' }}>
                    <button class="btn small ghost" onClick={() => save('shots', { ...x, excluded: !x.excluded })}>{x.excluded ? 'Palauta' : 'Hylkää'}</button>
                    <button class="icon-btn" style={{ width: '30px', height: '30px' }} aria-label="Poista" onClick={() => remove('shots', x.id, 'Lyönti poistettu')}><IconTrash size={15} /></button>
                  </td>
                </tr>
              ))}</tbody>
            </table>
          </div>
          {!shots.length && <p class="small muted">Ei lyöntejä vielä.</p>}
        </section>
      </div>
      <Confirm open={del} title="Poista lyöntisessio?" body={`Sessio ja ${shots.length} lyöntiä poistetaan.`} danger confirmLabel="Poista"
        onConfirm={async () => { for (const x of shots) await remove('shots', x.id); await remove('shotSessions', s.id, 'Sessio poistettu'); go('/kehitys/lyonnit', true); }} onClose={() => setDel(false)} />
    </div>
  );
}

// ---------- CSV-tuonti ----------
type ShotKey = 'club' | 'clubSpeed' | 'ballSpeed' | 'smash' | 'carry' | 'total' | 'attackAngle' | 'clubPath' | 'faceAngle' | 'faceToPath' | 'launch' | 'spin' | 'offline';
const ALIASES: Record<ShotKey, string[]> = {
  club: ['club', 'maila', 'club type', 'clubname'],
  clubSpeed: ['club speed', 'clubspeed', 'club head speed', 'mailan nopeus', 'mailanpään nopeus', 'chs'],
  ballSpeed: ['ball speed', 'ballspeed', 'pallon nopeus'],
  smash: ['smash', 'smash factor'],
  carry: ['carry', 'carry distance', 'carry dist'],
  total: ['total', 'total distance', 'kokonaismatka'],
  attackAngle: ['attack angle', 'aoa', 'angle of attack'],
  clubPath: ['club path', 'path'],
  faceAngle: ['face angle', 'face'],
  faceToPath: ['face to path', 'ftp'],
  launch: ['launch angle', 'launch', 'vla', 'launch v'],
  spin: ['spin rate', 'spin', 'total spin', 'backspin'],
  offline: ['offline', 'side', 'lateral', 'carry side', 'sivu', 'side carry'],
};
function splitCsv(line: string, sep: string): string[] {
  const out: string[] = []; let cur = ''; let q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') { if (q && line[i + 1] === '"') { cur += '"'; i++; } else q = !q; }
    else if (c === sep && !q) { out.push(cur); cur = ''; }
    else cur += c;
  }
  out.push(cur);
  return out.map(s => s.trim());
}
export function parseShotCsv(text: string) {
  const lines = text.replace(/^﻿/, '').split(/\r?\n/).filter(l => l.trim());
  if (lines.length < 2) return { headers: [] as string[], rows: [] as string[][], map: {} as Partial<Record<ShotKey, number>> };
  const sep = (lines[0].match(/;/g)?.length ?? 0) > (lines[0].match(/,/g)?.length ?? 0) ? ';' : lines[0].includes('\t') ? '\t' : ',';
  const headers = splitCsv(lines[0], sep);
  const norm = (h: string) => h.toLowerCase().replace(/\(.*?\)|\[.*?\]/g, '').replace(/[_-]/g, ' ').replace(/\s+/g, ' ').trim();
  const map: Partial<Record<ShotKey, number>> = {};
  (Object.keys(ALIASES) as ShotKey[]).forEach(k => {
    const i = headers.findIndex(h => ALIASES[k].includes(norm(h)));
    if (i >= 0) map[k] = i;
  });
  return { headers, rows: lines.slice(1).map(l => splitCsv(l, sep)), map };
}
export function toNum(s: string | undefined): number | undefined {
  if (s === undefined) return undefined;
  const t = s.replace(/\s/g, '').replace(/[^\d,.\-LR]/gi, '');
  let m = t.match(/^([LR])?(-?[\d.,]+)([LR])?$/i);
  if (!m) return undefined;
  let n = Number(m[2].replace(',', '.'));
  if (!isFinite(n)) return undefined;
  if ((m[1] ?? m[3])?.toUpperCase() === 'L') n = -Math.abs(n);
  return n;
}

function CsvImport() {
  const d = useData();
  const [parsed, setParsed] = useState<ReturnType<typeof parseShotCsv> | null>(null);
  const [fname, setFname] = useState('');
  const [dist, setDist] = useState<'m' | 'yd'>('m');
  const [speed, setSpeed] = useState<'mph' | 'kmh' | 'ms'>('mph');
  const [club, setClub] = useState('Draiveri');
  const [date, setDate] = useState(today());
  const [device, setDevice] = useState('');
  const sf = speed === 'mph' ? 1 : speed === 'kmh' ? 0.621371 : 2.23694;
  const df = dist === 'm' ? 1 : 0.9144;
  const keys = (Object.keys(ALIASES) as ShotKey[]);
  return (
    <div class="stack l" style={{ maxWidth: '860px' }}>
      <PageHead backTo="#/kehitys/lyonnit" eyebrow="Lyöntidata" title="Tuo CSV" sub="Useimmat launch monitorit ja simulaattorit vievät lyönnit CSV-tiedostoon. Sarakkeet tunnistetaan otsikoista; tarkista yksiköt ennen tuontia." />
      <label class="btn outline" style={{ alignSelf: 'flex-start' }}><IconUpload size={18} /> Valitse CSV-tiedosto
        <input type="file" accept=".csv,text/csv,text/plain" hidden onChange={async e => {
          const f = (e.target as HTMLInputElement).files?.[0]; if (!f) return;
          setFname(f.name); setParsed(parseShotCsv(await f.text()));
        }} />
      </label>
      {parsed && (
        <>
          <section class="panel stack">
            <b class="small">{fname}: {parsed.rows.length} riviä</b>
            <div class="grid-2">
              {keys.map(k => (
                <Select label={k} value={parsed.map[k] !== undefined ? String(parsed.map[k]) : ''} onChange={v => setParsed({ ...parsed, map: { ...parsed.map, [k]: v === '' ? undefined : Number(v) } })}
                  options={[{ v: '', l: '– ei käytössä –' }, ...parsed.headers.map((h, i) => ({ v: String(i), l: h }))]} />
              ))}
            </div>
            <div class="grid-2">
              <Select label="Nopeusyksikkö" value={speed} onChange={setSpeed} options={[{ v: 'mph', l: 'mph' }, { v: 'kmh', l: 'km/h' }, { v: 'ms', l: 'm/s' }]} />
              <Select label="Matkayksikkö" value={dist} onChange={setDist} options={[{ v: 'm', l: 'metrit' }, { v: 'yd', l: 'jaardit' }]} />
              <TextField label="Maila (jos ei sarakkeessa)" value={club} onChange={setClub} />
              <Field label="Päivä"><input class="input" type="date" value={date} onInput={e => setDate((e.target as HTMLInputElement).value || today())} /></Field>
            </div>
            <TextField label="Mittalaite" value={device} onChange={setDevice} />
            <p class="tiny muted">Sivupoikkeama: negatiivinen tai L = vasemmalle, positiivinen tai R = oikealle.</p>
          </section>
          <section class="stack s">
            <span class="eyebrow">Esikatselu (5 ensimmäistä)</span>
            <div style={{ overflowX: 'auto' }}><table class="data"><thead><tr>{keys.filter(k => parsed.map[k] !== undefined).map(k => <th>{k}</th>)}</tr></thead>
              <tbody>{parsed.rows.slice(0, 5).map(r => <tr>{keys.filter(k => parsed.map[k] !== undefined).map(k => <td>{r[parsed.map[k]!]}</td>)}</tr>)}</tbody></table></div>
          </section>
          <button class="btn primary xl block" disabled={!parsed.rows.length} onClick={async () => {
            const s: ShotSession = { id: uid('ss'), date, createdAt: nowIso(), type: 'import', title: `Tuonti · ${fname}`, location: 'sim', device: device.trim() || undefined, club };
            const shots: Shot[] = parsed.rows.map((r, i) => {
              const g = (k: ShotKey) => (parsed.map[k] !== undefined ? r[parsed.map[k]!] : undefined);
              const n = (k: ShotKey) => toNum(g(k));
              const cs = n('clubSpeed'), bs = n('ballSpeed');
              return {
                id: uid('sh'), sessionId: s.id, date, createdAt: nowIso(), idx: i, club: g('club')?.trim() || club,
                clubSpeed: cs !== undefined ? Math.round(cs * sf * 10) / 10 : undefined, ballSpeed: bs !== undefined ? Math.round(bs * sf * 10) / 10 : undefined,
                smash: n('smash') ?? (cs && bs ? Math.round((bs / cs) * 100) / 100 : undefined),
                carry: n('carry') !== undefined ? Math.round(n('carry')! * df * 10) / 10 : undefined, total: n('total') !== undefined ? Math.round(n('total')! * df * 10) / 10 : undefined,
                offline: n('offline') !== undefined ? Math.round(n('offline')! * df * 10) / 10 : undefined,
                attackAngle: n('attackAngle'), clubPath: n('clubPath'), faceAngle: n('faceAngle'), faceToPath: n('faceToPath'), launch: n('launch'), spin: n('spin'),
              };
            }).filter(x => x.clubSpeed !== undefined || x.carry !== undefined || x.ballSpeed !== undefined);
            await save('shotSessions', s);
            await db.putMany('shots', shots);
            toast(`${shots.length} lyöntiä tuotu`);
            go(`/kehitys/lyontisessio/${s.id}`, true);
          }}>Tuo {parsed.rows.length} lyöntiä</button>
          {d.shotSessions.some(x => x.title === `Tuonti · ${fname}`) && <p class="small" style={{ color: 'var(--amber)' }}>Tämän niminen tiedosto on jo tuotu – tarkista, ettei data tuplaannu.</p>}
        </>
      )}
    </div>
  );
}

// =====================================================================
// Fyysiset testit
// =====================================================================
function Fitness() {
  const d = useData();
  const [del, setDel] = useState<string | null>(null);
  const as = [...d.assessments].sort((a, b) => a.date.localeCompare(b.date));
  const tested = TESTS.filter(t => as.some(a => a.results.some(r => r.testId === t.id)));
  return (
    <div class="stack l">
      <div class="row wrap"><a class="btn primary" href="#/harjoittelu/testikerta"><IconPlus size={18} /> Uusi testikerta</a><a class="btn ghost" href="#/harjoittelu/testit">Testien ohjeet</a></div>
      {!as.length && <Empty icon={<IconDumbbell />} title="Ei testituloksia">Alkuarviointi kertoo, mitä liikkuvuutta ja voimaa ohjelmaan kannattaa painottaa. Heikkouksia ei oleteta ilman testiä.</Empty>}
      {tested.map(t => {
        const pts = as.flatMap(a => { const r = a.results.find(x => x.testId === t.id); const v = r ? resultValue(t, r) : undefined; return r && v !== undefined ? [{ x: a.date, y: v, r }] : []; });
        const lastR = pts[pts.length - 1];
        const rate = lastR ? rateResult(t, lastR.y) : null;
        const lim = rate === 'limited';
        return (
          <section class="panel stack s">
            <div class="row between top"><div><b>{t.name}</b><div class="tiny muted">{lastR ? `Viimeisin ${fmtDate(lastR.x)}: ${fmtResult(t, lastR.r)}${lastR.r.painful ? ' · kipua' : ''}` : ''}</div></div>{rate && <span class={`tag ${RATE_CLASS[rate]}`}>{RATE_LABEL[rate]}</span>}</div>
            {pts.length > 1 && t.measure.type !== 'pass3' && <TrendChart points={pts.map(p => ({ x: p.x, y: p.y }))} unit={t.measure.unit ?? ''} window={3} showBand={false} goal={t.thresholds?.good} betterLow={t.thresholds?.higherIsBetter === false} />}
            {lim && t.ifLimited.length > 0 && <p class="small">Suositellut harjoitteet: {t.ifLimited.map(x => drill(x)).filter(Boolean).map((x, i) => <>{i > 0 ? ', ' : ''}<a href={`#/harjoittelu/harjoite/${x!.id}`} style={{ color: 'var(--ice)' }}>{x!.name}</a></>)}</p>}
          </section>
        );
      })}
      {as.length > 0 && (
        <section class="stack s">
          <span class="eyebrow">Testikerrat</span>
          <div class="list">{[...as].reverse().map(a => (
            <div class="list-item"><div class="grow"><b class="small">{fmtDate(a.date, { year: true })}</b><div class="meta">{a.results.length} testiä{a.notes ? ` · ${a.notes}` : ''}</div></div>{a.demo && <DemoTag />}<button class="icon-btn" aria-label="Poista testikerta" onClick={() => setDel(a.id)}><IconTrash size={18} /></button></div>
          ))}</div>
        </section>
      )}
      <Confirm open={!!del} title="Poista testikerta?" body="Kaikki tämän kerran tulokset poistetaan. Voit kumota poiston." danger confirmLabel="Poista" onConfirm={() => del && remove('assessments', del, 'Testikerta poistettu')} onClose={() => setDel(null)} />
    </div>
  );
}

// =====================================================================
// Harjoitushistoria
// =====================================================================
function Workouts() {
  const d = useData();
  const [edit, setEdit] = useState<WorkoutSession | null>(null);
  const ls = loadStatus(d.workouts);
  const ws = [...d.workouts].sort((a, b) => b.date.localeCompare(a.date) || b.startedAt.localeCompare(a.startedAt));
  const loads = useMemo(() => {
    const out: { x: string; y: number }[] = [];
    for (let i = 11; i >= 0; i--) { const m = mondayOf(addDays(today(), -7 * i)); const sum = d.workouts.filter(w => w.date >= m && w.date <= addDays(m, 6)).reduce((a, w) => a + w.rpe * w.durationMin, 0); if (sum) out.push({ x: m, y: sum }); }
    return out;
  }, [d.workouts]);
  return (
    <div class="stack l">
      <section class="panel stack s">
        <span class="eyebrow">Kuormitus (session-RPE × min)</span>
        <div class="kpi-grid">
          <Stat label="7 vrk" value={fmt(ls.acute, 0)} />
          <Stat label="4 vk ka / vk" value={fmt(ls.chronic, 0)} />
          <Stat label="Suhde" value={ls.acwr !== null ? fmt(ls.acwr, 2) : '–'} sub="suuntaa-antava" />
        </div>
        <p class="small text-2">{ls.message}</p>
        {loads.length > 1 && <TrendChart points={loads} digits={0} window={3} color="var(--amber)" />}
      </section>
      {!ws.length && <Empty icon={<IconDumbbell />} title="Ei kirjattuja sessioita">Tehdyt sessiot tallentuvat tänne automaattisesti.</Empty>}
      <div class="list">
        {ws.map(w => (
          <button class="list-item" onClick={() => setEdit(w)}>
            <div class="stack s center" style={{ width: '46px', gap: 0 }}><span class="mid-num" style={{ fontSize: '22px' }}>{w.rpe}</span><span class="tiny muted">RPE</span></div>
            <div class="grow"><b class="small">{w.title}</b><div class="meta">{fmtDate(w.date, { weekday: true, year: true })} · {KIND_LABEL[w.kind]} · {fmtMin(w.durationMin)} · {w.entries.filter(e => !e.skipped).length}/{w.entries.length} harjoitetta{w.painDuring ? ` · kipu ${w.painDuring}/10` : ''}</div></div>
            {w.demo && <DemoTag />}
            <IconChevron class="chev" size={18} />
          </button>
        ))}
      </div>
      {edit && <WorkoutSheet w={edit} onClose={() => setEdit(null)} />}
    </div>
  );
}

function WorkoutSheet({ w, onClose }: { w: WorkoutSession; onClose: () => void }) {
  const [x, setX] = useState(w);
  return (
    <Sheet open onClose={onClose} title={w.title}>
      <div class="stack">
        <div class="list">
          {x.entries.map(e => { const dr = drill(e.drillId); return (
            <div class="list-item"><div class="grow"><b class="small">{dr?.name ?? e.drillId}</b><div class="meta">{e.skipped ? 'Ohitettu' : [e.metricValue !== undefined && `${fmt(e.metricValue, 1)} ${dr?.metric.unit ?? ''}`, e.sets.length && `${e.sets.length} sarjaa${e.sets.some(s => s.weightKg) ? ` (${e.sets.map(s => `${s.reps ?? '–'}×${s.weightKg ?? 0}`).join(', ')})` : ''}`, e.feel && `tuntuma ${e.feel}/5`, e.note].filter(Boolean).join(' · ') || 'Ei kirjauksia'}</div></div>{e.success !== undefined && <span class={`tag ${e.success ? 'green' : 'amber'}`}>{e.success ? '✓' : '–'}</span>}</div>
          ); })}
        </div>
        <div class="grid-2">
          <Stepper label="RPE" value={x.rpe} onChange={v => setX({ ...x, rpe: v ?? x.rpe })} min={1} max={10} />
          <Stepper label="Kesto" unit="min" value={x.durationMin} onChange={v => setX({ ...x, durationMin: v ?? x.durationMin })} step={5} min={1} max={600} />
        </div>
        <Field label="Päivä"><input class="input" type="date" value={x.date} onInput={e => setX({ ...x, date: (e.target as HTMLInputElement).value || x.date })} /></Field>
        <TextField label="Muistiinpanot" value={x.notes ?? ''} onChange={v => setX({ ...x, notes: v || undefined })} multiline />
        <div class="row" style={{ justifyContent: 'flex-end' }}>
          <button class="btn danger" onClick={async () => { await remove('workouts', w.id, 'Sessio poistettu'); onClose(); }}><IconTrash size={16} /> Poista</button>
          <button class="btn primary" onClick={async () => { await save('workouts', x, 'Sessio päivitetty'); onClose(); }}>Tallenna</button>
        </div>
      </div>
    </Sheet>
  );
}

// =====================================================================
// Palautuminen
// =====================================================================
function Recovery() {
  const d = useData();
  const [del, setDel] = useState<CheckIn | null>(null);
  const cis = [...d.checkins].sort((a, b) => a.date.localeCompare(b.date) || a.createdAt.localeCompare(b.createdAt));
  const last = cis.slice(-60);
  return (
    <div class="stack l">
      {!cis.length && <Empty title="Ei tilannearvioita" action={<button class="btn primary" onClick={() => dispatchEvent(new CustomEvent('maxout:checkin'))}>Tee tilannearvio</button>}>Päivittäinen 30 sekunnin arvio ohjaa ohjelman mukautusta.</Empty>}
      {last.length > 0 && (
        <>
          <section class="panel stack"><span class="eyebrow">Valmius (0–100)</span><TrendChart points={last.map(c => ({ x: c.date, y: computeReadiness(c).score }))} digits={0} window={7} color="var(--green)" /></section>
          <section class="panel stack"><span class="eyebrow">Uni (h)</span><TrendChart points={last.map(c => ({ x: c.date, y: c.sleepH }))} unit="h" window={7} goal={7.5} /></section>
          {last.some(c => c.pain > 0) && <section class="panel stack"><span class="eyebrow">Kipu (0–10)</span><TrendChart points={last.map(c => ({ x: c.date, y: c.pain }))} digits={0} window={7} color="var(--amber)" betterLow /></section>}
        </>
      )}
      <div class="list">
        {[...cis].reverse().slice(0, 60).map(c => { const r = computeReadiness(c); return (
          <div class="list-item">
            <div class="stack s center" style={{ width: '46px', gap: 0 }}><span class="mid-num" style={{ fontSize: '22px' }}>{r.score}</span></div>
            <div class="grow"><b class="small">{fmtDate(c.date, { weekday: true, year: true })}</b><div class="meta">Uni {fmt(c.sleepH, 1)} h · energia {c.energy}/5 · arkuus {c.soreness}/5{c.pain ? ` · kipu ${c.pain}/10` : ''} · aikaa {fmtMin(c.availableMin)}</div></div>
            {c.demo && <DemoTag />}
            <button class="icon-btn" aria-label="Poista arvio" onClick={() => setDel(c)}><IconTrash size={17} /></button>
          </div>
        ); })}
      </div>
      <Confirm open={!!del} title="Poista tilannearvio?" body="Arvio poistetaan. Voit kumota poiston." danger confirmLabel="Poista" onConfirm={() => del && remove('checkins', del.id, 'Arvio poistettu')} onClose={() => setDel(null)} />
    </div>
  );
}

export { Scale };
