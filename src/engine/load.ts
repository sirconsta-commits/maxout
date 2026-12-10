/**
 * Kuormituksen seuranta: session-RPE × minuutit (Foster ym. 2001).
 * Akuutti:krooninen-suhdetta (ACWR) käytetään vain varovaisena hälytysmerkkinä – sen ennustearvo on kiistelty (Impellizzeri ym. 2020).
 */
import type { WorkoutSession } from '../data/models';
import { addDays, diffDays, today } from '../lib/date';

export const sessionLoad = (w: WorkoutSession) => Math.max(0, (w.rpe || 0) * (w.durationMin || 0));

export function dailyLoads(workouts: WorkoutSession[], days: number, ref = today()): number[] {
  const out = new Array(days).fill(0);
  for (const w of workouts) {
    const d = diffDays(ref, w.date);
    if (d >= 0 && d < days) out[days - 1 - d] += sessionLoad(w);
  }
  return out;
}

export interface LoadStatus {
  acute: number;    // 7 vrk summa
  chronic: number;  // 28 vrk viikkokeskiarvo
  acwr: number | null;
  weekMinutes: number;
  monotony: number | null;
  daysOfData: number;
  flag: 'ok' | 'high' | 'spike' | 'low' | 'insufficient';
  message: string;
}

export function loadStatus(workouts: WorkoutSession[], ref = today()): LoadStatus {
  const d28 = dailyLoads(workouts, 28, ref);
  const acute = d28.slice(21).reduce((a, b) => a + b, 0);
  const chronic = d28.reduce((a, b) => a + b, 0) / 4;
  const weekMinutes = workouts.filter(w => diffDays(ref, w.date) >= 0 && diffDays(ref, w.date) < 7).reduce((a, w) => a + w.durationMin, 0);
  const first = workouts.reduce<string | null>((m, w) => (!m || w.date < m ? w.date : m), null);
  const daysOfData = first ? diffDays(ref, first) + 1 : 0;
  const last7 = d28.slice(21);
  const m7 = last7.reduce((a, b) => a + b, 0) / 7;
  const sd7 = Math.sqrt(last7.reduce((a, x) => a + (x - m7) ** 2, 0) / 7);
  const monotony = sd7 > 0 ? m7 / sd7 : null;
  let acwr: number | null = chronic > 0 ? acute / chronic : null;
  let flag: LoadStatus['flag'] = 'ok';
  let message = 'Kuormitus on tasaista.';
  if (daysOfData < 21) {
    flag = 'insufficient'; acwr = daysOfData >= 14 ? acwr : null;
    message = 'Kuormitushistoriaa on alle 3 viikkoa – trendiä ei voi vielä arvioida.';
  } else if (acwr !== null && acwr > 1.5) {
    flag = 'spike';
    message = `Viikon kuormitus on ${Math.round((acwr - 1) * 100)} % yli 4 viikon keskiarvon. Nosta kuormaa maltillisemmin (nyrkkisääntö: korkeintaan ~10–20 % viikossa).`;
  } else if (acwr !== null && acwr > 1.3) {
    flag = 'high';
    message = 'Kuormitus on nousussa. Seuraa palautumista tarkasti.';
  } else if (acwr !== null && acwr < 0.6) {
    flag = 'low';
    message = 'Kuormitus on selvästi tavallista matalampi (lepo, sairaus tai kevyt viikko).';
  }
  return { acute, chronic, acwr, weekMinutes, monotony, daysOfData, flag, message };
}

export function minutesByKind(workouts: WorkoutSession[], from: string, to: string) {
  const out: Record<string, number> = {};
  for (const w of workouts) if (w.date >= from && w.date <= to) out[w.kind] = (out[w.kind] ?? 0) + w.durationMin;
  return out;
}

export function weekRange(monday: string) {
  return { from: monday, to: addDays(monday, 6) };
}
