import { describe, expect, it } from 'vitest';
import { generateWeek } from '../src/engine/planner';
import { phaseFor } from '../src/engine/phase';
import { defaultProfile } from '../src/engine/defaults';
import { drill } from '../src/content';
import { addDays } from '../src/lib/date';

const p = { ...defaultProfile(), winterStart: '2026-12-07', seasonMode: 'winter' as const, onboarded: true };
const weeks = Array.from({ length: 16 }, (_, i) => addDays(p.winterStart, i * 7));
const total = (d: string) => generateWeek({ profile: p }, d).reduce((s, x) => s + x.durationMin, 0);

describe('viikko-ohjelma (16 vk talvijakso)', () => {
  it('lepopäivä pysyy vapaana joka viikko', () => {
    for (const w of weeks) {
      const rest = addDays(w, p.restDays[0]);
      expect(generateWeek({ profile: p }, w).filter(s => s.date === rest)).toHaveLength(0);
    }
  });
  it('viikkomäärä ei ylitä aikabudjettia', () => {
    for (const w of weeks) expect(total(w)).toBeLessThanOrEqual(p.weeklyHoursBudget * 60 * 1.05);
  });
  it('kevennysviikko on kevyempi kuin sitä edeltävä nousuviikko', () => {
    weeks.forEach((w, i) => {
      if (phaseFor(p, w).type === 'deload') expect(total(w)).toBeLessThan(total(weeks[i - 1]));
    });
  });
  it('jaksossa on testi- ja kevennysviikkoja', () => {
    const types = weeks.map(w => phaseFor(p, w).type);
    expect(types.filter(t => t === 'test').length).toBeGreaterThanOrEqual(3);
    expect(types.filter(t => t === 'deload').length).toBeGreaterThanOrEqual(2);
  });
  it('kaikki ohjelman harjoitteet ovat olemassa', () => {
    for (const w of weeks) for (const s of generateWeek({ profile: p }, w)) for (const b of s.blocks) expect(drill(b.drillId), b.drillId).toBeTruthy();
  });
  it('sama syöte → sama ohjelma (deterministinen)', () => {
    const a = generateWeek({ profile: p }, weeks[5]).map(s => s.blocks.map(b => b.drillId).join());
    const b = generateWeek({ profile: p }, weeks[5]).map(s => s.blocks.map(b => b.drillId).join());
    expect(a).toEqual(b);
  });
  it('pienempi aikabudjetti → vähemmän minuutteja', () => {
    const small = { ...p, weeklyHoursBudget: 10 };
    const t = generateWeek({ profile: small }, weeks[5]).reduce((s, x) => s + x.durationMin, 0);
    expect(t).toBeLessThan(total(weeks[5]));
    expect(t).toBeLessThanOrEqual(10 * 60 * 1.05);
  });
});
