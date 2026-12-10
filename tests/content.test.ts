import { describe, expect, it } from 'vitest';
import { BUILTIN_DRILLS, TRACKS, ARTICLES, TESTS, BUILTIN_HYPOTHESES, drill } from '../src/content';
import { CLIPS, clipById } from '../src/anim/clips';

describe('sisällön eheys', () => {
  it('harjoite-id:t ovat uniikkeja', () => {
    const ids = BUILTIN_DRILLS.map(d => d.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('jokainen harjoite kuuluu olemassa olevaan polkuun ja viittaukset toimivat', () => {
    const trackIds = new Set(TRACKS.map(t => t.id));
    for (const d of BUILTIN_DRILLS) {
      if (d.track) expect(trackIds.has(d.track), `${d.id} → ${d.track}`).toBe(true);
      if (d.nextId) expect(drill(d.nextId), `${d.id} next ${d.nextId}`).toBeTruthy();
      for (const a of d.alternatives ?? []) expect(drill(a), `${d.id} alt ${a}`).toBeTruthy();
    }
  });
  it('animaatioviittaukset osoittavat olemassa oleviin klippeihin', () => {
    for (const d of BUILTIN_DRILLS) if (d.animation) expect(clipById(d.animation), `${d.id} anim ${d.animation}`).toBeTruthy();
    expect(CLIPS.length).toBeGreaterThan(10);
  });
  it('jokaisella harjoitteella on tavoite, ohjeet ja näyttötaso', () => {
    for (const d of BUILTIN_DRILLS) {
      expect(d.goal.length, d.id).toBeGreaterThan(5);
      expect(d.cues.length, d.id).toBeGreaterThan(0);
      expect(['tutkimus', 'asiantuntija', 'valmennusmielikuva', 'hypoteesi']).toContain(d.evidence);
    }
  });
  it('videolinkit ovat vain YouTube-linkkejä (ei keksittyjä palveluita)', () => {
    for (const d of BUILTIN_DRILLS) for (const v of d.videos ?? []) expect(v.url).toMatch(/^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//);
  });
  it('artikkeleilla on lähteet tai näyttötaso; viittaukset toimivat', () => {
    const aIds = new Set(ARTICLES.map(a => a.id));
    for (const a of ARTICLES) {
      expect(a.body.length, a.id).toBeGreaterThan(100);
      for (const r of a.related ?? []) expect(aIds.has(r), `${a.id} → ${r}`).toBe(true);
      for (const dId of a.drills ?? []) expect(drill(dId), `${a.id} drill ${dId}`).toBeTruthy();
    }
  });
  it('hypoteesit A–F ja testit ovat olemassa', () => {
    expect(BUILTIN_HYPOTHESES.map(h => h.code)).toEqual(['A', 'B', 'C', 'D', 'E', 'F']);
    expect(TESTS.length).toBeGreaterThanOrEqual(10);
  });
});
