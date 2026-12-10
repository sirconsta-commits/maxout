/**
 * Oma valmentaja – sääntöpohjainen päättely.
 * Jokainen havainto merkitään: TODETTU (mitattu data), ARVIO (laskettu / päätelty), HYPOTEESI (testattava), TAVOITE.
 * Ei manipuloivaa kehumista: positiivinen palaute vain mitatusta kehityksestä.
 */
import type { AppData } from '../data/store';
import type { AllocKey, CheckIn } from '../data/models';
import { addDays, diffDays, mondayOf, today } from '../lib/date';
import { clean, linreg, mean, fmt } from '../lib/stats';
import { sortBy } from '../lib/id';
import { loadStatus } from './load';
import { trackStatus, nextPhaseDrill } from './progression';
import { aggregateRounds, weakAreas } from './golfstats';
import { computeReadiness, Readiness } from './readiness';
import { phaseFor } from './phase';
import { drill } from '../content';

export type Evidence = 'todettu' | 'arvio' | 'hypoteesi' | 'tavoite';
export type Tone = 'info' | 'warn' | 'good' | 'challenge' | 'stop';

export type InsightAction =
  | { type: 'advance-track'; trackId: string; to: number }
  | { type: 'regress-track'; trackId: string; to: number }
  | { type: 'shift-alloc'; from: AllocKey; to: AllocKey; hours: number }
  | { type: 'open'; route: string }
  | { type: 'checkin' }
  | { type: 'backup' };

export interface Insight {
  id: string;
  tone: Tone;
  evidence: Evidence;
  title: string;
  body: string;
  action?: { label: string; do: InsightAction };
  priority: number; // suurempi = tärkeämpi
}

export const EVIDENCE_TEXT: Record<Evidence, string> = { todettu: 'Todettu', arvio: 'Arvio', hypoteesi: 'Hypoteesi', tavoite: 'Tavoite' };

export function todayCheckin(d: AppData, ref = today()): CheckIn | undefined {
  return sortBy(d.checkins.filter(c => c.date === ref), c => c.createdAt, -1)[0];
}

export function readinessToday(d: AppData, ref = today()): Readiness | null {
  const c = todayCheckin(d, ref);
  if (!c) return null;
  return computeReadiness(c, { acwr: loadStatus(d.workouts, ref).acwr });
}

/** Sessiokohtaiset mailanpään nopeuden keskiarvot (driver) */
export function speedSeries(d: AppData) {
  const bySession = new Map<string, { date: string; vals: number[] }>();
  for (const s of d.shots) {
    if (s.excluded || !s.clubSpeed || !/driver|draiveri|^1w|^dr/i.test(s.club)) continue;
    const e = bySession.get(s.sessionId) ?? { date: s.date, vals: [] };
    e.vals.push(s.clubSpeed);
    bySession.set(s.sessionId, e);
  }
  return sortBy([...bySession.values()].map(x => ({
    date: x.date,
    mean: mean(x.vals),
    max: Math.max(...x.vals),
    top5: mean([...x.vals].sort((a, b) => b - a).slice(0, 5)),
    n: x.vals.length,
  })), x => x.date);
}

export function plateau(series: { date: string; value: number }[], minPoints = 6, windowDays = 56) {
  if (series.length < minPoints) return null;
  const last = series[series.length - 1].date;
  const win = series.filter(s => diffDays(last, s.date) <= windowDays);
  if (win.length < minPoints || diffDays(last, win[0].date) < 21) return null;
  const reg = linreg(win.map(s => diffDays(s.date, win[0].date)), win.map(s => s.value));
  if (!reg) return null;
  const perMonth = reg.b * 28;
  return { perMonth, p: reg.p, n: win.length, flat: reg.p > 0.3 };
}

