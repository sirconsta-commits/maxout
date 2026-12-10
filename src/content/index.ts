/**
 * Sisältörekisteri: yhdistää kaikki harjoitteet, polut, testit ja tietopankin.
 * Käyttäjän omat harjoitteet rekisteröidään ajonaikaisesti (registerCustomDrills).
 */
import type { Article, AssessmentTest, Drill, DrillCategory, GlossaryTerm, SwingHypothesis, Track } from './types';
import { CORE_DRILLS, CORE_TRACKS } from './drills-core';
import { SWING_DRILLS, SWING_TRACKS } from './drills-swing';
import { SHORTGAME_DRILLS, SHORTGAME_TRACKS } from './drills-shortgame';
import { FITNESS_DRILLS, FITNESS_TRACKS } from './drills-fitness';
import { ASSESSMENT_TESTS } from './assessment';
import { KB_TECHNIQUE } from './kb-technique';
import { KB_TRAINING } from './kb-training';
import { GLOSSARY } from './glossary';
import { HYPOTHESES } from './hypotheses';

export const BUILTIN_DRILLS: Drill[] = dedupe([...CORE_DRILLS, ...SWING_DRILLS, ...SHORTGAME_DRILLS, ...FITNESS_DRILLS]);
export const TRACKS: Track[] = dedupe([...SWING_TRACKS, ...SHORTGAME_TRACKS, ...FITNESS_TRACKS, ...CORE_TRACKS]);
export const TESTS: AssessmentTest[] = ASSESSMENT_TESTS;
export const ARTICLES: Article[] = dedupe([...KB_TECHNIQUE, ...KB_TRAINING]);
export const TERMS: GlossaryTerm[] = GLOSSARY;
export const BUILTIN_HYPOTHESES: SwingHypothesis[] = HYPOTHESES;

function dedupe<T extends { id: string }>(xs: T[]): T[] {
  const seen = new Set<string>();
  return xs.filter(x => (seen.has(x.id) ? false : (seen.add(x.id), true)));
}

let drillMap = new Map<string, Drill>(BUILTIN_DRILLS.map(d => [d.id, d]));
let customIds = new Set<string>();

export function registerCustomDrills(custom: Drill[]) {
  drillMap = new Map<string, Drill>(BUILTIN_DRILLS.map(d => [d.id, d]));
  customIds = new Set(custom.map(d => d.id));
  for (const d of custom) drillMap.set(d.id, d);
}

export function drill(id: string): Drill | undefined {
  return drillMap.get(id);
}
export function allDrills(): Drill[] {
  return [...drillMap.values()];
}
export function isCustom(id: string) {
  return customIds.has(id);
}

export function trackDrills(trackId: string): Drill[] {
  return allDrills()
    .filter(d => d.track === trackId)
    .sort((a, b) => (a.phase ?? 99) - (b.phase ?? 99) || a.name.localeCompare(b.name, 'fi'));
}

export function trackPhases(trackId: string): number[] {
  return [...new Set(trackDrills(trackId).map(d => d.phase ?? 0).filter(p => p > 0))].sort((a, b) => a - b);
}

export function track(id: string) {
  return TRACKS.find(t => t.id === id);
}

export const article = (id: string) => ARTICLES.find(a => a.id === id);
export const test = (id: string) => TESTS.find(t => t.id === id);

export const CATEGORY_LABEL: Record<DrillCategory, string> = {
  swing: 'Svingi', driver: 'Draiveri', speed: 'Nopeus', irons: 'Pitkä peli', wedges: 'Wedget',
  shortgame: 'Lähipeli', bunker: 'Bunkkeri', putting: 'Puttaus', strategy: 'Strategia', mental: 'Henkinen',
  strength: 'Voima', power: 'Räjähtävyys', mobility: 'Liikkuvuus', warmup: 'Lämmittely', recovery: 'Palautuminen',
  analysis: 'Analyysi', play: 'Pelaaminen',
};

export const EVIDENCE_LABEL = {
  tutkimus: 'Tutkimusnäyttö',
  asiantuntija: 'Asiantuntijakonsensus',
  valmennusmielikuva: 'Valmennusmielikuva',
  hypoteesi: 'Hypoteesi',
} as const;

/** Yksinkertainen, aksentit huomioiva haku */
export function norm(s: string) {
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}
export function searchScore(hay: string[], q: string): number {
  const terms = norm(q).split(/\s+/).filter(Boolean);
  if (!terms.length) return 0;
  const h = hay.map(norm);
  let score = 0;
  for (const t of terms) {
    let best = 0;
    h.forEach((x, i) => {
      if (x.includes(t)) best = Math.max(best, (i === 0 ? 5 : 1) + (x.startsWith(t) ? 1 : 0));
    });
    if (!best) return 0;
    score += best;
  }
  return score;
}
