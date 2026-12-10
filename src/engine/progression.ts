/**
 * Etenemissäännöt: milloin polulla siirrytään seuraavaan vaiheeseen tai palataan helpompaan.
 * Sääntö: ≥ 2 onnistunutta suoritusta 3 viimeisestä nykyisen vaiheen harjoitteessa → ehdota etenemistä.
 * 3 peräkkäistä epäonnistumista → ehdota helpotusta.
 */
import type { Drill } from '../content/types';
import { drill, TRACKS, trackDrills, trackPhases } from '../content';
import type { EntryLog, Profile, WorkoutSession } from '../data/models';
import { sortBy } from '../lib/id';

export function entrySuccess(e: EntryLog, d?: Drill): boolean | undefined {
  if (e.skipped) return undefined;
  if (typeof e.success === 'boolean') return e.success;
  const t = d?.metric.targetValue;
  if (t === undefined || e.metricValue === undefined) return undefined;
  const hi = d?.metric.higherIsBetter !== false;
  return hi ? e.metricValue >= t : e.metricValue <= t;
}

export interface TrackStatus {
  trackId: string;
  name: string;
  phase: number;
  maxPhase: number;
  recent: { date: string; drillId: string; success?: boolean; value?: number }[];
  suggestion: 'advance' | 'regress' | null;
  reason: string;
}

export function trackStatus(p: Profile, workouts: WorkoutSession[]): TrackStatus[] {
  const out: TrackStatus[] = [];
  const ws = sortBy(workouts, w => w.date + w.startedAt, -1);
  for (const t of TRACKS) {
    const phases = trackPhases(t.id);
    if (!phases.length) continue;
    const phase = Math.max(1, p.trackPhase[t.id] ?? 1);
    const maxPhase = Math.max(...phases);
    const phaseIds = new Set(trackDrills(t.id).filter(d => (d.phase ?? 1) === phase).map(d => d.id));
    const recent: TrackStatus['recent'] = [];
    for (const w of ws) {
      for (const e of w.entries) {
        if (!phaseIds.has(e.drillId) || e.skipped) continue;
        recent.push({ date: w.date, drillId: e.drillId, success: entrySuccess(e, drill(e.drillId)), value: e.metricValue });
      }
      if (recent.length >= 3) break;
    }
    const last3 = recent.slice(0, 3).filter(r => r.success !== undefined);
    const wins = last3.filter(r => r.success).length;
    let suggestion: TrackStatus['suggestion'] = null;
    let reason = last3.length ? `${wins}/${last3.length} onnistunutta viimeisimmistä` : 'Ei vielä kirjattuja tuloksia tästä vaiheesta';
    if (last3.length >= 2 && wins >= 2 && phase < maxPhase) {
      suggestion = 'advance';
      reason = `${wins}/${last3.length} viimeisintä suoritusta täytti onnistumiskriteerin.`;
    } else if (last3.length === 3 && wins === 0) {
      suggestion = 'regress';
      reason = '3 peräkkäistä suoritusta jäi tavoitteesta.';
    }
    out.push({ trackId: t.id, name: t.name, phase, maxPhase, recent, suggestion, reason });
  }
  return out;
}

export function nextPhaseDrill(trackId: string, phase: number): Drill | undefined {
  return trackDrills(trackId).find(d => (d.phase ?? 1) === phase + 1);
}
