import { useState } from 'preact/hooks';
import { useData } from '../app/hooks';
import { save } from '../data/store';
import type { CheckIn } from '../data/models';
import { Scale, Sheet, Stepper, toast } from '../ui/kit';
import { AreaPicker } from './shared';
import { today } from '../lib/date';
import { nowIso, uid } from '../lib/id';
import { computeReadiness, PAIN_GUIDANCE } from '../engine/readiness';
import { todayCheckin } from '../engine/insights';

export function CheckInSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const d = useData();
  const prev = todayCheckin(d);
  const [c, setC] = useState<CheckIn>(() => prev ?? {
    id: uid('ci'), date: today(), createdAt: nowIso(), sleepH: 7.5, sleepQ: 3, energy: 3, soreness: 2, pain: 0, painAreas: [], painSharp: false,
    motivation: 4, stress: 2, recovery: 3, availableMin: 240,
  });
  const up = (p: Partial<CheckIn>) => setC({ ...c, ...p });
  const r = computeReadiness(c);
  return (
    <Sheet open={open} onClose={onClose} title="Tilannearvio">
      <div class="stack l">
        <div class="grid-2">
          <Stepper label="Uni" unit="h" value={c.sleepH} step={0.5} min={0} max={14} decimals={1} onChange={v => up({ sleepH: v ?? 0 })} />
          <Stepper label="Aikaa tänään" unit="min" value={c.availableMin} step={15} min={0} max={720} onChange={v => up({ availableMin: v ?? 0 })} />
        </div>
        <Scale label="Unen laatu" value={c.sleepQ} onChange={v => up({ sleepQ: v })} low="Huono" high="Erinomainen" />
        <Scale label="Energiataso" value={c.energy} onChange={v => up({ energy: v })} low="Tyhjä" high="Täynnä" />
        <Scale label="Lihasarkuus" value={c.soreness} onChange={v => up({ soreness: v })} low="Ei lainkaan" high="Erittäin arka" />
        <Scale label="Koettu palautuminen" value={c.recovery} onChange={v => up({ recovery: v })} low="Väsynyt" high="Täysin palautunut" />
        <Scale label="Motivaatio" value={c.motivation} onChange={v => up({ motivation: v })} low="Matala" high="Korkea" />
        <Scale label="Stressi" value={c.stress} onChange={v => up({ stress: v })} low="Rauhallinen" high="Kova stressi" />
        <Scale label="Kipu" n={11} start={0} value={c.pain} onChange={v => up({ pain: v })} low="0 = ei kipua" high="10 = pahin" />
        {c.pain > 0 && (
          <div class="stack">
            <span class="eyebrow">Missä?</span>
            <AreaPicker value={c.painAreas} onChange={v => up({ painAreas: v })} />
            <button type="button" class="chip" aria-pressed={c.painSharp} onClick={() => up({ painSharp: !c.painSharp })}>Terävää / pistävää / säteilevää</button>
            <p class="small" style={{ color: 'var(--amber)' }}>{PAIN_GUIDANCE}</p>
          </div>
        )}
        <div class="panel row" style={{ gap: '14px' }}>
          <div class="big-num" style={{ fontSize: '44px' }}>{r.score}</div>
          <div class="stack s"><b>{r.title}</b><span class="small text-2">{r.advice}</span></div>
        </div>
        <button class="btn primary block" onClick={async () => {
          await save('checkins', { ...c, createdAt: nowIso() }, prev ? 'Tilannearvio päivitetty' : undefined);
          toast(prev ? 'Päivitetty' : 'Tallennettu – päivän ohjelma mukautettu');
          onClose();
        }}>Tallenna</button>
      </div>
    </Sheet>
  );
}
