import type { Allocation, Profile, Settings } from '../data/models';
import { mondayOf, today } from '../lib/date';
import { nowIso } from '../lib/id';

/** Käyttäjän antama alustava talvijakauma (28 h) */
export const WINTER_ALLOC: Allocation = { swing: 10, sim: 5, course: 0, putting: 4, shortgame: 3, fitness: 4, analysis: 2 };
/** Käyttäjän antama alustava pelikauden jakauma (28 h) */
export const SEASON_ALLOC: Allocation = { swing: 5, sim: 0, course: 12, putting: 3, shortgame: 4, fitness: 3, analysis: 1 };

export const ALLOC_LABEL: Record<keyof Allocation, string> = {
  swing: 'Svingi ja pallonlyönti',
  sim: 'Simulaattoripelaaminen',
  course: 'Pelaaminen kentällä',
  putting: 'Puttaaminen',
  shortgame: 'Lähipeli',
  fitness: 'Fysiikka ja nopeus',
  analysis: 'Analysointi',
};

export function defaultProfile(): Profile {
  const t = today();
  return {
    id: 'me',
    name: '',
    age: 37,
    sex: 'male',
    handicap: 20.9,
    clubSpeedEstimate: 96,
    clubSpeedVerified: false,
    bestScores: { red: 84, yellow: 89, white: 97 },
    dominantHand: 'right',
    weeklyHoursBudget: 28,
    restDays: [0],
    equipment: ['club', 'balls', 'mat', 'net', 'alignment-sticks', 'band', 'dumbbells', 'medball', 'putter', 'putting-mat'],
    locations: ['home', 'sim', 'gym', 'range'],
    seasonMode: 'auto',
    winterAllocation: { ...WINTER_ALLOC },
    seasonAllocation: { ...SEASON_ALLOC },
    winterStart: mondayOf(t),
    seasonStart: '2027-05-03',
    trackPhase: {},
    injuries: '',
    painAreas: [],
    onboarded: false,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  };
}

export function defaultSettings(): Settings {
  return {
    id: 'app',
    theme: 'dark',
    sound: true,
    haptics: true,
    keepAwake: true,
    backupReminderDays: 14,
    showDemoData: true,
  };
}

export function allocTotal(a: Allocation): number {
  return Object.values(a).reduce((s, x) => s + (x || 0), 0);
}
