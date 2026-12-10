/**
 * Varmuuskopiointi ja palautus.
 * - JSON: kaikki data (ilman videotiedostoja) – koneellisesti luettava.
 * - ZIP: backup.json + videos/<id>.<ext> – sisältää myös omat videot.
 * - CSV: lyönnit, kierrokset, harjoitukset, tilannearviot, testit.
 * Palautus validoi tiedoston, ajaa migraatiot ja korvaa datan yhdessä transaktiossa (kaikki tai ei mitään).
 */
import * as db from './db';
import { SCHEMA_VERSION, STORES } from './models';
import type { DbShape, StoreName, VideoRecord } from './models';
import { migrateDump } from './migrations';
import { createZip, readZip, ZipEntry } from '../lib/zip';
import { drill, test } from '../content';

export const BACKUP_FORMAT = 'maxout-backup';
export const APP_VERSION = '1.0.0';

export interface BackupFile {
  format: typeof BACKUP_FORMAT;
  schemaVersion: number;
  appVersion: string;
  exportedAt: string;
  counts: Record<string, number>;
  data: Partial<{ [K in StoreName]: DbShape[K][] }>;
  /** Videotiedostot eivät ole JSONissa – ne ovat ZIP-paketissa */
  videoFiles?: { id: string; file: string; mime: string; size: number }[];
}

export async function buildBackup(): Promise<BackupFile> {
  const dump = await db.dumpAll();
  const data = { ...dump } as BackupFile['data'];
  data.videos = (dump.videos ?? []).map(v => { const { blob, ...rest } = v; return rest as VideoRecord; });
  const counts: Record<string, number> = {};
  for (const s of STORES) counts[s] = (data[s] ?? []).length;
  return {
    format: BACKUP_FORMAT, schemaVersion: SCHEMA_VERSION, appVersion: APP_VERSION,
    exportedAt: new Date().toISOString(), counts, data,
  };
}

const extFor = (mime: string) => (mime.includes('mp4') ? 'mp4' : mime.includes('quicktime') ? 'mov' : mime.includes('webm') ? 'webm' : 'bin');

export async function buildZipBackup(): Promise<Uint8Array> {
  const json = await buildBackup();
  const videos = await db.getAll('videos');
  const entries: ZipEntry[] = [];
  json.videoFiles = [];
  for (const v of videos) {
    if (!v.blob) continue;
    const file = `videos/${v.id}.${extFor(v.mime)}`;
    entries.push({ name: file, data: new Uint8Array(await v.blob.arrayBuffer()) });
    json.videoFiles.push({ id: v.id, file, mime: v.mime, size: v.size });
  }
  entries.unshift({ name: 'backup.json', data: new TextEncoder().encode(JSON.stringify(json, null, 1)) });
  entries.push({ name: 'LUEMINUT.txt', data: new TextEncoder().encode(README_TXT(json)) });
  return createZip(entries);
}

const README_TXT = (b: BackupFile) => `Max Out – varmuuskopio
Viety: ${b.exportedAt}
Skeemaversio: ${b.schemaVersion} · Sovellusversio: ${b.appVersion}

Palautus: Max Out → Oma valmentaja → Asetukset → Varmuuskopio → Palauta.
Valitse tämä .zip-tiedosto (tai pelkkä backup.json, jos videoita ei tarvita).

backup.json on tavallista JSONia – sen voi avata millä tahansa tekstieditorilla.
videos/ sisältää omat svingivideosi alkuperäisinä tiedostoina.
`;

export interface RestoreReport { counts: Record<string, number>; videosRestored: number; warnings: string[]; mode: 'replace' | 'merge' }

export function validateBackup(x: unknown): BackupFile {
  if (!x || typeof x !== 'object') throw new Error('Tiedosto ei ole Max Out -varmuuskopio.');
  const b = x as BackupFile;
  if (b.format !== BACKUP_FORMAT) throw new Error('Tiedosto ei ole Max Out -varmuuskopio (format-kenttä puuttuu).');
  if (typeof b.schemaVersion !== 'number') throw new Error('Varmuuskopion versio puuttuu.');
  if (b.schemaVersion > SCHEMA_VERSION) throw new Error(`Varmuuskopio on uudemmasta sovellusversiosta (skeema ${b.schemaVersion}). Päivitä sovellus ensin.`);
  if (!b.data || typeof b.data !== 'object') throw new Error('Varmuuskopion data puuttuu.');
  for (const [k, v] of Object.entries(b.data)) {
    if (!STORES.includes(k as StoreName)) continue;
    if (!Array.isArray(v)) throw new Error(`Virheellinen osio: ${k}`);
    for (const row of v) if (!row || typeof row !== 'object' || typeof (row as { id?: unknown }).id !== 'string') throw new Error(`Virheellinen tietue osiossa ${k}`);
  }
  return b;
}

