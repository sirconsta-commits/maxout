/** Harjoitteen osat: annostelu, syväsisältö, videot (verkko + omat), linkit. */
import { useEffect, useState } from 'preact/hooks';
import type { Drill } from '../content/types';
import { CATEGORY_LABEL, EVIDENCE_LABEL } from '../content';
import { EQUIPMENT_LABEL, LOCATION_LABEL } from '../content/labels';
import { useData } from '../app/hooks';
import { save, remove } from '../data/store';
import { Markdown } from '../ui/md';
import { EvidenceTag, TextField, toast } from '../ui/kit';
import { IconLink, IconSearch, IconTrash, IconVideo, IconWarn } from '../ui/icons';
import { nowIso, uid } from '../lib/id';
import { fmtMin } from '../lib/date';

export function doseText(d: Drill, over?: { sets?: number; reps?: string; balls?: number; durationMin?: number }) {
  const x = { ...d.dose, ...Object.fromEntries(Object.entries(over ?? {}).filter(([, v]) => v !== undefined)) } as Drill['dose'];
  const parts: string[] = [];
  if (x.sets && x.reps) parts.push(`${x.sets} × ${x.reps}`);
  else if (x.reps) parts.push(x.reps);
  else if (x.sets) parts.push(`${x.sets} sarjaa`);
  if (x.workSec) parts.push(`${x.workSec} s työ`);
  if (x.balls) parts.push(`${x.balls} palloa`);
  if (x.perSide) parts.push('/ puoli');
  if (x.durationMin) parts.push(fmtMin(x.durationMin));
  return parts.join(' · ');
}

export const INTENSITY_LABEL = ['', 'Hyvin kevyt', 'Kevyt', 'Kohtalainen', 'Kova', 'Maksimaalinen'];

export function IntensityDots({ n }: { n: number }) {
  return (
    <span class="row" style={{ gap: '3px' }} title={`Intensiteetti ${n}/5 – ${INTENSITY_LABEL[n]}`} aria-label={`Intensiteetti ${n}/5`}>
      {[1, 2, 3, 4, 5].map(i => <i style={{ width: '6px', height: '14px', borderRadius: '2px', background: i <= n ? (n >= 4 ? 'var(--red)' : 'var(--text)') : 'var(--surface-3)', transform: 'skewX(-14deg)' }} />)}
    </span>
  );
}

export function DrillDeep({ d }: { d: Drill }) {
  return (
    <div class="stack l">
      <div class="row wrap" style={{ gap: '6px' }}>
        <span class="tag">{CATEGORY_LABEL[d.category]}</span>
        <EvidenceTag level={d.evidence} />
        {d.phase && <span class="tag">Vaihe {d.phase}</span>}
      </div>
      <div class="stack s"><span class="eyebrow">Tavoite</span><p style={{ fontWeight: 600 }}>{d.goal}</p></div>
      {d.safety && <div class="panel row top" style={{ borderColor: 'var(--amber)', gap: '10px' }}><IconWarn size={18} style={{ color: 'var(--amber)', flex: 'none' }} /><p class="small">{d.safety}</p></div>}
      <div class="grid-2">
        <div class="stack s"><span class="eyebrow">Annostelu</span><b>{doseText(d)}</b></div>
        <div class="stack s"><span class="eyebrow">Intensiteetti</span><div class="row"><IntensityDots n={d.intensity} /><span class="small text-2">{INTENSITY_LABEL[d.intensity]}</span></div>{d.intensityNote && <span class="tiny muted">{d.intensityNote}</span>}</div>
        {d.club && <div class="stack s"><span class="eyebrow">Maila</span><b>{d.club}</b></div>}
        <div class="stack s"><span class="eyebrow">Mittari</span><b>{d.metric.label}</b>{d.metric.target && <span class="small muted">Tavoite: {d.metric.target}</span>}</div>
      </div>
      <div class="stack s"><span class="eyebrow">Onnistuminen</span><p class="text-2">{d.successCriteria}</p></div>
      <div class="stack s"><span class="eyebrow">Yleisimmät virheet</span><ul class="text-2" style={{ margin: 0, paddingLeft: '18px' }}>{d.commonErrors.map(e => <li>{e}</li>)}</ul></div>
      <div class="grid-2">
        <div class="stack s"><span class="eyebrow">Seuraavaan vaiheeseen</span><p class="small text-2">{d.progression}</p></div>
        {d.regression && <div class="stack s"><span class="eyebrow">Helpotus</span><p class="small text-2">{d.regression}</p></div>}
      </div>
      {d.muscles?.length ? <div class="stack s"><span class="eyebrow">Kohdelihakset</span><p class="small text-2">{d.muscles.join(' · ')}</p></div> : null}
      <div class="stack s"><span class="eyebrow">Välineet & paikat</span><p class="small text-2">{d.equipment.map(e => EQUIPMENT_LABEL[e] ?? e).join(', ')} · {d.locations.map(l => LOCATION_LABEL[l] ?? l).join(', ')}</p></div>
      {d.deep && <div class="stack s"><span class="eyebrow">Syvemmin</span><Markdown text={d.deep} /></div>}
      {d.sources?.length ? (
        <div class="stack s">
          <span class="eyebrow">Lähteet · {EVIDENCE_LABEL[d.evidence]}</span>
          <ul class="tiny muted" style={{ margin: 0, paddingLeft: '18px' }}>{d.sources.map(s => <li>{s}</li>)}</ul>
        </div>
      ) : null}
    </div>
  );
}

