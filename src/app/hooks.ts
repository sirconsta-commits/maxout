import { useEffect, useMemo, useState, useSyncExternalStore } from 'preact/compat';
import { getState, subscribe, type AppData } from '../data/store';

export function useData(): AppData {
  return useSyncExternalStore(subscribe, getState);
}

/** Hash-reititys: #/osio/ali/param */
export function useRoute(): string[] {
  const [hash, setHash] = useState(() => location.hash || '#/');
  useEffect(() => {
    const f = () => setHash(location.hash || '#/');
    addEventListener('hashchange', f);
    return () => removeEventListener('hashchange', f);
  }, []);
  return useMemo(() => hash.replace(/^#\/?/, '').split('?')[0].split('/').filter(Boolean).map(decodeURIComponent), [hash]);
}

export function go(path: string, replace = false) {
  const h = path.startsWith('#') ? path : `#${path.startsWith('/') ? '' : '/'}${path}`;
  if (replace) history.replaceState(null, '', h);
  else location.hash = h;
  if (replace) dispatchEvent(new HashChangeEvent('hashchange'));
}

export function back(fallback = '#/') {
  if (history.length > 1) history.back();
  else go(fallback);
}

export function useMedia(q: string) {
  const [m, setM] = useState(() => matchMedia(q).matches);
  useEffect(() => {
    const mq = matchMedia(q);
    const f = () => setM(mq.matches);
    mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, [q]);
  return m;
}

/** Pidä näyttö päällä (harjoitustila) */
export function useWakeLock(active: boolean) {
  useEffect(() => {
    if (!active || !('wakeLock' in navigator)) return;
    let lock: WakeLockSentinel | null = null;
    let cancelled = false;
    const req = async () => {
      try { lock = await navigator.wakeLock.request('screen'); } catch { /* ei tuettu */ }
      if (cancelled) void lock?.release();
    };
    void req();
    const vis = () => { if (document.visibilityState === 'visible') void req(); };
    document.addEventListener('visibilitychange', vis);
    return () => { cancelled = true; document.removeEventListener('visibilitychange', vis); void lock?.release(); };
  }, [active]);
}
