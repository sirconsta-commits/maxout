/**
 * Aikaleimapohjainen ajastin: ei ajaudu (drift) eikä pysähdy, vaikka sovellus olisi taustalla.
 */
import { useEffect, useRef, useState } from 'preact/hooks';

export interface TimerState { running: boolean; startedAt: number | null; accumulated: number; target: number | null }

export function useTimer(opts: { target?: number | null; onDone?: () => void } = {}) {
  const [st, setSt] = useState<TimerState>({ running: false, startedAt: null, accumulated: 0, target: opts.target ?? null });
  const [, force] = useState(0);
  const doneRef = useRef(false);
  const onDone = useRef(opts.onDone);
  onDone.current = opts.onDone;

  const elapsed = st.accumulated + (st.running && st.startedAt ? Date.now() - st.startedAt : 0);
  const remaining = st.target !== null ? Math.max(0, st.target - elapsed) : null;

  useEffect(() => {
    if (!st.running) return;
    const id = setInterval(() => {
      force(x => x + 1);
      const el = st.accumulated + (st.startedAt ? Date.now() - st.startedAt : 0);
      if (st.target !== null && el >= st.target && !doneRef.current) {
        doneRef.current = true;
        setSt(s => ({ ...s, running: false, accumulated: s.target ?? el, startedAt: null }));
        onDone.current?.();
      }
    }, 200);
    return () => clearInterval(id);
  }, [st.running, st.startedAt, st.target]);

  return {
    elapsed, remaining, running: st.running, target: st.target,
    start: () => { doneRef.current = false; setSt(s => ({ ...s, running: true, startedAt: Date.now() })); },
    pause: () => setSt(s => ({ ...s, running: false, accumulated: s.accumulated + (s.startedAt ? Date.now() - s.startedAt : 0), startedAt: null })),
    reset: (target?: number | null) => { doneRef.current = false; setSt({ running: false, startedAt: null, accumulated: 0, target: target === undefined ? st.target : target }); },
    restart: (target: number | null) => { doneRef.current = false; setSt({ running: true, startedAt: Date.now(), accumulated: 0, target }); },
  };
}

let ctx: AudioContext | null = null;
export function beep(times = 1, enabled = true) {
  if (!enabled) return;
  try {
    ctx ??= new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    for (let i = 0; i < times; i++) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = i === times - 1 ? 1180 : 880;
      const t0 = ctx.currentTime + i * 0.22;
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.35, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.18);
      o.connect(g); g.connect(ctx.destination); o.start(t0); o.stop(t0 + 0.2);
    }
  } catch { /* ei ääntä */ }
}
export function buzz(pattern: number | number[], enabled = true) {
  if (enabled && 'vibrate' in navigator) try { navigator.vibrate(pattern); } catch { /* */ }
}