export function youtubeId(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname === 'youtu.be') return u.pathname.slice(1).split('/')[0] || null;
    if (u.hostname.endsWith('youtube.com') || u.hostname.endsWith('youtube-nocookie.com')) {
      if (u.searchParams.get('v')) return u.searchParams.get('v');
      const m = u.pathname.match(/\/(embed|shorts|live)\/([\w-]{6,})/);
      if (m) return m[2];
    }
  } catch { /* */ }
  return null;
}

function YouTubeEmbed({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false);
  const online = navigator.onLine;
  if (!on) {
    return (
      <button class="stage" style={{ aspectRatio: '16/9', width: '100%', padding: 0, display: 'grid', placeItems: 'center', border: '1px solid var(--line)' }} onClick={() => setOn(true)} disabled={!online}>
        <div class="stack s" style={{ alignItems: 'center' }}>
          <IconVideo size={34} />
          <b class="small">{online ? 'Lataa video (YouTube)' : 'Video vaatii verkkoyhteyden'}</b>
          <span class="tiny muted">{title}</span>
        </div>
      </button>
    );
  }
  return (
    <iframe style={{ width: '100%', aspectRatio: '16/9', border: 0, borderRadius: '14px' }} title={title}
      src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&playsinline=1`}
      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" />
  );
}

export function DrillVideos({ d }: { d: Drill }) {
  const data = useData();
  const links = data.drillLinks.filter(l => l.drillId === d.id);
  const own = data.videos.filter(v => v.drillId === d.id);
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  return (
    <div class="stack l">
      <p class="small muted">Sovellus ei sisällä muiden tekemiä videotiedostoja (tekijänoikeudet). Ulkoiset videot upotetaan alkuperäisestä lähteestä ja vaativat verkkoyhteyden. Animaatiot ja omat videosi toimivat offline.</p>
      {d.videos?.map(v => {
        const id = youtubeId(v.url);
        return (
          <div class="stack s">
            <b>{v.title}</b>
            {v.note && <span class="tiny muted">{v.note}</span>}
            {id ? <YouTubeEmbed id={id} title={v.title} /> : <a class="btn outline" href={v.url} target="_blank" rel="noopener noreferrer">Avaa video</a>}
          </div>
        );
      })}
      {links.map(l => {
        const id = youtubeId(l.url);
        return (
          <div class="stack s">
            <div class="row between"><b>{l.title || 'Oma linkki'}</b><button class="icon-btn" aria-label="Poista linkki" onClick={() => remove('drillLinks', l.id, 'Linkki poistettu')}><IconTrash size={18} /></button></div>
            {id ? <YouTubeEmbed id={id} title={l.title} /> : <a class="btn outline" href={l.url} target="_blank" rel="noopener noreferrer"><IconLink size={18} /> {l.url}</a>}
          </div>
        );
      })}
      {own.length > 0 && (
        <div class="stack s">
          <span class="eyebrow">Omat videot</span>
          {own.map(v => <a class="list-item" href={`#/lab/video/${v.id}`}><IconVideo size={20} /><div class="grow"><b>{v.name}</b><div class="meta">{v.date}</div></div></a>)}
        </div>
      )}
      {d.searchQuery && (
        <a class="btn outline" href={`https://www.youtube.com/results?search_query=${encodeURIComponent(d.searchQuery)}`} target="_blank" rel="noopener noreferrer">
          <IconSearch size={18} /> Hae YouTubesta: “{d.searchQuery}”
        </a>
      )}
      <p class="tiny muted">Hakutulokset eivät ole Max Outin tarkistamia. Jos löydät hyvän videon, tallenna linkki tähän – se näkyy jatkossa harjoitteen yhteydessä.</p>
      <div class="panel stack">
        <span class="eyebrow">Lisää oma videolinkki</span>
        <TextField label="Osoite (https://…)" value={url} onChange={setUrl} placeholder="https://youtu.be/…" type="url" />
        <TextField label="Otsikko" value={title} onChange={setTitle} placeholder="Esim. Hogan – drilli edestä" />
        <button class="btn small primary" disabled={!/^https:\/\//.test(url)} onClick={async () => {
          await save('drillLinks', { id: uid('lnk'), drillId: d.id, url: url.trim(), title: title.trim() || 'Oma linkki', createdAt: nowIso() }, 'Linkki lisätty');
          setUrl(''); setTitle('');
        }}>Tallenna linkki</button>
        <a class="btn small ghost" href={`#/lab/videot?drill=${d.id}`}><IconVideo size={16} /> Kuvaa / lisää oma video tähän harjoitteeseen</a>
      </div>
    </div>
  );
}

export function useOnline() {
  const [on, setOn] = useState(navigator.onLine);
  useEffect(() => {
    const a = () => setOn(true), b = () => setOn(false);
    addEventListener('online', a); addEventListener('offline', b);
    return () => { removeEventListener('online', a); removeEventListener('offline', b); };
  }, []);
  return on;
}

export { toast };
