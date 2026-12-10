/** Max Out -komponenttikirjasto: perusrakennuspalikat. */
import type { ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { createPortal } from 'preact/compat';
import { IconBack, IconClose } from './icons';
import { onUndo, undo } from '../data/store';
import type { EvidenceLevel } from '../content/types';
import type { Evidence } from '../engine/insights';
import { back } from '../app/hooks';

export function Sheet({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title?: ComponentChildren; children: ComponentChildren; wide?: boolean }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [open]);
  if (!open) return null;
  return createPortal(
    <>
      <div class="sheet-backdrop" onClick={onClose} />
      <div class="sheet" role="dialog" aria-modal="true" style={wide ? { width: 'min(900px, 94vw)' } : undefined}>
        <div class="grabber hide-wide" />
        <div class="sheet-head">
          <h2 style={{ fontSize: '22px' }}>{title}</h2>
          <button class="icon-btn filled" onClick={onClose} aria-label="Sulje"><IconClose /></button>
        </div>
        {children}
      </div>
    </>,
    document.body,
  );
}

// ---------- Toast + undo ----------
type ToastMsg = { id: number; text: string; undo?: boolean };
let pushToast: (t: Omit<ToastMsg, 'id'>) => void = () => {};
export function toast(text: string, opts: { undo?: boolean } = {}) { pushToast({ text, ...opts }); }

export function ToastHost() {
  const [t, setT] = useState<ToastMsg | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    pushToast = msg => {
      const m = { ...msg, id: Date.now() };
      setT(m);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setT(null), msg.undo ? 6000 : 3200) as unknown as number;
    };
    return onUndo(e => { if (e) pushToast({ text: e.label, undo: true }); });
  }, []);
  if (!t) return null;
  return (
    <div class="toast-wrap" role="status" aria-live="polite">
      <div class="toast" key={t.id}>
        <span>{t.text}</span>
        {t.undo && <button class="btn small" onClick={async () => { setT(null); await undo(); }}>Kumoa</button>}
      </div>
    </div>
  );
}

// ---------- Lomakekomponentit ----------
export function Stepper({ value, onChange, step = 1, min = -Infinity, max = Infinity, decimals = 0, label, unit, placeholder }: {
  value: number | undefined; onChange: (v: number | undefined) => void; step?: number; min?: number; max?: number; decimals?: number; label?: string; unit?: string; placeholder?: string;
}) {
  const show = (v: number | undefined) => (v === undefined ? '' : String(v).replace('.', ','));
  const parse = (s: string) => { if (s.trim() === '') return undefined; const n = Number(s.replace(',', '.').replace(/\s/g, '')); return isFinite(n) ? n : NaN; };
  const [txt, setTxt] = useState(show(value));
  // Ulkoinen muutos (±-painike, tyhjennys) päivittää tekstin – kirjoittamista kesken ei keskeytetä.
  useEffect(() => { const cur = parse(txt); if (cur !== value && !(cur !== undefined && value !== undefined && Number(cur.toFixed(decimals)) === value)) setTxt(show(value)); }, [value]);
  // Kirjoitettu kelvollinen arvo välitetään heti (esim. tallennuspainike aktivoituu ilman kentästä poistumista).
  const live = (s: string) => {
    setTxt(s);
    const n = parse(s);
    if (n === undefined) onChange(undefined);
    else if (!Number.isNaN(n) && n >= min && n <= max) onChange(Number(n.toFixed(decimals)));
  };
  const commit = (s: string) => {
    if (s.trim() === '') return onChange(undefined);
    const n = Number(s.replace(',', '.'));
    if (!isFinite(n)) { setTxt(value === undefined ? '' : String(value)); return; }
    onChange(Math.min(max, Math.max(min, Number(n.toFixed(decimals)))));
  };
  const bump = (d: number) => {
    const base = value ?? (isFinite(min) ? min : 0);
    onChange(Math.min(max, Math.max(min, Number((base + d).toFixed(decimals)))));
  };
  return (
    <div class="field">
      {label && <span class="label">{label}{unit && <span class="muted"> ({unit})</span>}</span>}
      <div class="stepper">
        <button type="button" onClick={() => bump(-step)} aria-label="Vähennä">−</button>
        <input inputMode="decimal" value={txt} placeholder={placeholder ?? '–'} aria-label={label}
          onInput={e => live((e.target as HTMLInputElement).value)} onBlur={e => commit((e.target as HTMLInputElement).value)}
          onKeyDown={e => { if (e.key === 'Enter') commit((e.target as HTMLInputElement).value); }} />
        <button type="button" onClick={() => bump(step)} aria-label="Lisää">+</button>
      </div>
    </div>
  );
}

