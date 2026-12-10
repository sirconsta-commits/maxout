/**
 * Sovelluksen tilavarasto: lataa IndexedDB:n sisällön muistiin, pitää sen ajan tasalla
 * ja tarjoaa toiminnot (actions) sekä kumoa-toiminnon (undo).
 */
import * as db from './db';
import type {
  Assessment, CheckIn, CustomDrill, DbShape, DrillLink, EventDay, Goal, HypothesisRecord, PlannedSession,
  Profile, Round, Settings, Shot, ShotSession, StoreName, VideoRecord, WorkoutSession,
} from './models';
import { defaultProfile, defaultSettings } from '../engine/defaults';
import { registerCustomDrills } from '../content';
import { generateWeek } from '../engine/planner';
import { addDays, mondayOf, today, weekDates } from '../lib/date';
import { nowIso } from '../lib/id';
import { migrate } from './migrations';

export interface AppData {
  ready: boolean;
  profile: Profile;
  settings: Settings;
  checkins: CheckIn[];
  plan: PlannedSession[];
  workouts: WorkoutSession[];
  shots: Shot[];
  shotSessions: ShotSession[];
  hypotheses: HypothesisRecord[];
  videos: VideoRecord[];
  rounds: Round[];
  assessments: Assessment[];
  goals: Goal[];
  customDrills: CustomDrill[];
  drillLinks: DrillLink[];
  events: EventDay[];
  error?: string;
}

let state: AppData = {
  ready: false, profile: defaultProfile(), settings: defaultSettings(), checkins: [], plan: [], workouts: [], shots: [],
  shotSessions: [], hypotheses: [], videos: [], rounds: [], assessments: [], goals: [], customDrills: [], drillLinks: [], events: [],
};
const subs = new Set<() => void>();
export const getState = () => state;
export function subscribe(fn: () => void) { subs.add(fn); return () => { subs.delete(fn); }; }
function set(patch: Partial<AppData>) {
  state = { ...state, ...patch };
  for (const s of subs) s();
}

/** Näytä esimerkkidata vai piilota */
const visible = <T extends { demo?: boolean }>(xs: T[]) => (state.settings.showDemoData ? xs : xs.filter(x => !x.demo));

async function reload(store: StoreName) {
  if (store === 'profile') {
    const p = await db.get('profile', 'me');
    set({ profile: p ?? defaultProfile() });
  } else if (store === 'settings') {
    const s = await db.get('settings', 'app');
    set({ settings: { ...defaultSettings(), ...(s ?? {}) } });
    // Demo-suodatus riippuu asetuksista → lataa listat uudelleen
    for (const k of LISTS) await reload(k);
  } else {
    const rows = await db.getAll(store);
    const v = visible(rows as { demo?: boolean }[]);
    if (store === 'customDrills') registerCustomDrills(v as CustomDrill[]);
    set({ [store]: v } as Partial<AppData>);
  }
}
const LISTS: StoreName[] = ['checkins', 'plan', 'workouts', 'shots', 'shotSessions', 'hypotheses', 'videos', 'rounds', 'assessments', 'goals', 'customDrills', 'drillLinks', 'events'];

let initialized = false;
export async function init() {
  if (initialized) return;
  initialized = true;
  try {
    await db.openDb();
    await migrate();
    await reload('settings');
    await reload('profile');
    for (const s of LISTS) await reload(s);
    db.onChange(s => { void reload(s); });
    set({ ready: true });
    void db.requestPersistence();
  } catch (e) {
    console.error(e);
    set({ ready: true, error: e instanceof Error ? e.message : String(e) });
  }
}

// ---------------- Undo ----------------
interface UndoEntry { label: string; run: () => Promise<void> }
let undoStack: UndoEntry[] = [];
const undoSubs = new Set<(e: UndoEntry | null) => void>();
export function onUndo(fn: (e: UndoEntry | null) => void) { undoSubs.add(fn); return () => { undoSubs.delete(fn); }; }
function pushUndo(label: string, run: () => Promise<void>) {
  undoStack = [...undoStack.slice(-19), { label, run }];
  for (const f of undoSubs) f(undoStack[undoStack.length - 1]);
}
export async function undo() {
  const e = undoStack.pop();
  if (e) await e.run();
  for (const f of undoSubs) f(null);
}

/** Tallenna (lisää/päivitä) tietue kumoamismahdollisuudella */
export async function save<K extends StoreName>(store: K, value: DbShape[K], label?: string) {
  const prev = await db.get(store, (value as { id: string }).id);
  await db.put(store, value);
  if (label) pushUndo(label, async () => {
    if (prev) await db.put(store, prev);
    else await db.del(store, (value as { id: string }).id);
  });
}

export async function remove(store: StoreName, id: string, label = 'Poistettu') {
  const prev = await db.get(store, id);
  await db.del(store, id);
  if (prev) pushUndo(label, async () => { await db.put(store, prev as never); });
}

export async function saveProfile(patch: Partial<Profile>, label?: string) {
  const prev = state.profile;
  const next = { ...prev, ...patch, id: 'me' as const, updatedAt: nowIso() };
  await db.put('profile', next);
  if (label) pushUndo(label, async () => { await db.put('profile', prev); });
}

export async function saveSettings(patch: Partial<Settings>) {
  await db.put('settings', { ...state.settings, ...patch, id: 'app' });
}

// ---------------- Ohjelma ----------------

/** Varmistaa, että viikolle on ohjelma. Ei koske muokattuihin tai tehtyihin sessioihin. */
export async function ensureWeek(anyDate: string, opts: { regenerate?: boolean } = {}) {
  const monday = mondayOf(anyDate);
  const dates = new Set(weekDates(monday));
  const all = await db.getAll('plan');
  const existing = all.filter(s => dates.has(s.date));
  if (existing.length && !opts.regenerate) return;
  const keep = existing.filter(s => s.edited || s.status !== 'planned' || s.date < today());
  const drop = existing.filter(s => !keep.includes(s));
  const fresh = generateWeek({ profile: state.profile, events: state.events }, monday)
    .filter(s => s.date >= today())
    .filter(s => !keep.some(k => k.date === s.date && k.kind === s.kind));
  await db.delMany('plan', drop.map(s => s.id));
  await db.putMany('plan', fresh);
  if (opts.regenerate && drop.length) {
    pushUndo('Viikko luotu uudelleen', async () => {
      await db.delMany('plan', fresh.map(s => s.id));
      await db.putMany('plan', drop);
    });
  }
}

export async function ensureUpcoming() {
  const t = today();
  await ensureWeek(t);
  await ensureWeek(addDays(mondayOf(t), 7));
}

export async function moveSession(id: string, date: string) {
  const s = state.plan.find(x => x.id === id);
  if (!s) return;
  const sameDay = state.plan.filter(x => x.date === date);
  await save('plan', { ...s, date, order: sameDay.length, edited: true }, `Siirretty ${s.title}`);
}

export async function skipSession(id: string) {
  const s = state.plan.find(x => x.id === id);
  if (s) await save('plan', { ...s, status: 'skipped', edited: true }, `Ohitettu ${s.title}`);
}

export { db };
