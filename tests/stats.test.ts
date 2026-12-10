import { describe, expect, it } from 'vitest';
import { mean, median, sd, summarize, welch, spreadTest, quantile } from '../src/lib/stats';

describe('tilastot', () => {
  it('keskiarvo, mediaani, keskihajonta', () => {
    const xs = [2, 4, 4, 4, 5, 5, 7, 9];
    expect(mean(xs)).toBe(5);
    expect(median(xs)).toBe(4.5);
    expect(sd(xs)).toBeCloseTo(2.138, 3); // otoskeskihajonta (n−1)
    expect(quantile([1, 2, 3, 4, 5], 0.5)).toBe(3);
  });
  it('summarize ohittaa puuttuvat arvot', () => {
    const s = summarize([1, undefined, 3, null, 5]);
    expect(s.n).toBe(3);
    expect(s.mean).toBe(3);
  });
  it('Welch: selvä ero → pieni p, ei eroa → suuri p', () => {
    const a = [96, 97, 95, 96, 98, 97, 96, 95, 97, 96];
    const b = a.map(x => x + 3);
    expect(welch(a, b)!.p).toBeLessThan(0.001);
    expect(welch(a, [...a].reverse())!.p).toBeGreaterThan(0.9);
  });
  it('hajontatesti havaitsee suuremman vaihtelun', () => {
    const tight = [0, 1, -1, 2, -2, 1, 0, -1, 1, 0, -1, 2];
    const wide = tight.map(x => x * 6);
    expect(spreadTest(tight, wide)!.p).toBeLessThan(0.05);
  });
});
