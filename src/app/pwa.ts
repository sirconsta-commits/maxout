/** Service workerin rekisteröinti, päivitysten havaitseminen ja asennuskehote. */

type Listener = () => void;
let waiting: ServiceWorker | null = null;
const updateSubs = new Set<Listener>();
let installEvent: (Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }) | null = null;
const installSubs = new Set<Listener>();

export function registerSW() {
  addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    installEvent = e as typeof installEvent;
    installSubs.forEach(f => f());
  });
  if (!('serviceWorker' in navigator) || import.meta.env.DEV) return;
  addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('./sw.js');
      const track = (w: ServiceWorker | null) => {
        if (!w) return;
        w.addEventListener('statechange', () => {
          if (w.state === 'installed' && navigator.serviceWorker.controller) { waiting = w; updateSubs.forEach(f => f()); }
        });
      };
      if (reg.waiting && navigator.serviceWorker.controller) { waiting = reg.waiting; updateSubs.forEach(f => f()); }
      reg.addEventListener('updatefound', () => track(reg.installing));
      // Tarkista päivitykset käynnistyessä ja tunnin välein
      setInterval(() => void reg.update().catch(() => {}), 60 * 60 * 1000);
      let reloading = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloading) { reloading = true; location.reload(); } });
    } catch (e) {
      console.warn('Service worker -rekisteröinti epäonnistui', e);
    }
  });
}

export const hasUpdate = () => !!waiting;
export function onUpdate(f: Listener) { updateSubs.add(f); return () => { updateSubs.delete(f); }; }
export function applyUpdate() { waiting?.postMessage('SKIP_WAITING'); }
export async function checkForUpdate(): Promise<'update' | 'latest' | 'unavailable'> {
  if (!('serviceWorker' in navigator)) return 'unavailable';
  const reg = await navigator.serviceWorker.getRegistration();
  if (!reg) return 'unavailable';
  await reg.update();
  return reg.waiting || reg.installing ? 'update' : 'latest';
}

export const canInstall = () => !!installEvent;
export function onInstallable(f: Listener) { installSubs.add(f); return () => { installSubs.delete(f); }; }
export async function promptInstall() {
  if (!installEvent) return false;
  await installEvent.prompt();
  const r = await installEvent.userChoice;
  installEvent = null;
  return r.outcome === 'accepted';
}
export const isStandalone = () => matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