export async function restoreFromFile(file: File | Blob, mode: 'replace' | 'merge' = 'replace'): Promise<RestoreReport> {
  const buf = new Uint8Array(await file.arrayBuffer());
  const isZip = buf[0] === 0x50 && buf[1] === 0x4b;
  let json: BackupFile;
  const videoBlobs = new Map<string, Blob>();
  const warnings: string[] = [];
  if (isZip) {
    const entries = await readZip(buf);
    const main = entries.find(e => e.name === 'backup.json');
    if (!main) throw new Error('ZIP-paketista puuttuu backup.json.');
    json = validateBackup(JSON.parse(new TextDecoder().decode(main.data)));
    for (const vf of json.videoFiles ?? []) {
      const e = entries.find(x => x.name === vf.file);
      if (e) videoBlobs.set(vf.id, new Blob([e.data as BlobPart], { type: vf.mime }));
      else warnings.push(`Video puuttuu paketista: ${vf.file}`);
    }
  } else {
    let parsed: unknown;
    try { parsed = JSON.parse(new TextDecoder().decode(buf)); } catch { throw new Error('Tiedosto ei ole kelvollista JSONia eikä ZIP-paketti.'); }
    json = validateBackup(parsed);
  }
  const data = migrateDump(json.data, json.schemaVersion);
  let videosRestored = 0;
  data.videos = (data.videos ?? []).map(v => {
    const blob = videoBlobs.get(v.id);
    if (blob) { videosRestored++; return { ...v, blob }; }
    return v;
  });
  if (!isZip && (data.videos ?? []).some(v => !v.url)) warnings.push('JSON-varmuuskopio ei sisällä videotiedostoja – videoiden tiedot palautettiin ilman itse videoita.');
  if (mode === 'replace') await db.replaceAll(data);
  else await db.mergeAll(data);
  const counts: Record<string, number> = {};
  for (const s of STORES) counts[s] = (data[s] ?? []).length;
  return { counts, videosRestored, warnings, mode };
}

// ---------------- CSV ----------------

