/** Päivän ohjelma mukautettuna tilannearvioon, kipuun ja käytettävissä olevaan aikaan. */
import type { AppData } from '../data/store';
import type { PlannedSession } from '../data/models';
import { adaptSession } from './planner';
import { readinessToday, todayCheckin } from './insights';
import { today } from '../lib/date';
import type { Readiness } from './readiness';

export interface DayPlan {
  sessions: { orig: PlannedSession; adapted: PlannedSession; changes: string[] }[];
  readiness: Readiness | null;
  totalMin: number;
  origMin: number;
}

export function dayPlan(d: AppData, date = today()): DayPlan {
  const r = date === today() ? readinessToday(d, date) : null;
  const ci = date === today() ? todayCheckin(d, date) : undefined;
  const list = d.plan.filter(s => s.date === date).sort((a, b) => a.order - b.order);
  const painAreas = [...new Set([...(d.profile.painAreas ?? []), ...(ci && ci.pain >= 3 ? ci.painAreas : [])])];
  let remaining = ci?.availableMin;
  const sessions = list.map(s => {
    if (s.status !== 'planned') return { orig: s, adapted: s, changes: [] };
    const a = adaptSession(s, {
      volumeFactor: r?.volumeFactor ?? 1,
      maxIntensity: r?.maxIntensity ?? 5,
      painAreas,
      availableMin: remaining !== undefined ? Math.max(0, remaining) : undefined,
    });
    if (remaining !== undefined) remaining -= a.session.durationMin;
    if (remaining !== undefined && remaining <= 0 && a.session.durationMin === 0) a.changes.push('Ei aikaa tänään – siirrä tai ohita');
    return { orig: s, adapted: a.session, changes: a.changes };
  });
  return {
    sessions,
    readiness: r,
    totalMin: sessions.filter(s => s.orig.status === 'planned').reduce((a, s) => a + s.adapted.durationMin, 0),
    origMin: sessions.filter(s => s.orig.status === 'planned').reduce((a, s) => a + s.orig.durationMin, 0),
  };
}
