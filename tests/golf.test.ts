import { describe, expect, it } from 'vitest';
import { courseHandicap, estimateIndex, scoreDifferential, expectedPutts, strokesOnHole } from '../src/engine/golfstats';
import type { Round } from '../src/data/models';

const rd = (gross: number, i: number, extra: Partial<Round> = {}): Round => ({ id: `r${i}`, createdAt: '', date: `2026-08-${10 + i}`, mode: 'course', course: 'X', tee: 'yellow', holes: 18, par: 72, gross, courseRating: 70, slope: 125, ...extra } as Round);

describe('golf-laskenta', () => {
  it('course handicap (WHS-kaava)', () => {
    expect(courseHandicap(20.9, 125, 70, 72)).toBe(Math.round(20.9 * 125 / 113 - 2));
  });
  it('lyönnit reiälle SI:n mukaan', () => {
    expect(strokesOnHole(20, 1)).toBe(2);
    expect(strokesOnHole(20, 3)).toBe(1);
    expect(strokesOnHole(0, 1)).toBe(0);
  });
  it('scramble ei ole henkilökohtainen tulos', () => {
    expect(scoreDifferential(rd(70, 1, { scramble: true }))).toBeNull();
  });
  it('alle 3 kierrosta → ei arviota; 5 kierrosta → paras 1 differentiaali', () => {
    expect(estimateIndex([rd(90, 1), rd(92, 2)]).index).toBeNull();
    const rounds = [rd(95, 1), rd(90, 2), rd(93, 3), rd(97, 4), rd(91, 5), rd(70, 6, { scramble: true })];
    const est = estimateIndex(rounds);
    expect(est.available).toBe(5);
    expect(est.index).toBeCloseTo(Math.round((113 / 125) * (90 - 70) * 10) / 10, 1);
  });
  it('putting-perustaso kasvaa etäisyyden mukana', () => {
    expect(expectedPutts(1)).toBeLessThan(expectedPutts(3));
    expect(expectedPutts(10)).toBeGreaterThan(1.8);
  });
});
