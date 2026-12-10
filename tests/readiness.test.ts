import { describe, expect, it } from 'vitest';
import { computeReadiness } from '../src/engine/readiness';
import type { CheckIn } from '../src/data/models';

const base: CheckIn = { id: 'x', date: '2026-12-10', createdAt: '', sleepH: 7.5, sleepQ: 3, energy: 3, soreness: 2, pain: 0, painAreas: [], painSharp: false, motivation: 4, stress: 2, recovery: 3, availableMin: 240 };

describe('valmiusarvio', () => {
  it('neutraalit vastaukset = normaali päivä', () => {
    expect(computeReadiness(base).level).toBe('normal');
  });
  it('huono uni + matala energia + arkuus → kevennys', () => {
    const r = computeReadiness({ ...base, sleepH: 5.5, sleepQ: 2, energy: 2, soreness: 4, recovery: 2 });
    expect(['reduce', 'technique', 'mobility']).toContain(r.level);
    expect(r.volumeFactor).toBeLessThan(1);
    expect(r.reasons.length).toBeGreaterThan(0);
  });
  it('terävä kipu pysäyttää kovan harjoittelun aina', () => {
    const r = computeReadiness({ ...base, painSharp: true, energy: 5, sleepQ: 5, recovery: 5 });
    expect(r.painStop).toBe(true);
    expect(r.maxIntensity).toBeLessThanOrEqual(2);
  });
  it('kipu ≥ 7 → lepo', () => {
    expect(computeReadiness({ ...base, pain: 7 }).level).toBe('rest');
  });
});