export function NumField({ label, value, onChange, unit, placeholder, decimals = 1, hint }: {
  label: string; value: number | undefined; onChange: (v: number | undefined) => void; unit?: string; placeholder?: string; decimals?: number; hint?: string;
}) {
  const [txt, setTxt] = useState(value === undefined ? '' : String(value).replace('.', ','));
  const [err, setErr] = useState('');
  useEffect(() => { setTxt(value === undefined ? '' : String(value).replace('.', ',')); }, [value]);
  return (
    <div class="field">
      <label>{label}{unit && <span class="muted"> ({unit})</span>}</label>
      <input class="input" inputMode="decimal" value={txt} placeholder={placeholder} aria-invalid={!!err}
        onInput={e => {
          const s = (e.target as HTMLInputElement).value; setTxt(s);
          if (s.trim() === '') { setErr(''); onChange(undefined); return; }
          const n = Number(s.replace(',', '.').replace(/\s/g, ''));
          if (!isFinite(n)) { setErr('Anna luku'); return; }
          setErr(''); onChange(Number(n.toFixed(decimals)));
        }} />
      {err ? <span class="err">{err}</span> : hint ? <span class="hint">{hint}</span> : null}
    </div>
  );
}

export function TextField({ label, value, onChange, placeholder, multiline, type = 'text' }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; multiline?: boolean; type?: string }) {
  return (
    <div class="field">
      <label>{label}</label>
      {multiline
        ? <textarea class="textarea" value={value} placeholder={placeholder} onInput={e => onChange((e.target as HTMLTextAreaElement).value)} />
        : <input class="input" type={type as 'text'} value={value} placeholder={placeholder} onInput={e => onChange((e.target as HTMLInputElement).value)} />}
    </div>
  );
}

export function Scale({ value, onChange, label, low, high, n = 5, start = 1 }: { value?: number; onChange: (v: number) => void; label?: string; low?: string; high?: string; n?: number; start?: number }) {
  return (
    <div class="field">
      {label && <span class="label">{label}</span>}
      <div class={`scale ${n === 11 ? 'n11' : ''}`} role="radiogroup" aria-label={label}>
        {Array.from({ length: n }, (_, i) => i + start).map(v => (
          <button type="button" role="radio" aria-checked={value === v} aria-pressed={value === v} onClick={() => onChange(v)}>{v}</button>
        ))}
      </div>
      {(low || high) && <div class="scale-labels"><span>{low}</span><span>{high}</span></div>}
    </div>
  );
}

export function Toggle({ checked, onChange, label, desc }: { checked: boolean; onChange: (v: boolean) => void; label: string; desc?: string }) {
  return (
    <button type="button" class="list-item" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} style={{ cursor: 'pointer' }}>
      <div class="grow"><div style={{ fontWeight: 600 }}>{label}</div>{desc && <div class="meta">{desc}</div>}</div>
      <span class="toggle" aria-checked={checked} />
    </button>
  );
}

export function Seg<T extends string>({ value, options, onChange, full }: { value: T; options: { v: T; l: ComponentChildren }[]; onChange: (v: T) => void; full?: boolean }) {
  return (
    <div class={`seg ${full ? 'full' : ''}`} role="tablist">
      {options.map(o => <button type="button" role="tab" aria-pressed={o.v === value} aria-selected={o.v === value} onClick={() => onChange(o.v)}>{o.l}</button>)}
    </div>
  );
}

export function Chips<T extends string>({ value, options, onChange, multi }: { value: T | T[]; options: { v: T; l: string }[]; onChange: (v: T) => void; multi?: boolean }) {
  const sel = (v: T) => (multi ? (value as T[]).includes(v) : value === v);
  return (
    <div class="chips">
      {options.map(o => <button type="button" class="chip" aria-pressed={sel(o.v)} onClick={() => onChange(o.v)}>{o.l}</button>)}
    </div>
  );
}

