/** Näkymien yhteiset osat: profiilin osaeditorit (käytetään onboardingissa ja asetuksissa). */
import type { Allocation, AllocKey, BodyArea, Profile } from '../data/models';
import type { Equipment, Location } from '../content/types';
import { EQUIPMENT_LABEL, LOCATION_LABEL, BODY_AREA_LABEL } from '../content/labels';
import { ALLOC_LABEL, allocTotal } from '../engine/defaults';
import { Stepper } from '../ui/kit';
import { WEEKDAYS_LONG } from '../lib/date';

export function AllocEditor({ value, onChange, budget, keys }: { value: Allocation; onChange: (a: Allocation) => void; budget: number; keys: AllocKey[] }) {
  const total = allocTotal(value);
  return (
    <div class="stack">
      {keys.map(k => (
        <div class="row between" style={{ gap: '14px' }}>
          <span class="grow" style={{ fontWeight: 600 }}>{ALLOC_LABEL[k]}</span>
          <div style={{ width: '170px' }}>
            <Stepper value={value[k]} step={0.5} min={0} max={30} decimals={1} onChange={v => onChange({ ...value, [k]: v ?? 0 })} />
          </div>
        </div>
      ))}
      <div class="row between" style={{ paddingTop: '8px', borderTop: '1px solid var(--line)' }}>
        <span class="eyebrow">Yhteensä</span>
        <span class="mid-num" style={{ color: total > budget ? 'var(--amber)' : 'var(--text)' }}>{total.toLocaleString('fi-FI')}<span class="unit">/ {budget} h</span></span>
      </div>
      {total > budget && <p class="small" style={{ color: 'var(--amber)' }}>Jakauma ylittää viikkobudjetin. Ohjelma noudattaa jakaumaa – tarkista, onko tämä tarkoituksellista.</p>}
    </div>
  );
}

export function RestDayPicker({ value, onChange }: { value: number[]; onChange: (v: number[]) => void }) {
  return (
    <div class="grid-auto" style={{ gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px' }}>
      {WEEKDAYS_LONG.map((d, i) => (
        <button type="button" class="chip" style={{ justifyContent: 'center', padding: 0 }} aria-pressed={value.includes(i)}
          onClick={() => onChange(value.includes(i) ? value.filter(x => x !== i) : [...value, i].sort())}>{d.slice(0, 2)}</button>
      ))}
    </div>
  );
}

const EQUIP_GROUPS: { title: string; items: Equipment[] }[] = [
  { title: 'Golf', items: ['club', 'balls', 'mat', 'net', 'launch-monitor', 'simulator', 'alignment-sticks', 'impact-tape', 'speed-sticks', 'putter', 'putting-mat', 'gate', 'tees', 'coins'] },
  { title: 'Fysiikka', items: ['band', 'mini-band', 'cable', 'dumbbells', 'kettlebell', 'barbell', 'trap-bar', 'medball', 'bench', 'box', 'pullup-bar', 'grip-trainer', 'plate', 'foam-roller', 'stick', 'wall'] },
];

export function EquipmentPicker({ value, onChange }: { value: Equipment[]; onChange: (v: Equipment[]) => void }) {
  const toggle = (e: Equipment) => onChange(value.includes(e) ? value.filter(x => x !== e) : [...value, e]);
  return (
    <div class="stack">
      {EQUIP_GROUPS.map(g => (
        <div class="stack s">
          <span class="eyebrow">{g.title}</span>
          <div class="row wrap" style={{ gap: '8px' }}>{g.items.map(e => <button type="button" class="chip" aria-pressed={value.includes(e)} onClick={() => toggle(e)}>{EQUIPMENT_LABEL[e]}</button>)}</div>
        </div>
      ))}
    </div>
  );
}

export function LocationPicker({ value, onChange }: { value: Location[]; onChange: (v: Location[]) => void }) {
  const all = Object.keys(LOCATION_LABEL) as Location[];
  return (
    <div class="row wrap" style={{ gap: '8px' }}>
      {all.map(l => <button type="button" class="chip" aria-pressed={value.includes(l)} onClick={() => onChange(value.includes(l) ? value.filter(x => x !== l) : [...value, l])}>{LOCATION_LABEL[l]}</button>)}
    </div>
  );
}

export function AreaPicker({ value, onChange }: { value: BodyArea[]; onChange: (v: BodyArea[]) => void }) {
  const all = Object.keys(BODY_AREA_LABEL) as BodyArea[];
  return (
    <div class="row wrap" style={{ gap: '8px' }}>
      {all.map(a => <button type="button" class="chip" aria-pressed={value.includes(a)} onClick={() => onChange(value.includes(a) ? value.filter(x => x !== a) : [...value, a])}>{BODY_AREA_LABEL[a]}</button>)}
    </div>
  );
}

export type { Profile };
