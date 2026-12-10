/**
 * Vite-plugin: generoi service workerin (sw.js), joka esivälimuistaa kaikki sovelluksen tiedostot.
 * Ei ulkoisia riippuvuuksia (ei Workboxia). Versio = sisällön tiiviste → päivitys havaitaan automaattisesti.
 */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import type { Plugin } from 'vite';

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

export function swPlugin(): Plugin {
  let publicDir = '';
  return {
    name: 'maxout-sw',
    apply: 'build',
    configResolved(c) { publicDir = c.publicDir; },
    generateBundle(_, bundle) {
      const files = Object.keys(bundle).filter(f => !f.endsWith('.map'));
      const pub = publicDir ? walk(publicDir).map(f => relative(publicDir, f).split(sep).join('/')) : [];
      const all = [...new Set(['./', ...files, ...pub])].filter(f => f !== 'sw.js' && !/\.woff$/.test(f) && !/-(cyrillic|greek|vietnamese)/.test(f));
      const hash = createHash('sha256');
      for (const k of files.sort()) {
        const item = bundle[k] as { code?: string; source?: string | Uint8Array };
        hash.update(k); hash.update(item.code ?? (typeof item.source === 'string' ? item.source : Buffer.from(item.source ?? '')));
      }
      for (const f of pub.sort()) { try { hash.update(readFileSync(join(publicDir, f))); } catch { /* */ } }
      const version = hash.digest('hex').slice(0, 12);
      const tpl = readFileSync(join(process.cwd(), 'scripts', 'sw-template.js'), 'utf8');
      this.emitFile({
        type: 'asset', fileName: 'sw.js',
        source: tpl.replace('__VERSION__', version).replace('__ASSETS__', JSON.stringify(all)),
      });
      this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ version, builtAt: new Date().toISOString() }) });
    },
  };
}
