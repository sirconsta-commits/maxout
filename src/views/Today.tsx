import { useMemo } from 'preact/hooks';
import { useData } from '../app/hooks';
import { dayPlan } from '../engine/today';
import { buildInsights, dailyBrief, todayCheckin } from '../engine/insights';
import { phaseFor, WEEK_TYPE_LABEL } from '../engine/phase';
import { KIND_LABEL } from '../engine/planner';
import { addDays, fmtLongDate, fmtMin, mondayOf, today, weekDates, WEEKDAYS_SHORT, relDay } from '../lib/date';
import { drill } from '../content';
import { Gauge, Ring } from '../ui/charts';
import { InsightCard, openCheckin } from './Insights';
import { LogoMark } from '../ui/brand';
import { IconChevron, IconPlay, IconSettings, IconFlag, IconBall, IconLab, IconHeart } from '../ui/icons';
import { DemoTag } from '../ui/kit';
import { FigureAnim } from '../anim/Figure';
import type { PlannedSession } from '../data/models';

export function Today() {
  const d = useData();
  const t = today();
  const ph = phaseFor(d.profile, t);
  const plan = useMemo(() => dayPlan(d, t), [d.plan, d.checkins, d.profile, d.workouts]);
  const insights = useMemo(() => buildInsights(d, t), [d]);
  const ci = todayCheckin(d, t);
  const r = plan.readiness;
  const planned = plan.sessions.filter(s => s.orig.status === 'planned' && s.adapted.blocks.length);
  const main = planned[0];
  const mainDrill = main ? drill(main.adapted.blocks.find(b => b.priority === 1)?.drillId ?? main.adapted.blocks[0]?.drillId ?? '') : undefined;
  const done = plan.sessions.filter(s => s.orig.status === 'done');
  const changes = plan.sessions.flatMap(s => s.changes);

  // Viikko
  const mon = mondayOf(t);
  const week = weekDates(mon).map(date => {
    const ps = d.plan.filter(s => s.date === date && s.status !== 'skipped');
    const planMin = ps.reduce((a, s) => a + s.durationMin, 0);
    const doneMin = d.workouts.filter(w => w.date === date).reduce((a, w) => a + w.durationMin, 0);
    return { date, planMin, doneMin, rest: d.profile.restDays.includes(weekDates(mon).indexOf(date)) && !ps.length };
  });
  const wkPlan = week.reduce((a, w) => a + w.planMin, 0);
  const wkDone = week.reduce((a, w) => a + w.doneMin, 0);
  const next = d.plan.filter(s => s.date > t && s.status === 'planned').sort((a, b) => a.date.localeCompare(b.date) || a.order - b.order)[0];
  const top = insights.filter(i => i.id !== 'checkin').slice(0, 2);

  return (
    <div class="stack l">
      <div class="topbar">
        <a href="#/" class="brand hide-wide"><LogoMark size={30} /></a>
        <div class="stack s show-wide" style={{ gap: 0 }}><span class="eyebrow">{ph.label}</span></div>
        <div class="actions">
          {d.settings.showDemoData && (d.workouts.some(w => w.demo) || d.rounds.some(r => r.demo)) && <DemoTag />}
          <a class="icon-btn" href="#/valmentaja/asetukset" aria-label="Asetukset"><IconSettings /></a>
        </div>
      </div>

      <header class="stack s">
        <span class="eyebrow red">{ph.label} · {WEEK_TYPE_LABEL[ph.type]}</span>
        <h1>{fmtLongDate(t)}</h1>
        <p class="text-2" style={{ maxWidth: '60ch' }}>{dailyBrief(d, t)}</p>
      </header>

      <div class="split">
        <div class="stack l">
          {/* Päivän harjoitus */}
          <section class="hero stagger" aria-label="Päivän harjoitus">
            <div class="slash" />
            {main ? (
              <div class="stack">
                <div class="row between">
                  <span class="eyebrow">Päivän harjoitus · {KIND_LABEL[main.adapted.kind]}</span>
                  <span class="tag">{fmtMin(main.adapted.durationMin)}</span>
                </div>
                <h2 style={{ fontSize: '32px', fontStyle: 'italic' }}>{main.adapted.title}</h2>
                <div class="stack s">
                  <span class="eyebrow" style={{ fontSize: '11px' }}>Tärkein tavoite</span>
                  <p style={{ fontWeight: 600 }}>{main.adapted.focus}</p>
                </div>
                {mainDrill?.animation && <div style={{ maxWidth: '360px' }}><FigureAnim clipId={mainDrill.animation} compact /></div>}
                <p class="small muted">{main.adapted.why}</p>
                <a class="btn primary xl block" href={`#/sessio/${main.orig.id}`}><IconPlay size={20} /> Aloita</a>
                {planned.length > 1 && <p class="small muted center">+ {planned.length - 1} muuta sessiota tänään · yhteensä {fmtMin(plan.totalMin)}</p>}
              </div>
            ) : (
              <div class="stack">
                <span class="eyebrow">Tänään</span>
                <h2 style={{ fontSize: '30px', fontStyle: 'italic' }}>{done.length ? 'Päivän työ tehty' : r?.level === 'rest' ? 'Lepopäivä' : d.profile.restDays.includes((new Date().getDay() + 6) % 7) ? 'Lepopäivä' : 'Ei suunniteltua harjoitusta'}</h2>
                <p class="text-2">{done.length ? `${done.length} sessiota kirjattu. Palautuminen alkaa nyt: ravinto, nesteytys, uni.` : 'Kevyt kävely ja liikkuvuus ovat sallittuja. Kehitys tapahtuu palautuessa.'}</p>
                <div class="row wrap"><a class="btn outline" href="#/harjoittelu">Avaa viikko-ohjelma</a></div>
              </div>
            )}
          </section>

          {changes.length > 0 && (
            <section class="panel stack s" style={{ borderColor: 'var(--amber)' }}>
              <span class="eyebrow" style={{ color: 'var(--amber)' }}>Ohjelmaa mukautettu tänään</span>
              <ul class="small text-2" style={{ margin: 0, paddingLeft: '18px' }}>{[...new Set(changes)].slice(0, 6).map(c => <li>{c}</li>)}</ul>
              {plan.origMin !== plan.totalMin && <p class="tiny muted">Alkuperäinen {fmtMin(plan.origMin)} → {fmtMin(plan.totalMin)}</p>}
            </section>
          )}

          {plan.sessions.length > 0 && (
            <section>
              <div class="section-head"><h2>Tänään</h2><span class="small muted">{fmtMin(plan.totalMin)}</span></div>
              <div class="list">
                {plan.sessions.map(s => <SessionRow s={s.adapted} status={s.orig.status} />)}
              </div>
            </section>
          )}
        </div>

        <div class="stack l sticky">
          {/* Valmius */}
          <section class="panel row" style={{ gap: '16px' }}>
            <Gauge value={r?.score ?? null} size={128} label="VALMIUS" />
            <div class="stack s grow">
              {ci ? (
                <>
                  <b>{r?.title}</b>
                  <p class="small text-2">{r?.reasons.length ? r.reasons.slice(0, 3).join(' · ') : 'Ei rajoittavia tekijöitä.'}</p>
                  <button class="btn small ghost" style={{ alignSelf: 'flex-start', marginLeft: '-12px' }} onClick={() => openCheckin()}>Muokkaa arviota</button>
                </>
              ) : (
                <>
                  <b>Miten palauduit?</b>
                  <p class="small text-2">30 sekunnin arvio mukauttaa päivän ohjelman.</p>
                  <button class="btn small primary" style={{ alignSelf: 'flex-start' }} onClick={() => openCheckin()}>Tee tilannearvio</button>
                </>
              )}
            </div>
          </section>

          {/* Viikko */}
          <section class="panel stack">
            <div class="row between"><span class="eyebrow">Viikko</span><span class="small"><b class="num">{(wkDone / 60).toFixed(1).replace('.', ',')}</b><span class="muted"> / {(wkPlan / 60).toFixed(1).replace('.', ',')} h</span></span></div>
            <div class="grid-auto" style={{ gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
              {week.map((w, i) => (
                <a href="#/harjoittelu" class="stack s" style={{ alignItems: 'center', textDecoration: 'none', gap: '4px' }}>
                  <span class="tiny" style={{ color: w.date === t ? 'var(--red)' : 'var(--muted)', fontWeight: 700 }}>{WEEKDAYS_SHORT[i]}</span>
                  <Ring value={w.planMin ? w.doneMin / w.planMin : w.doneMin ? 1 : 0} size={34} color={w.doneMin >= w.planMin && w.planMin ? 'var(--green)' : 'var(--red)'}>
                    {w.rest ? '–' : w.planMin ? Math.round(w.planMin / 60 * 10) / 10 : ''}
                  </Ring>
                </a>
              ))}
            </div>
            {next && <a href="#/harjoittelu" class="row between small" style={{ textDecoration: 'none' }}><span class="muted">Seuraava: <b style={{ color: 'var(--text)' }}>{relDay(next.date)} · {next.title}</b></span><IconChevron size={16} /></a>}
          </section>

          {/* Pikakirjaukset */}
          <section class="grid-2">
            <a class="panel row" href="#/kehitys/kierrokset?uusi" style={{ textDecoration: 'none', padding: '14px' }}><IconFlag size={20} /><b class="small">Kirjaa kierros</b></a>
            <a class="panel row" href="#/kehitys/lyonnit?uusi" style={{ textDecoration: 'none', padding: '14px' }}><IconBall size={20} /><b class="small">Lyöntidata</b></a>
            <a class="panel row" href="#/lab/testi" style={{ textDecoration: 'none', padding: '14px' }}><IconLab size={20} /><b class="small">Swing Lab -testi</b></a>
            <button class="panel row" onClick={openCheckin} style={{ padding: '14px', textAlign: 'left' }}><IconHeart size={20} /><b class="small">Tilannearvio</b></button>
          </section>

          {/* Valmentaja */}
          {top.length > 0 && (
            <section class="stack">
              <div class="section-head"><h2>Valmentaja</h2><a class="small muted" href="#/valmentaja">Kaikki</a></div>
              {top.map(i => <InsightCard i={i} compact />)}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

export function SessionRow({ s, status }: { s: PlannedSession; status: PlannedSession['status'] }) {
  return (
    <a class="list-item" href={status === 'planned' ? `#/sessio/${s.id}` : '#/kehitys/harjoittelu'} style={{ opacity: status === 'skipped' ? 0.5 : 1 }}>
      <span class="pill-dot" style={{ background: status === 'done' ? 'var(--green)' : status === 'skipped' ? 'var(--faint)' : 'var(--red)' }} />
      <div class="grow">
        <div style={{ fontWeight: 650, textDecoration: status === 'skipped' ? 'line-through' : undefined }}>{s.title}</div>
        <div class="meta">{KIND_LABEL[s.kind]} · {fmtMin(s.durationMin)} · {s.blocks.length} osaa{status === 'done' ? ' · tehty' : ''}</div>
      </div>
      <IconChevron class="chev" size={18} />
    </a>
  );
}

export { addDays };
