/**
 * Datamigraatiot. Ajetaan käynnistyksessä ja varmuuskopion palautuksessa.
 * Jokainen migraatio on idempotentti. Lisää uudet migraatiot listan loppuun ja nosta SCHEMA_VERSION.
 */
import * as db from './db';
import { SCHEMA_VERSION } from './models';
import type { DbShape, StoreName } from './models';
import { defaultProfile, defaultSettings } from '../engine/defaults';

type Dump = Partial<{ [K in StoreName]: DbShape[K][] }>;

/** Migraatiot: versio → muunnos koko dumpille */
const MIGRATIONS: Record<number, (d: Dump) => Dump> = {
  // 1: alkuperäinen rakenne. Esimerkki tulevasta:
  // 2: d => ({ ...d, rounds: (d.rounds ?? []).map(r => ({ ...r, newField: r.newField ?? null })) }),
};

export function migrateDump(d: Dump, fromVersion: number): Dump {
  let out = d;
  for (let v = fromVersion + 1; v <= SCHEMA_VERSION; v++) {
    const m = MIGRATIONS[v];
    if (m) out = m(out);
  }
  // Täydennä puuttuvat oletuskentät (eteenpäin yhteensopivuus)
  if (out.profile?.length) out.profile = out.profile.map(p => ({ ...defaultProfile(), ...p }));
  if (out.settings?.length) out.settings = out.settings.map(s => ({ ...defaultSettings(), ...s }));
  return out;
}

const META_KEY = 'maxout.schemaVersion';

export async function migrate() {
  const stored = Number(localStorage.getItem(META_KEY) ?? SCHEMA_VERSION);
  if (stored < SCHEMA_VERSION) {
    const dump = await db.dumpAll();
    const next = migrateDump(dump, stored);
    await db.replaceAll(next);
  }
  localStorage.setItem(META_KEY, String(SCHEMA_VERSION));
}
