/**
 * Jaksotus: 16 viikon talvijakso + pelikauden 4 viikon syklit.
 * Viikon tyyppi ohjaa harjoitusmäärää (volume) ja voimaharjoittelun painotusta.
 */
import type { Profile } from '../data/models';
import { addDays, diffDays, fromISO, mondayOf, seasonFor } from '../lib/date';

export type WeekType = 'test' | 'build' | 'deload' | 'maintain' | 'transition';
export type StrengthEmphasis = 'endurance' | 'strength' | 'power' | 'maintain';

export interface PhaseInfo {
  season: 'winter' | 'season' | 'transition';
  week: number;          // 1-pohjainen viikko jaksossa
  totalWeeks: number;
  type: WeekType;
  volume: number;        // kerroin aikabudjettiin
  block: string;         // mesosyklin nimi
  blockGoal: string;
  strength: StrengthEmphasis;
  label: string;         // esim. "Talvijakso · vk 3/16"
}

interface WeekDef { type: WeekType; volume: number }
const WINTER_WEEKS: WeekDef[] = [
  { type: 'test', volume: 0.7 },
  { type: 'build', volume: 0.85 },
  { type: 'build', volume: 0.95 },
  { type: 'deload', volume: 0.6 },
  { type: 'build', volume: 0.9 },
  { type: 'build', volume: 1.0 },
  { type: 'build', volume: 1.0 },
  { type: 'test', volume: 0.7 },
  { type: 'build', volume: 0.9 },
  { type: 'build', volume: 1.0 },
  { type: 'build', volume: 1.0 },
  { type: 'deload', volume: 0.6 },
  { type: 'build', volume: 0.95 },
  { type: 'build', volume: 1.0 },
  { type: 'build', volume: 0.9 },
  { type: 'test', volume: 0.7 },
];

const WINTER_BLOCKS: { name: string; goal: string; strength: StrengthEmphasis }[] = [
  { name: 'Perusta', goal: 'Hoganin kompakti liikemalli, liikkuvuus ja lähtötason mittaus', strength: 'endurance' },
  { name: 'Rakenne', goal: 'Osumapuhtaus, voimataso ja svingin laajentaminen', strength: 'strength' },
  { name: 'Nopeus', goal: 'Mailanpään nopeus hallitusti, hajonnan pienentäminen', strength: 'power' },
  { name: 'Siirto', goal: 'Pelaaminen, paine ja vaistonvarainen suoritus', strength: 'maintain' },
];

export const WEEK_TYPE_LABEL: Record<WeekType, string> = {
  test: 'Testiviikko', build: 'Kehitysviikko', deload: 'Kevyt viikko', maintain: 'Ylläpito', transition: 'Siirtymä',
};

export function phaseFor(profile: Profile, anyDate: string): PhaseInfo {
  const monday = mondayOf(anyDate);
  const winterStart = mondayOf(profile.winterStart);
  const seasonStart = mondayOf(profile.seasonStart);
  const wIdx = Math.floor(diffDays(monday, winterStart) / 7);

  let mode: 'winter' | 'season' | 'transition';
  if (profile.seasonMode === 'winter') mode = 'winter';
  else if (profile.seasonMode === 'season') mode = 'season';
  else if (wIdx >= 0 && wIdx < 16) mode = 'winter';
  else if (seasonFor(monday) === 'season' || diffDays(monday, seasonStart) >= 0 && fromISO(monday).getMonth() + 1 <= 10) mode = 'season';
  else mode = 'transition';

  if (mode === 'winter') {
    const i = ((wIdx % 16) + 16) % 16;
    const w = WINTER_WEEKS[i];
    const b = WINTER_BLOCKS[Math.floor(i / 4)];
    return {
      season: 'winter', week: i + 1, totalWeeks: 16, type: w.type, volume: w.volume,
      block: b.name, blockGoal: b.goal, strength: w.type === 'deload' ? 'maintain' : b.strength,
      label: `Talvijakso · vk ${i + 1}/16`,
    };
  }
  if (mode === 'season') {
    const sIdx = Math.max(0, Math.floor(diffDays(monday, seasonStart) / 7));
    const inCycle = sIdx % 4;
    const light = inCycle === 3;
    return {
      season: 'season', week: sIdx + 1, totalWeeks: 26, type: light ? 'deload' : sIdx === 0 ? 'test' : 'maintain',
      volume: light ? 0.7 : sIdx === 0 ? 0.8 : 1,
      block: 'Pelikausi', blockGoal: 'Tuloksenteko kentällä, taitojen ylläpito ja voiman säilyttäminen',
      strength: 'maintain', label: `Pelikausi · vk ${sIdx + 1}`,
    };
  }
  return {
    season: 'transition', week: 1, totalWeeks: 1, type: 'transition', volume: 0.75,
    block: 'Siirtymä', blockGoal: 'Palautuminen, kevyt ylläpito ja valmistautuminen seuraavaan jaksoon',
    strength: 'maintain', label: 'Siirtymäjakso',
  };
}

/** Talvijakson viikkojen yleiskuva (16 viikkoa) */
export function winterOverview(profile: Profile) {
  const start = mondayOf(profile.winterStart);
  return WINTER_WEEKS.map((w, i) => {
    const b = WINTER_BLOCKS[Math.floor(i / 4)];
    return { week: i + 1, monday: addDays(start, i * 7), ...w, block: b.name, blockGoal: b.goal };
  });
}

export const STRENGTH_DOSE: Record<StrengthEmphasis, { sets: number; reps: string; note: string }> = {
  endurance: { sets: 3, reps: '10–12', note: 'RIR 3 · hallittu tempo, tekniikka edellä' },
  strength: { sets: 4, reps: '5–6', note: 'RIR 2 · raskas mutta puhdas' },
  power: { sets: 3, reps: '3–5', note: 'Räjähtävä nosto, RIR 3 · laatu ennen määrää' },
  maintain: { sets: 2, reps: '5–6', note: 'RIR 2–3 · ylläpito, ei väsytystä' },
};
