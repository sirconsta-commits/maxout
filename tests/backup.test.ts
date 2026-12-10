// @vitest-environment node
/**
 * Varmuuskopion palautustesti oikeaa IndexedDB-rajapintaa vasten (fake-indexeddb):
 * data → ZIP/JSON → tyhjennys → palautus → vertailu.
 */
import { beforeEach, describe, expect, it } from 'vitest';
import * as db from '../src/data/db';
import { buildBackup, buildZipBackup, restoreFromFile, csvExports } from '../src/data/backup';
import { defaultProfile, defaultSettings } from '../src/engine/defaults';
import type { CheckIn, Round, VideoRecord } from '../src/data/models';
import { STORES } from '../src/data/models';

const ci: CheckIn = { id: 'ci1', date: '2026-12-10', createdAt: 'x', sleepH: 7.5, sleepQ: 4, energy: 4, soreness: 2, pain: 0, painAreas: [], painSharp: false, motivation: 5, stress: 2, recovery: 4, availableMin: 180 };
const round: Round = { id: 'r1', createdAt: 'x', date: '2026-09-12', mode: 'course', course: 'Kenttä; "testi"', tee: 'yellow', holes: 18, par: 72, gross: 89, courseRating: 69.6, slope: 125 } as Round;
const videoBytes = new Uint8Array(3000).map((_, i) => i % 251);
const video: VideoRecord = { id: 'v1', createdAt: 'x', date: '2026-12-01', name: 'swing.mp4', mime: 'video/mp4', size: videoBytes.length, blob: new Blob([videoBytes], { type: 'video/mp4' }) } as VideoRecord;

async function seed() {
  for (const s of STORES) await db.clearStore(s);
  await db.put('profile', { ...defaultProfile(), name: 'Testi', onboarded: true });
  await db.put('settings', defaultSettings());
  await db.put('checkins', ci);
  await db.put('rounds', round);
  await db.put('videos', video);
}
const blobBytes = async (b: Blob) => new Uint8Array(await b.arrayBuffer());

describe('varmuuskopio ja palautus', () => {
  beforeEach(seed);

  it('ZIP: kaikki data ja videot palautuvat tyhjään tietokantaan', async () => {
    const zip = await buildZipBackup();
    for (const s of STORES) await db.clearStore(s);
    expect(await db.getAll('rounds')).toHaveLength(0);
    const rep = await restoreFromFile(new Blob([zip as BlobPart]), 'replace');
    expect(rep.videosRestored).toBe(1);
    expect(await db.get('checkins', 'ci1')).toEqual(ci);
    expect(await db.get('rounds', 'r1')).toEqual(round);
    expect((await db.get('profile', 'me'))?.name).toBe('Testi');
    const v = await db.get('videos', 'v1');
    expect(Array.from(await blobBytes(v!.blob!))).toEqual(Array.from(videoBytes));
  });

  it('JSON: data palautuu, videoista varoitus', async () => {
    const json = JSON.stringify(await buildBackup());
    for (const s of STORES) await db.clearStore(s);
    const rep = await restoreFromFile(new Blob([json]), 'replace');
    expect(await db.get('rounds', 'r1')).toEqual(round);
    expect(rep.warnings.join(' ')).toMatch(/video/i);
  });

  it('yhdistäminen säilyttää nykyiset tiedot ja lisää puuttuvat', async () => {
    const zip = await buildZipBackup();
    await db.del('rounds', 'r1');
    await db.put('checkins', { ...ci, id: 'ci2', date: '2026-12-11' });
    await restoreFromFile(new Blob([zip as BlobPart]), 'merge');
    expect(await db.get('rounds', 'r1')).toBeTruthy();
    expect(await db.get('checkins', 'ci2')).toBeTruthy();
  });

  it('virheellinen tiedosto hylätään eikä tietokantaa muuteta', async () => {
    await expect(restoreFromFile(new Blob(['ei json']), 'replace')).rejects.toThrow();
    await expect(restoreFromFile(new Blob([JSON.stringify({ foo: 1 })]), 'replace')).rejects.toThrow();
    expect(await db.get('rounds', 'r1')).toBeTruthy();
  });

  it('CSV: puolipiste-erotin, desimaalipilkku ja lainausmerkit', async () => {
    const files = await csvExports();
    const r = files.find(f => /kierr/i.test(f.name));
    expect(r).toBeTruthy();
    expect(r!.csv).toContain(';');
    expect(r!.csv).toContain('69,6');
    expect(r!.csv).toContain('"Kenttä; ""testi"""');
  });
});
