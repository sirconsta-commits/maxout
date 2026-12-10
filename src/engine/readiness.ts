/**
 * Päivittäinen valmiusarvio (readiness).
 * Sääntöpohjainen ja läpinäkyvä: jokainen pistevähennys perustellaan.
 * Tämä on harjoittelun ohjaustyökalu, ei terveysarvio tai diagnoosi.
 */
import type { CheckIn } from '../data/models';
import { clamp } from '../lib/id';

export type ReadinessLevel = 'normal' | 'reduce' | 'technique' | 'mobility' | 'rest';

export interface Readiness {
  score: number;               // 0–100
  level: ReadinessLevel;
  title: string;
  advice: string;
  reasons: string[];
  /** Kerroin harjoitusmäärälle */
  volumeFactor: number;
  /** Suurin sallittu intensiteetti (1–5) */
  maxIntensity: number;
  painStop: boolean;
}

export const LEVEL_INFO: Record<ReadinessLevel, { title: string; advice: string; volumeFactor: number; maxIntensity: number }> = {
  normal: { title: 'Normaali harjoituspäivä', advice: 'Tee ohjelma suunnitellusti.', volumeFactor: 1, maxIntensity: 5 },
  reduce: { title: 'Kevyempi päivä', advice: 'Määrää −25 %, ei maksimaalisia nopeus- tai voimasarjoja.', volumeFactor: 0.75, maxIntensity: 3 },
  technique: { title: 'Tekniikkaa pienellä teholla', advice: 'Rauhallinen tekniikka, puttaus ja lähipeli. Ei nopeus- eikä raskasta voimaharjoittelua.', volumeFactor: 0.6, maxIntensity: 2 },
  mobility: { title: 'Liikkuvuus ja palautuminen', advice: 'Kevyt liikkuvuus, kävely, puttaus halutessa. Ei lyöntimääriä.', volumeFactor: 0.4, maxIntensity: 1 },
  rest: { title: 'Lepopäivä', advice: 'Lepää. Kevyt kävely on ok.', volumeFactor: 0, maxIntensity: 0 },
};

export function computeReadiness(c: CheckIn, opts: { acwr?: number | null } = {}): Readiness {
  let score = 100;
  const reasons: string[] = [];

  // Uni (määrä): 7–9 h ihanne
  if (c.sleepH < 5) { score -= 25; reasons.push(`Unta vain ${c.sleepH} h`); }
  else if (c.sleepH < 6) { score -= 15; reasons.push(`Unta ${c.sleepH} h (alle 6 h)`); }
  else if (c.sleepH < 7) { score -= 7; reasons.push(`Unta ${c.sleepH} h (alle 7 h)`); }

  // 1–5-asteikot: vain neutraalia huonompi vastaus vähentää pisteitä (neutraali = tavallinen päivä).
  const s5 = (v: number, w: number, label: string, inverse = false, neutral = 3) => {
    const bad = Math.max(0, inverse ? v - neutral : neutral - v);
    if (bad >= 1) reasons.push(label);
    score -= bad * w;
  };
  s5(c.sleepQ, 8, 'Heikko unen laatu');
  s5(c.energy, 10, 'Matala energiataso');
  s5(c.soreness, 9, 'Lihasarkuutta', true, 2);
  s5(c.stress, 6, 'Korkea stressi', true);
  s5(c.motivation, 4, 'Matala motivaatio');
  s5(c.recovery, 10, 'Koettu palautuminen heikko');

  if (opts.acwr && opts.acwr > 1.5) { score -= 10; reasons.push('Kuormitus noussut nopeasti viime viikkoina'); }

  score = clamp(Math.round(score), 0, 100);

  let level: ReadinessLevel =
    score >= 72 ? 'normal' : score >= 56 ? 'reduce' : score >= 42 ? 'technique' : score >= 28 ? 'mobility' : 'rest';

  // Kipu ohittaa pisteet
  let painStop = false;
  if (c.painSharp) {
    painStop = true;
    reasons.unshift('Terävää kipua ilmoitettu');
    if (level === 'normal' || level === 'reduce') level = 'technique';
  }
  if (c.pain >= 7) { level = 'rest'; reasons.unshift(`Kipu ${c.pain}/10`); painStop = true; }
  else if (c.pain >= 4) {
    reasons.unshift(`Kipu ${c.pain}/10`);
    if (level === 'normal' || level === 'reduce') level = 'technique';
  } else if (c.pain >= 3) {
    reasons.unshift(`Lievää kipua ${c.pain}/10`);
    if (level === 'normal') level = 'reduce';
  }

  const info = LEVEL_INFO[level];
  return { score, level, title: info.title, advice: info.advice, reasons, volumeFactor: info.volumeFactor, maxIntensity: info.maxIntensity, painStop };
}

export const PAIN_GUIDANCE =
  'Jos harjoitteen aikana tulee terävää, pistävää tai säteilevää kipua, keskeytä se harjoite heti. ' +
  'Jos kipu jatkuu, toistuu tai siihen liittyy turvotusta, puutumista tai voimattomuutta, hakeudu ammattilaisen (lääkäri tai fysioterapeutti) arvioon. ' +
  'Sovellus ei tee diagnooseja.';