function csvCell(v: unknown): string {
  if (v === undefined || v === null) return '';
  const s = typeof v === 'number' ? String(v).replace('.', ',') : typeof v === 'boolean' ? (v ? 'kyllä' : 'ei') : String(v);
  return /[;"\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** Suomalainen Excel-yhteensopiva CSV: puolipiste-erotin, desimaalipilkku, UTF-8 BOM */
export function toCsv(rows: Record<string, unknown>[], cols: { key: string; label: string }[]): string {
  const head = cols.map(c => csvCell(c.label)).join(';');
  const body = rows.map(r => cols.map(c => csvCell(r[c.key])).join(';'));
  return '﻿' + [head, ...body].join('\r\n');
}

export async function csvExports(): Promise<{ name: string; csv: string }[]> {
  const d = await db.dumpAll();
  const out: { name: string; csv: string }[] = [];
  out.push({
    name: 'lyonnit.csv',
    csv: toCsv(d.shots.map(s => ({ ...s, session: d.shotSessions.find(x => x.id === s.sessionId)?.title, hyp: s.hypothesisId })), [
      { key: 'date', label: 'Päivä' }, { key: 'session', label: 'Sessio' }, { key: 'club', label: 'Maila' }, { key: 'hyp', label: 'Tekniikka' },
      { key: 'clubSpeed', label: 'Club speed (mph)' }, { key: 'ballSpeed', label: 'Ball speed (mph)' }, { key: 'smash', label: 'Smash' },
      { key: 'carry', label: 'Carry (m)' }, { key: 'total', label: 'Total (m)' }, { key: 'offline', label: 'Sivupoikkeama (m)' },
      { key: 'attackAngle', label: 'Attack angle' }, { key: 'clubPath', label: 'Club path' }, { key: 'faceAngle', label: 'Face angle' },
      { key: 'faceToPath', label: 'Face to path' }, { key: 'launch', label: 'Launch' }, { key: 'spin', label: 'Spin (rpm)' },
      { key: 'strikeX', label: 'Osuma X' }, { key: 'strikeY', label: 'Osuma Y' }, { key: 'feelPower', label: 'Koettu teho' },
      { key: 'feelRelax', label: 'Koettu rentous' }, { key: 'thought', label: 'Lyöntiajatus' }, { key: 'excluded', label: 'Hylätty' }, { key: 'demo', label: 'Esimerkkidata' },
    ]),
  });
  out.push({
    name: 'kierrokset.csv',
    csv: toCsv(d.rounds as unknown as Record<string, unknown>[], [
      { key: 'date', label: 'Päivä' }, { key: 'mode', label: 'Tyyppi' }, { key: 'course', label: 'Kenttä' }, { key: 'tee', label: 'Tii' },
      { key: 'holes', label: 'Reiät' }, { key: 'par', label: 'Par' }, { key: 'courseRating', label: 'CR' }, { key: 'slope', label: 'Slope' },
      { key: 'gross', label: 'Brutto' }, { key: 'handicapAtTime', label: 'Tasoitus' }, { key: 'fairways', label: 'Väylät' },
      { key: 'fairwaysPossible', label: 'Väylämahd.' }, { key: 'gir', label: 'GIR' }, { key: 'putts', label: 'Putit' }, { key: 'threePutts', label: '3-putit' },
      { key: 'upDownMade', label: 'Up&down onn.' }, { key: 'upDownAtt', label: 'Up&down yr.' }, { key: 'sandMade', label: 'Bunkkeri onn.' },
      { key: 'sandAtt', label: 'Bunkkeri yr.' }, { key: 'penalties', label: 'Rangaistukset' }, { key: 'lostBalls', label: 'Kadonneet' },
      { key: 'scramble', label: 'Scramble' }, { key: 'notes', label: 'Muistiinpanot' }, { key: 'demo', label: 'Esimerkkidata' },
    ]),
  });
  const wrows: Record<string, unknown>[] = [];
  for (const w of d.workouts) for (const e of w.entries) {
    const base = { date: w.date, session: w.title, kind: w.kind, min: w.durationMin, rpe: w.rpe, drill: drill(e.drillId)?.name ?? e.drillId, metric: e.metricValue, success: e.success, feel: e.feel, note: e.note, skipped: e.skipped, demo: w.demo };
    if (e.sets.length) e.sets.forEach((s, i) => wrows.push({ ...base, set: i + 1, reps: s.reps, kg: s.weightKg, value: s.value, side: s.side, sec: s.timeSec }));
    else wrows.push(base);
  }
  out.push({
    name: 'harjoitukset.csv',
    csv: toCsv(wrows, [
      { key: 'date', label: 'Päivä' }, { key: 'session', label: 'Sessio' }, { key: 'kind', label: 'Tyyppi' }, { key: 'min', label: 'Kesto (min)' },
      { key: 'rpe', label: 'RPE' }, { key: 'drill', label: 'Harjoite' }, { key: 'set', label: 'Sarja' }, { key: 'reps', label: 'Toistot' },
      { key: 'kg', label: 'Kuorma (kg)' }, { key: 'value', label: 'Arvo' }, { key: 'side', label: 'Puoli' }, { key: 'sec', label: 'Aika (s)' },
      { key: 'metric', label: 'Mittari' }, { key: 'success', label: 'Onnistui' }, { key: 'feel', label: 'Tuntuma' }, { key: 'note', label: 'Muistiinpano' },
      { key: 'skipped', label: 'Ohitettu' }, { key: 'demo', label: 'Esimerkkidata' },
    ]),
  });
  out.push({
    name: 'tilannearviot.csv',
    csv: toCsv(d.checkins as unknown as Record<string, unknown>[], [
      { key: 'date', label: 'Päivä' }, { key: 'sleepH', label: 'Uni (h)' }, { key: 'sleepQ', label: 'Unen laatu' }, { key: 'energy', label: 'Energia' },
      { key: 'soreness', label: 'Arkuus' }, { key: 'pain', label: 'Kipu' }, { key: 'motivation', label: 'Motivaatio' }, { key: 'stress', label: 'Stressi' },
      { key: 'recovery', label: 'Palautuminen' }, { key: 'availableMin', label: 'Aikaa (min)' }, { key: 'note', label: 'Muistiinpano' }, { key: 'demo', label: 'Esimerkkidata' },
    ]),
  });
  const arows: Record<string, unknown>[] = [];
  for (const a of d.assessments) for (const r of a.results) arows.push({ date: a.date, test: test(r.testId)?.name ?? r.testId, value: r.value, left: r.left, right: r.right, note: r.note, demo: a.demo });
  out.push({
    name: 'testit.csv',
    csv: toCsv(arows, [
      { key: 'date', label: 'Päivä' }, { key: 'test', label: 'Testi' }, { key: 'value', label: 'Arvo' }, { key: 'left', label: 'Vasen' },
      { key: 'right', label: 'Oikea' }, { key: 'note', label: 'Huomio' }, { key: 'demo', label: 'Esimerkkidata' },
    ]),
  });
  return out;
}

/** Lataa tiedosto käyttäjälle */
export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name; a.rel = 'noopener';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

/** Jaa tiedosto (Android: jakovalikko → Drive, sähköposti jne.), muuten lataa */
export async function shareOrDownload(blob: Blob, name: string): Promise<'shared' | 'downloaded'> {
  const file = new File([blob], name, { type: blob.type || 'application/octet-stream' });
  const nav = navigator as Navigator & { canShare?: (d: unknown) => boolean };
  if (nav.canShare?.({ files: [file] }) && nav.share) {
    try { await nav.share({ files: [file], title: name }); return 'shared'; } catch (e) { if ((e as Error).name === 'AbortError') throw e; }
  }
  downloadBlob(blob, name);
  return 'downloaded';
}
