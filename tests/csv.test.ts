import { describe, expect, it } from 'vitest';
import { parseShotCsv, toNum } from '../src/views/Progress';

describe('lyöntidatan CSV-tuonti', () => {
  it('tunnistaa sarakkeet ja erottimen', () => {
    const csv = 'Club;Club Speed (mph);Ball Speed (mph);Carry (m);Offline (m)\nDriver;96,4;138,2;201;-4,5\nDriver;97,1;140,0;205;3 R';
    const r = parseShotCsv(csv);
    expect(r.rows).toHaveLength(2);
    expect(r.map.clubSpeed).toBe(1);
    expect(r.map.carry).toBe(3);
  });
  it('desimaalipilkku ja L/R-merkintä', () => {
    expect(toNum('96,4')).toBeCloseTo(96.4);
    expect(toNum('3 L')).toBeCloseTo(-3);
    expect(toNum('3 R')).toBeCloseTo(3);
    expect(toNum('')).toBeUndefined();
  });
});
