import { useEffect, useState } from 'preact/hooks';
import { useData, useRoute } from './hooks';
import { IconCoach, IconLab, IconProgress, IconToday, IconTrain } from '../ui/icons';
import { LogoMark } from '../ui/brand';
import { ToastHost } from '../ui/kit';
import { Today } from '../views/Today';
import { Training } from '../views/Training';
import { SessionPlayer } from '../views/Session';
import { Lab } from '../views/Lab';
import { Progress } from '../views/Progress';
import { Coach } from '../views/Coach';
import { Onboarding } from '../views/Onboarding';
import { applyUpdate, onUpdate, hasUpdate } from './pwa';
import { ensureUpcoming } from '../data/store';
import { CheckInSheet } from '../views/CheckIn';

const NAV = [
  { href: '#/', key: '', label: 'Tänään', Icon: IconToday },
  { href: '#/harjoittelu', key: 'harjoittelu', label: 'Harjoittelu', Icon: IconTrain },
  { href: '#/lab', key: 'lab', label: 'Swing Lab', Icon: IconLab },
  { href: '#/kehitys', key: 'kehitys', label: 'Kehitys', Icon: IconProgress },
  { href: '#/valmentaja', key: 'valmentaja', label: 'Valmentaja', Icon: IconCoach },
];

export function App() {
  const d = useData();
  const route = useRoute();
  const [update, setUpdate] = useState(hasUpdate());
  const [ciOpen, setCiOpen] = useState(false);
  useEffect(() => {
    const f = () => setCiOpen(true);
    addEventListener('maxout:checkin', f);
    return () => removeEventListener('maxout:checkin', f);
  }, []);
  useEffect(() => onUpdate(() => setUpdate(true)), []);

  // Teema
  useEffect(() => {
    let t = d.settings.theme;
    const apply = () => {
      const eff = t === 'system' ? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark') : t;
      document.documentElement.dataset.theme = eff;
      document.querySelector('meta[name="theme-color"]:not([media])')?.setAttribute('content', eff === 'light' ? '#f3f2ee' : '#08090b');
    };
    apply();
    localStorage.setItem('maxout.theme', JSON.stringify(t));
    if (t !== 'system') return;
    const mq = matchMedia('(prefers-color-scheme: light)');
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [d.settings.theme]);

  // Ohjelma: varmista tämä ja seuraava viikko
  useEffect(() => {
    if (d.ready && d.profile.onboarded) void ensureUpcoming();
  }, [d.ready, d.profile.onboarded, d.profile.updatedAt]);

  // Vieritä ylös reitin vaihtuessa
  useEffect(() => { scrollTo({ top: 0 }); }, [route.join('/')]);

  if (!d.ready) return <Splash />;
  if (d.error) return <div class="app-main"><div class="panel stack"><h2>Tietokantavirhe</h2><p class="text-2">{d.error}</p><p class="small muted">Tietosi eivät ole kadonneet. Sulje muut Max Out -välilehdet ja käynnistä sovellus uudelleen.</p></div></div>;
  if (!d.profile.onboarded) return <><Onboarding /><ToastHost /></>;

  const [section] = route;
  if (section === 'sessio') return <><SessionPlayer route={route.slice(1)} /><ToastHost /></>;

  let view;
  switch (section) {
    case 'harjoittelu': view = <Training route={route.slice(1)} />; break;
    case 'lab': view = <Lab route={route.slice(1)} />; break;
    case 'kehitys': view = <Progress route={route.slice(1)} />; break;
    case 'valmentaja': view = <Coach route={route.slice(1)} />; break;
    default: view = <Today />;
  }

  return (
    <div class="app">
      <nav class="bottom-nav" aria-label="Päävalikko">
        <a class="rail-logo" href="#/" aria-label="Max Out"><LogoMark size={40} /></a>
        {NAV.map(n => (
          <a class="nav-item" href={n.href} aria-current={(section ?? '') === n.key ? 'page' : undefined}>
            <n.Icon />
            <span>{n.label}</span>
          </a>
        ))}
      </nav>
      <main class="app-main" key={section}>
        {update && (
          <div class="panel row between fade-in" style={{ marginTop: '8px', borderColor: 'var(--ice)' }}>
            <div><b>Päivitys saatavilla.</b> <span class="small muted">Tietosi säilyvät.</span></div>
            <button class="btn small primary" onClick={applyUpdate}>Päivitä nyt</button>
          </div>
        )}
        {view}
      </main>
      {ciOpen && <CheckInSheet open onClose={() => setCiOpen(false)} />}
      <ToastHost />
    </div>
  );
}

function Splash() {
  return (
    <div style={{ minHeight: '100dvh', display: 'grid', placeItems: 'center' }}>
      <div class="stack" style={{ alignItems: 'center' }}><LogoMark size={64} /><span class="eyebrow">Max Out</span></div>
    </div>
  );
}
