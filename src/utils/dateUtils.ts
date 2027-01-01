/**
 * Date helpers formatted for Swedish locale and YYYY-MM-DD storage keys.
 */

export function toLocalDateStr(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return toLocalDateStr(dt);
}

export function getTodayDateStr(): string {
  return toLocalDateStr(new Date());
}

export function getTomorrowDateStr(): string {
  return addDays(getTodayDateStr(), 1);
}

export function getDayAfterTomorrowDateStr(): string {
  return addDays(getTodayDateStr(), 2);
}

export function formatSwedishDate(dateStr: string, locale = 'sv-SE'): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(dt);
}

export function formatSwedishDateLong(dateStr: string, locale = 'sv-SE'): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(dt);
}

export function getISOWeek(date: Date): number {
  const tmp = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = tmp.getUTCDay() || 7;
  tmp.setUTCDate(tmp.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(tmp.getUTCFullYear(), 0, 1));
  return Math.ceil((((tmp.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
}

export function getMonthKey(dateStr: string): string {
  return dateStr.slice(0, 7); // YYYY-MM
}

export function formatMonthSwedish(monthKey: string, locale = 'sv-SE'): string {
  const [y, m] = monthKey.split('-').map(Number);
  const dt = new Date(y, m - 1, 1);
  const formatted = new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
  }).format(dt);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export interface WeekDayInfo {
  dateStr: string;
  dayShort: string;
  dateLabel: string;
  isPast: boolean;
  isToday: boolean;
}

/**
 * Returns Mon–Fri for the week at `weekOffset` (0 = current week, 1 = next week).
 */
export function getWeekDays(weekOffset: number, locale = 'sv-SE'): {
  weekNumber: number;
  days: WeekDayInfo[];
} {
  const now = new Date();
  const todayStr = toLocalDateStr(now);
  const dayOfWeek = now.getDay(); // 0=Sun, 1=Mon...
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;

  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diffToMonday + weekOffset * 7);
  const weekNumber = getISOWeek(monday);

  const days: WeekDayInfo[] = Array.from({ length: 5 }, (_, idx) => {
    const dt = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + idx);
    const dateStr = toLocalDateStr(dt);
    const dateLabel = `${dt.getDate()}/${dt.getMonth() + 1}`;
    const rawDay = new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(dt);
    const dayShort = rawDay.charAt(0).toUpperCase() + rawDay.slice(1).replace(/\.$/, '');
    return {
      dateStr,
      dayShort,
      dateLabel,
      isPast: dateStr < todayStr,
      isToday: dateStr === todayStr,
    };
  });

  return { weekNumber, days };
}

export const COMMON_TIMEZONES: { value: string; label: string }[] = [
  { value: 'Europe/Stockholm', label: 'Europe/Stockholm (CET/CEST)' },
  { value: 'Europe/Berlin', label: 'Europe/Berlin (CET/CEST)' },
  { value: 'Europe/Paris', label: 'Europe/Paris (CET/CEST)' },
  { value: 'Europe/London', label: 'Europe/London (GMT/BST)' },
  { value: 'UTC', label: 'UTC' },
  { value: 'America/New_York', label: 'America/New_York (EST/EDT)' },
];

/**
 * Returns the current hour (0-23) and formatted HH:MM time in the given IANA timezone.
 */
export function getSiteLocalTime(timezone: string): { hour: number; formatted: string } {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);
    const hourPart = parts.find((p) => p.type === 'hour')?.value ?? '00';
    const minutePart = parts.find((p) => p.type === 'minute')?.value ?? '00';
    const hour = Number(hourPart);
    return { hour: Number.isNaN(hour) ? 0 : hour, formatted: `${hourPart}:${minutePart}` };
  } catch {
    const now = new Date();
    const h = now.getHours();
    const m = String(now.getMinutes()).padStart(2, '0');
    return { hour: h, formatted: `${String(h).padStart(2, '0')}:${m}` };
  }
}

/**
 * Returns true if the booking is for today and current site local time is >= 07:00.
 */
export function isPastCancelCutoff(bookingDate: string, siteTimezone: string): boolean {
  const today = getTodayDateStr();
  if (bookingDate < today) return true;
  if (bookingDate > today) return false;
  const { hour } = getSiteLocalTime(siteTimezone);
  return hour >= 7;
}
