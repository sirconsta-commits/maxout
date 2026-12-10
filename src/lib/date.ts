/** Päivämääräapurit. Kaikki ISO-päivät (YYYY-MM-DD) ovat paikallista aikaa. Viikko alkaa maanantaista. */

export function toISO(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function fromISO(s: string): Date {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1, 12, 0, 0, 0);
}

export function today(): string {
  return toISO(new Date());
}

export function addDays(iso: string, n: number): string {
  const d = fromISO(iso);
  d.setDate(d.getDate() + n);
  return toISO(d);
}

/** 0 = maanantai … 6 = sunnuntai */
export function weekday(iso: string): number {
  return (fromISO(iso).getDay() + 6) % 7;
}

export function mondayOf(iso: string): string {
  return addDays(iso, -weekday(iso));
}

export function diffDays(a: string, b: string): number {
  return Math.round((fromISO(a).getTime() - fromISO(b).getTime()) / 86400000);
}

/** ISO-viikkonumero */
export function isoWeek(iso: string): { year: number; week: number } {
  const d = fromISO(iso);
  const target = new Date(d.valueOf());
  const dayNr = (d.getDay() + 6) % 7;
  target.setDate(target.getDate() - dayNr + 3);
  const firstThursday = new Date(target.getFullYear(), 0, 4);
  const week = 1 + Math.round(((target.getTime() - firstThursday.getTime()) / 86400000 - 3 + ((firstThursday.getDay() + 6) % 7)) / 7);
  return { year: target.getFullYear(), week };
}

export function weekKey(iso: string): string {
  const { year, week } = isoWeek(iso);
  return `${year}-W${String(week).padStart(2, '0')}`;
}

export function weekDates(monday: string): string[] {
  return Array.from({ length: 7 }, (_, i) => addDays(monday, i));
}

export const WEEKDAYS_SHORT = ['ma', 'ti', 'ke', 'to', 'pe', 'la', 'su'];
export const WEEKDAYS_LONG = ['maanantai', 'tiistai', 'keskiviikko', 'torstai', 'perjantai', 'lauantai', 'sunnuntai'];
export const MONTHS = ['tammikuu', 'helmikuu', 'maaliskuu', 'huhtikuu', 'toukokuu', 'kesäkuu', 'heinäkuu', 'elokuu', 'syyskuu', 'lokakuu', 'marraskuu', 'joulukuu'];

export function fmtDate(iso: string, opts: { weekday?: boolean; year?: boolean } = {}): string {
  const d = fromISO(iso);
  const base = `${d.getDate()}.${d.getMonth() + 1}.${opts.year ? d.getFullYear() : ''}`;
  return opts.weekday ? `${WEEKDAYS_SHORT[weekday(iso)]} ${base}` : base;
}

export function fmtLongDate(iso: string): string {
  const d = fromISO(iso);
  const wd = WEEKDAYS_LONG[weekday(iso)];
  return `${wd.charAt(0).toUpperCase() + wd.slice(1)} ${d.getDate()}.${d.getMonth() + 1}.`;
}

export function relDay(iso: string, ref = today()): string {
  const n = diffDays(iso, ref);
  if (n === 0) return 'Tänään';
  if (n === 1) return 'Huomenna';
  if (n === -1) return 'Eilen';
  if (n > 1 && n < 7) return WEEKDAYS_LONG[weekday(iso)].replace(/^./, c => c.toUpperCase());
  return fmtDate(iso, { weekday: true });
}

/** Suomen golfkausi: touko–loka = kausi, marras–huhti = talvi */
export function seasonFor(iso: string): 'winter' | 'season' {
  const m = fromISO(iso).getMonth() + 1;
  return m >= 5 && m <= 10 ? 'season' : 'winter';
}

export function fmtMin(min: number): string {
  if (!isFinite(min)) return '–';
  const h = Math.floor(min / 60);
  const m = Math.round(min % 60);
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} h`;
  return `${h} h ${m} min`;
}

export function fmtClock(sec: number): string {
  const s = Math.max(0, Math.round(sec));
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, '0')}`;
}
