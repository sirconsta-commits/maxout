import { describe, expect, it } from 'vitest';
import { balancedOrder, compare } from '../src/engine/lab';
import type { Shot } from '../src/data/models';

const shot = (h: string, i: number, cs: number): Shot => ({ id: `${h}${i}`, sessionId: 's', date: '2026-12-01', createdAt: '', club: 'Draiveri', hypothesisId: h, idx: i, clubSpeed: cs });

describe('Swing Lab', () => {
  it('lohkojärjestys on tasapainotettu (ABBA)', () => {
    const o = balancedOrder(['A', 'B'], 4);
    expect(o).toEqual(['A', 'B', 'B', 'A', 'A', 'B', 'B', 'A']);
    const pos = (id: string) => o.reduce((s, x, i) => s + (x === id ? i : 0), 0);
    expect(pos('A')).toBe(pos('B'));
  });
  it('alle 8 + 8 lyöntiä → ei johtopäätöstä', () => {
    const shots = [...Array.from({ length: 5 }, (_, i) => shot('A', i, 95)), ...Array.from({ length: 5 }, (_, i) => shot('B', i, 99))];
    const c = compare(shots, 'A', 'B', 'clubSpeed');
    expect(c.verdict).toBe('liian-vahan-dataa');
    expect(c.p).toBeNull();
  });
  it('riittävä otos ja selvä ero tunnistetaan', () => {
    const shots = [...Array.from({ length: 12 }, (_, i) => shot('A', i, 95 + (i % 3) * 0.5)), ...Array.from({ length: 12 }, (_, i) => shot('B', i, 99 + (i % 3) * 0.5))];
    const c = compare(shots, 'A', 'B', 'clubSpeed');
    expect(c.verdict).toBe('ero-todennakoinen');
    expect(c.p!).toBeLessThan(0.05);
  });
});