// ---------- Näyttötason merkintä ----------
const EV_CLASS: Record<EvidenceLevel | Evidence, string> = {
  tutkimus: 'green', asiantuntija: 'ice', valmennusmielikuva: 'amber', hypoteesi: 'violet',
  todettu: 'green', arvio: 'ice', tavoite: 'red',
};
const EV_TEXT: Record<EvidenceLevel | Evidence, string> = {
  tutkimus: 'Tutkimus', asiantuntija: 'Asiantuntija', valmennusmielikuva: 'Mielikuva', hypoteesi: 'Hypoteesi',
  todettu: 'Todettu', arvio: 'Arvio', tavoite: 'Tavoite',
};
export function EvidenceTag({ level }: { level: EvidenceLevel | Evidence }) {
  return <span class={`tag ${EV_CLASS[level]}`} title={`Näytön taso: ${EV_TEXT[level]}`}>{EV_TEXT[level]}</span>;
}
export const DemoTag = () => <span class="tag demo" title="Esimerkkidata – ei omaa dataasi">Esimerkki</span>;

// ---------- Sivun otsikko ----------
export function PageHead({ eyebrow, title, right, backTo, sub }: { eyebrow?: ComponentChildren; title: ComponentChildren; right?: ComponentChildren; backTo?: string; sub?: ComponentChildren }) {
  return (
    <header class="stack s" style={{ margin: '8px 0 18px' }}>
      <div class="row between" style={{ minHeight: '42px' }}>
        <div class="row" style={{ gap: '4px' }}>
          {backTo !== undefined && <button class="icon-btn" style={{ marginLeft: '-10px' }} onClick={() => back(backTo)} aria-label="Takaisin"><IconBack /></button>}
          {eyebrow && <span class="eyebrow">{eyebrow}</span>}
        </div>
        <div class="row" style={{ gap: '6px' }}>{right}</div>
      </div>
      <h1>{title}</h1>
      {sub && <p class="text-2" style={{ maxWidth: '62ch' }}>{sub}</p>}
    </header>
  );
}

export function Empty({ icon, title, children, action }: { icon?: ComponentChildren; title: string; children?: ComponentChildren; action?: ComponentChildren }) {
  return (
    <div class="empty">
      {icon}
      <div style={{ fontWeight: 650, color: 'var(--text)' }}>{title}</div>
      {children && <div class="small" style={{ maxWidth: '44ch' }}>{children}</div>}
      {action}
    </div>
  );
}

export function Stat({ label, value, unit, sub, color }: { label: string; value: ComponentChildren; unit?: string; sub?: ComponentChildren; color?: string }) {
  return (
    <div class="stack s" style={{ gap: '2px', minWidth: 0 }}>
      <span class="eyebrow" style={{ fontSize: '11px' }}>{label}</span>
      <span class="mid-num" style={color ? { color } : undefined}>{value}{unit && <span class="unit">{unit}</span>}</span>
      {sub && <span class="tiny muted">{sub}</span>}
    </div>
  );
}

export function Confirm({ open, title, body, confirmLabel = 'Vahvista', danger, onConfirm, onClose }: { open: boolean; title: string; body: ComponentChildren; confirmLabel?: string; danger?: boolean; onConfirm: () => void; onClose: () => void }) {
  return (
    <Sheet open={open} onClose={onClose} title={title}>
      <div class="stack l">
        <div class="text-2">{body}</div>
        <div class="row" style={{ justifyContent: 'flex-end' }}>
          <button class="btn ghost" onClick={onClose}>Peruuta</button>
          <button class={`btn ${danger ? 'danger' : 'primary'}`} onClick={() => { onConfirm(); onClose(); }}>{confirmLabel}</button>
        </div>
      </div>
    </Sheet>
  );
}

export function Field({ label, children, hint }: { label: string; children: ComponentChildren; hint?: string }) {
  return <div class="field"><span class="label">{label}</span>{children}{hint && <span class="hint">{hint}</span>}</div>;
}

export function Select<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: { v: T; l: string }[]; label?: string }) {
  const el = <select class="select" value={value} onChange={e => onChange((e.target as HTMLSelectElement).value as T)}>{options.map(o => <option value={o.v}>{o.l}</option>)}</select>;
  return label ? <Field label={label}>{el}</Field> : el;
}

export type Children = ComponentChildren;
