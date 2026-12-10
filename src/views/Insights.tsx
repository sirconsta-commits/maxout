import type { Insight, InsightAction } from '../engine/insights';
import { getState, saveProfile, ensureWeek } from '../data/store';
import { EvidenceTag, toast } from '../ui/kit';
import { IconInfo, IconSpark, IconWarn, IconCheck, IconBolt, IconStop } from '../ui/icons';
import { today, addDays, mondayOf } from '../lib/date';
import { phaseFor } from '../engine/phase';
import { ALLOC_LABEL } from '../engine/defaults';

export const openCheckin = () => dispatchEvent(new CustomEvent('maxout:checkin'));

export async function runAction(a: InsightAction) {
  const s = getState();
  switch (a.type) {
    case 'checkin': openCheckin(); break;
    case 'backup': location.hash = '#/valmentaja/varmuuskopio'; break;
    case 'open': location.hash = a.route; break;
    case 'advance-track':
    case 'regress-track': {
      await saveProfile({ trackPhase: { ...s.profile.trackPhase, [a.trackId]: a.to } }, `Polku: vaihe ${a.to}`);
      await ensureWeek(today(), { regenerate: true });
      await ensureWeek(addDays(mondayOf(today()), 7), { regenerate: true });
      toast(`Vaihe ${a.to} – tulevat harjoitukset päivitetty`, { undo: false });
      break;
    }
    case 'shift-alloc': {
      const winter = phaseFor(s.profile, today()).season !== 'season';
      const key = winter ? 'winterAllocation' : 'seasonAllocation';
      const al = { ...s.profile[key] };
      const h = Math.min(a.hours, al[a.from]);
      al[a.from] -= h; al[a.to] += h;
      await saveProfile({ [key]: al }, `Jakauma: ${ALLOC_LABEL[a.from]} → ${ALLOC_LABEL[a.to]}`);
      await ensureWeek(addDays(mondayOf(today()), 7), { regenerate: true });
      toast('Jakauma päivitetty – vaikuttaa ensi viikosta alkaen');
      break;
    }
  }
}

const TONE: Record<Insight['tone'], { c: string; Icon: typeof IconInfo }> = {
  info: { c: 'var(--ice)', Icon: IconInfo },
  warn: { c: 'var(--amber)', Icon: IconWarn },
  good: { c: 'var(--green)', Icon: IconCheck },
  challenge: { c: 'var(--red)', Icon: IconBolt },
  stop: { c: 'var(--red)', Icon: IconStop },
};

export function InsightCard({ i, compact }: { i: Insight; compact?: boolean }) {
  const t = TONE[i.tone];
  return (
    <div class="panel" style={{ borderLeft: `3px solid ${t.c}`, padding: compact ? '14px' : '18px' }}>
      <div class="row top" style={{ gap: '12px' }}>
        <span style={{ color: t.c, flex: 'none', marginTop: '1px' }}><t.Icon size={20} /></span>
        <div class="stack s grow">
          <div class="row between top" style={{ gap: '8px' }}>
            <b style={{ lineHeight: 1.3 }}>{i.title}</b>
            <EvidenceTag level={i.evidence} />
          </div>
          <p class="small text-2">{i.body}</p>
          {i.action && <div><button class="btn small outline mt-s" onClick={() => runAction(i.action!.do)}>{i.action.label}</button></div>}
        </div>
      </div>
    </div>
  );
}

export { IconSpark };
