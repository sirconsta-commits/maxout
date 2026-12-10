/**
 * Ohut, riippuvuudeton IndexedDB-kerros.
 * - Kaikki kirjoitukset ovat transaktioita.
 * - Muutoksista ilmoitetaan kuuntelijoille (UI päivittyy).
 * - Sama koodi toimii testeissä fake-indexeddb:n kanssa.
 */
import { DbShape, INDEXES, STORES, StoreName } from './models';

export const DB_NAME = 'maxout';
/** IndexedDB-versio (rakenne: storet + indeksit). Nosta kun lisäät storen tai indeksin. */
export const IDB_VERSION = 1;

let dbPromise: Promise<IDBDatabase> | null = null;
type Listener = (store: StoreName) => void;
const listeners = new Set<Listener>();

export function onChange(fn: Listener): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
function emit(store: StoreName) {
  for (const l of listeners) {
    try { l(store); } catch (e) { console.error(e); }
  }
}

function req<T>(r: IDBRequest<T>): Promise<T> {
  return new Promise((res, rej) => {
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
function txDone(tx: IDBTransaction): Promise<void> {
  return new Promise((res, rej) => {
    tx.oncomplete = () => res();
    tx.onerror = () => rej(tx.error);
    tx.onabort = () => rej(tx.error ?? new Error('Transaktio keskeytyi'));
  });
}

export function openDb(idb: IDBFactory = indexedDB): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const r = idb.open(DB_NAME, IDB_VERSION);
    r.onupgradeneeded = () => {
      const db = r.result;
      for (const name of STORES) {
        const os = db.objectStoreNames.contains(name)
          ? r.transaction!.objectStore(name)
          : db.createObjectStore(name, { keyPath: 'id' });
        for (const idx of INDEXES[name] ?? []) {
          if (!os.indexNames.contains(idx)) os.createIndex(idx, idx, { unique: false });
        }
      }
    };
    r.onsuccess = () => {
      const db = r.result;
      db.onversionchange = () => { db.close(); dbPromise = null; };
      resolve(db);
    };
    r.onerror = () => reject(r.error);
    r.onblocked = () => reject(new Error('Tietokanta on lukittu toisessa välilehdessä. Sulje muut Max Out -ikkunat.'));
  });
  return dbPromise;
}

/** Testejä varten: sulje ja nollaa yhteys */
export async function closeDb() {
  if (dbPromise) { (await dbPromise).close(); dbPromise = null; }
}

export async function getAll<K extends StoreName>(store: K): Promise<DbShape[K][]> {
  const db = await openDb();
  return req(db.transaction(store).objectStore(store).getAll()) as Promise<DbShape[K][]>;
}

export async function get<K extends StoreName>(store: K, id: string): Promise<DbShape[K] | undefined> {
  const db = await openDb();
  return req(db.transaction(store).objectStore(store).get(id)) as Promise<DbShape[K] | undefined>;
}

export async function getByIndex<K extends StoreName>(store: K, index: string, value: IDBValidKey | IDBKeyRange): Promise<DbShape[K][]> {
  const db = await openDb();
  return req(db.transaction(store).objectStore(store).index(index).getAll(value)) as Promise<DbShape[K][]>;
}

export async function put<K extends StoreName>(store: K, value: DbShape[K]): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(store, 'readwrite');
  tx.objectStore(store).put(value);
  await txDone(tx);
  emit(store);
}

export async function putMany<K extends StoreName>(store: K, values: DbShape[K][]): Promise<void> {
  if (!values.length) return;
  const db = await openDb();
  const tx = db.transaction(store, 'readwrite');
  const os = tx.objectStore(store);
  for (const v of values) os.put(v);
  await txDone(tx);
  emit(store);
}

export async function del(store: StoreName, id: string): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(store, 'readwrite');
  tx.objectStore(store).delete(id);
  await txDone(tx);
  emit(store);
}

export async function delMany(store: StoreName, ids: string[]): Promise<void> {
  if (!ids.length) return;
  const db = await openDb();
  const tx = db.transaction(store, 'readwrite');
  const os = tx.objectStore(store);
  for (const id of ids) os.delete(id);
  await txDone(tx);
  emit(store);
}

export async function clearStore(store: StoreName): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(store, 'readwrite');
  tx.objectStore(store).clear();
  await txDone(tx);
  emit(store);
}

/** Korvaa koko tietokannan sisällön yhdessä transaktiossa (palautus). Joko kaikki tai ei mitään. */
export async function replaceAll(data: Partial<{ [K in StoreName]: DbShape[K][] }>): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(STORES, 'readwrite');
  for (const s of STORES) {
    const os = tx.objectStore(s);
    os.clear();
    for (const v of (data[s] ?? []) as unknown[]) os.put(v);
  }
  await txDone(tx);
  for (const s of STORES) emit(s);
}

/** Lisää / päivittää (merge) yhdessä transaktiossa */
export async function mergeAll(data: Partial<{ [K in StoreName]: DbShape[K][] }>): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(STORES, 'readwrite');
  for (const s of STORES) {
    const os = tx.objectStore(s);
    for (const v of (data[s] ?? []) as unknown[]) os.put(v);
  }
  await txDone(tx);
  for (const s of STORES) emit(s);
}

export async function dumpAll(): Promise<{ [K in StoreName]: DbShape[K][] }> {
  const out = {} as { [K in StoreName]: DbShape[K][] };
  for (const s of STORES) (out as Record<string, unknown>)[s] = await getAll(s);
  return out;
}

/** Pyydä selaimelta pysyvää tallennusta (ei automaattista siivousta). */
export async function requestPersistence(): Promise<boolean | null> {
  try {
    if (navigator.storage?.persisted && await navigator.storage.persisted()) return true;
    if (navigator.storage?.persist) return await navigator.storage.persist();
  } catch { /* ignore */ }
  return null;
}

export async function storageEstimate(): Promise<{ usage: number; quota: number } | null> {
  try {
    const e = await navigator.storage?.estimate?.();
    if (e) return { usage: e.usage ?? 0, quota: e.quota ?? 0 };
  } catch { /* ignore */ }
  return null;
}