export function buildInsights(d: AppData, ref = today()): Insight[] {
  const out: Insight[] = [];
  const p = d.profile;
  const ph = phaseFor(p, ref);

  // 1. Check-in
  const ci = todayCheckin(d, ref);
  if (!ci) out.push({ id: 'checkin', tone: 'info', evidence: 'arvio', title: 'Päivän tilannearvio puuttuu', body: 'Kahdeksan nopeaa kysymystä (≈ 30 s). Ohjelma mukautuu uneen, palautumiseen, kipuun ja käytettävissä olevaan aikaan.', action: { label: 'Tee arvio', do: { type: 'checkin' } }, priority: 90 });
  else {
    const r = computeReadiness(ci, { acwr: loadStatus(d.workouts, ref).acwr });
    if (r.painStop) out.push({ id: 'pain-stop', tone: 'stop', evidence: 'todettu', title: 'Kipu ohjaa tämän päivän', body: 'Ilmoitit kivusta. Kipua aiheuttavia harjoitteita ei tehdä tänään. Jos kipu on terävää, jatkuu tai pahenee, hakeudu lääkärin tai fysioterapeutin arvioon. Sovellus ei tee diagnooseja.', priority: 100 });
    else if (r.level !== 'normal') out.push({ id: 'readiness', tone: 'warn', evidence: 'arvio', title: r.title, body: `${r.advice} Syyt: ${r.reasons.slice(0, 3).join(', ').toLowerCase() || '–'}.`, priority: 80 });
  }

  // 2. Kipu toistuu
  const recentPain = d.checkins.filter(c => diffDays(ref, c.date) < 10 && c.pain >= 3);
  if (recentPain.length >= 3) out.push({ id: 'pain-trend', tone: 'warn', evidence: 'todettu', title: 'Toistuva kipu', body: `Kipua ≥ 3/10 ${recentPain.length} kertaa viimeisen 10 päivän aikana. Toistuva kipu kannattaa arvioida ammattilaisella ennen kuormituksen lisäämistä.`, priority: 85 });

  // 3. Kuormitus
  const ls = loadStatus(d.workouts, ref);
  if (ls.flag === 'spike' || ls.flag === 'high') out.push({ id: 'load', tone: 'warn', evidence: 'arvio', title: ls.flag === 'spike' ? 'Kuormitus nousi nopeasti' : 'Kuormitus nousussa', body: `${ls.message} (Akuutti:krooninen-suhde ${fmt(ls.acwr, 2)} – suuntaa-antava mittari.)`, priority: ls.flag === 'spike' ? 75 : 50 });

  // 4. Harjoitusmäärä vs. suunnitelma (älä lisää motivaation takia)
  const mon = mondayOf(ref);
  const doneMin = d.workouts.filter(w => w.date >= mon && w.date <= ref).reduce((a, w) => a + w.durationMin, 0);
  const planMin = d.plan.filter(s => s.date >= mon && s.date <= addDays(mon, 6) && s.status !== 'skipped').reduce((a, s) => a + s.durationMin, 0);
  if (planMin > 0 && doneMin > planMin * 1.1) out.push({ id: 'over', tone: 'challenge', evidence: 'todettu', title: 'Teet enemmän kuin ohjelma', body: `Tällä viikolla ${Math.round(doneMin / 60)} h vs. suunniteltu ${Math.round(planMin / 60)} h. Lisämäärä ei automaattisesti tuota lisäkehitystä – palautuminen on osa ohjelmaa.`, priority: 60 });

  // 5. Etenemissäännöt
  for (const t of trackStatus(p, d.workouts)) {
    if (t.suggestion === 'advance') {
      const nd = nextPhaseDrill(t.trackId, t.phase);
      out.push({ id: `adv-${t.trackId}`, tone: 'good', evidence: 'todettu', title: `${t.name}: valmis vaiheeseen ${t.phase + 1}`, body: `${t.reason}${nd ? ` Seuraavaksi: ${nd.name}.` : ''}`, action: { label: 'Siirry seuraavaan vaiheeseen', do: { type: 'advance-track', trackId: t.trackId, to: t.phase + 1 } }, priority: 70 });
    } else if (t.suggestion === 'regress') {
      out.push({ id: `reg-${t.trackId}`, tone: 'challenge', evidence: 'todettu', title: `${t.name}: vaihe ${t.phase} ei vielä istu`, body: `${t.reason} Kokeile harjoitteen helpotusta${t.phase > 1 ? ' tai palaa edelliseen vaiheeseen' : ''}. Haaste on oikealla tasolla, kun onnistut noin 60–80 % yrityksistä.`, action: t.phase > 1 ? { label: `Palaa vaiheeseen ${t.phase - 1}`, do: { type: 'regress-track', trackId: t.trackId, to: t.phase - 1 } } : undefined, priority: 65 });
    }
  }

  // 6. Testaus
  const lastAssess = sortBy(d.assessments, a => a.date, -1)[0];
  if (!lastAssess) out.push({ id: 'assess', tone: 'info', evidence: 'arvio', title: 'Tee alkuarviointi', body: 'Fysiikkaohjelma mukautuu liikkuvuuden, voiman, tasapainon ja puolierojen mukaan. Heikkouksia ei oleteta ilman testiä.', action: { label: 'Aloita testit', do: { type: 'open', route: '#/harjoittelu/testit' } }, priority: 72 });
  else if (diffDays(ref, lastAssess.date) > 56 || (ph.type === 'test' && diffDays(ref, lastAssess.date) > 21)) out.push({ id: 'retest', tone: 'info', evidence: 'arvio', title: 'Uudelleentestauksen aika', body: `Edellinen arviointi ${diffDays(ref, lastAssess.date)} päivää sitten.${ph.type === 'test' ? ' Tämä on testiviikko.' : ''}`, action: { label: 'Testit', do: { type: 'open', route: '#/harjoittelu/testit' } }, priority: 55 });

  // 7. Nopeus: vahvistus ja tasanne
  const sp = speedSeries(d);
  if (!sp.length) out.push({ id: 'speed-verify', tone: 'info', evidence: 'arvio', title: `Vahvista draiverin nopeus (${p.clubSpeedEstimate} mph on arvio)`, body: 'Mittaa vähintään 10 lyöntiä launch monitorilla tai simulaattorilla. Nopeustavoitteet ja -ohjelma perustuvat mitattuun lähtötasoon.', action: { label: 'Kirjaa lyöntidata', do: { type: 'open', route: '#/kehitys/lyonnit' } }, priority: 58 });
  else {
    const pl = plateau(sp.map(s => ({ date: s.date, value: s.mean })));
    if (pl?.flat) out.push({ id: 'speed-plateau', tone: 'challenge', evidence: 'todettu', title: 'Nopeuskehitys on tasaantunut', body: `Viimeiset ${pl.n} mittausta: muutos ${fmt(pl.perMonth, 1)} mph / 4 vk (ei tilastollisesti selvää trendiä). Harkitse ärsykkeen vaihtoa: voimajakso, nopeusprotokollan vaihe tai tekninen pullonkaula (smash, osumakohta).`, priority: 52 });
    else if (pl && pl.p < 0.1 && pl.perMonth > 0.5) out.push({ id: 'speed-up', tone: 'good', evidence: 'todettu', title: 'Nopeus kasvaa', body: `+${fmt(pl.perMonth, 1)} mph / 4 vk (${pl.n} mittausta, sessioiden keskiarvot). Pidä osumapuhtaus mukana: seuraa smash factoria.`, priority: 40 });
  }

  // 8. Heikoin osa-alue kierroksista
  const recentRounds = sortBy(d.rounds.filter(r => !r.scramble), r => r.date, -1).slice(0, 10);
  const agg = aggregateRounds(recentRounds);
  const weak = weakAreas(agg);
  if (weak.length && weak[0].gap >= 0.25) {
    const w = weak[0];
    const to: AllocKey = w.area === 'putting' ? 'putting' : w.area === 'shortgame' ? 'shortgame' : 'swing';
    const alloc = ph.season === 'season' ? p.seasonAllocation : p.winterAllocation;
    const from: AllocKey = to === 'swing' ? (alloc.sim > 2 ? 'sim' : 'analysis') : (alloc.swing > 3 ? 'swing' : 'sim');
    out.push({ id: `weak-${w.area}`, tone: 'challenge', evidence: 'arvio', title: `Suurin kehityskohde: ${w.label}`, body: `${w.detail} (${agg.n} kierrosta). Ero seuraavan tason (≈ hcp 10) vertailuun on suurin tällä osa-alueella. Vertailuarvot ovat suuntaa-antavia.`, action: to !== from ? { label: `Siirrä 1 h: ${from} → ${to}`, do: { type: 'shift-alloc', from, to, hours: 1 } } : undefined, priority: 54 });
  } else if (agg.n < 3) {
    out.push({ id: 'rounds-needed', tone: 'info', evidence: 'arvio', title: 'Kierrostilastoja tarvitaan', body: `Kirjattuja kierroksia ${agg.n}. Kolmesta kierroksesta alkaen valmentaja tunnistaa, missä lyöntejä menetetään eniten.`, action: { label: 'Kirjaa kierros', do: { type: 'open', route: '#/kehitys/kierrokset' } }, priority: 30 });
  }

  // 9. Uni
  const wk = d.checkins.filter(c => diffDays(ref, c.date) < 7);
  if (wk.length >= 4) {
    const sl = mean(wk.map(c => c.sleepH));
    if (sl < 6.5) out.push({ id: 'sleep', tone: 'warn', evidence: 'todettu', title: 'Unta liian vähän', body: `Keskimäärin ${fmt(sl, 1)} h viimeisen viikon aikana. Uni on motorisen oppimisen ja palautumisen perusta – tämä vaikuttaa harjoittelun hyötyyn enemmän kuin lisätunti rangella.`, priority: 62 });
  }

  // 10. Swing Lab -ehdotukset
  const labDays = new Set(d.shots.filter(s => s.hypothesisId && !s.excluded).map(s => s.date));
  if (labDays.size === 0) out.push({ id: 'lab-start', tone: 'info', evidence: 'hypoteesi', title: 'Swing Lab: aloita vertailutesti', body: 'Testaa normaalia lyöntiäsi (A) vs. Hoganin yhteys (B) – 10–20 palloa per tekniikka vuorottelevin lohkoin. Vasta data kertoo, toimiiko ajatus juuri sinulla.', action: { label: 'Avaa Swing Lab', do: { type: 'open', route: '#/lab' } }, priority: 35 });
  else if (labDays.size === 1) out.push({ id: 'lab-repeat', tone: 'info', evidence: 'hypoteesi', title: 'Toista Swing Lab -testi toisena päivänä', body: 'Yhden päivän ero voi olla sattumaa. Toistettavuus usean päivän yli on ratkaiseva kriteeri.', action: { label: 'Avaa Swing Lab', do: { type: 'open', route: '#/lab' } }, priority: 33 });

  // 11. Varmuuskopio
  const lb = d.settings.lastBackupAt;
  const dataCount = d.workouts.length + d.rounds.length + d.shots.length;
  if (dataCount > 0 && (!lb || diffDays(ref, lb.slice(0, 10)) > d.settings.backupReminderDays)) out.push({ id: 'backup', tone: 'warn', evidence: 'todettu', title: 'Tee varmuuskopio', body: lb ? `Edellinen varmuuskopio ${diffDays(ref, lb.slice(0, 10))} päivää sitten.` : 'Varmuuskopiota ei ole vielä tehty. Tiedot ovat vain tällä laitteella.', action: { label: 'Varmuuskopioi nyt', do: { type: 'backup' } }, priority: 45 });

  // 12. Tavoitteet
  for (const g of d.goals.filter(g => g.status === 'active' && g.deadline && g.deadline < ref)) {
    out.push({ id: `goal-${g.id}`, tone: 'info', evidence: 'tavoite', title: `Tavoitteen määräaika ohi: ${g.title}`, body: 'Arvioi tavoite: saavutettu, siirretään vai muutetaan? Tavoitteen muuttaminen datan perusteella on järkevää, ei epäonnistumista.', action: { label: 'Tavoitteet', do: { type: 'open', route: '#/valmentaja/tavoitteet' } }, priority: 38 });
  }

  return out.sort((a, b) => b.priority - a.priority);
}

/** Päivän tiivistetty valmentajan viesti */
export function dailyBrief(d: AppData, ref = today()): string {
  const ph = phaseFor(d.profile, ref);
  const sessions = d.plan.filter(s => s.date === ref && s.status === 'planned');
  const r = readinessToday(d, ref);
  if (d.profile.restDays.includes((new Date().getDay() + 6) % 7) && !sessions.length) return 'Lepopäivä. Kehitys tapahtuu palautuessa – kevyt kävely ja hyvä uni riittävät.';
  if (!sessions.length) return `${ph.label}. Ei suunniteltua harjoitusta tälle päivälle.`;
  const main = sessions[0];
  const first = main.blocks.find(b => b.priority === 1);
  const fd = first ? drill(first.drillId) : undefined;
  let s = `${ph.label} · ${ph.block}. Tärkein tänään: ${(main.focus.charAt(0).toLowerCase() + main.focus.slice(1)).replace(/\.+$/, "")}.`;
  if (fd) s += ` Pääharjoite: ${fd.name.replace(/\.+$/, "")}.`;
  if (r && r.level !== 'normal') s += ` Valmiusarvion perusteella: ${r.title.toLowerCase()}.`;
  return s;
}

export { clean };
