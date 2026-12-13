export const partySizes = [1, 2, 3, 4, 5, 6, 7, 8] as const;
export const serviceTimes = ['18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'] as const;

const timeZone = 'Asia/Kolkata';
const dateFormat = new Intl.DateTimeFormat('sv-SE', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' });
const clockFormat = new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const longDateFormat = new Intl.DateTimeFormat('en-IN', { dateStyle: 'long', timeZone: 'UTC' });

export function restaurantClock(now = new Date()) {
  const date = dateFormat.format(now);
  const limit = new Date(`${date}T00:00:00Z`);
  limit.setUTCDate(limit.getUTCDate() + 90);
  return { date, time: clockFormat.format(now), max: limit.toISOString().slice(0, 10) };
}

export function serviceDay(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const day = new Date(`${date}T00:00:00Z`);
  if (!Number.isFinite(day.getTime()) || day.toISOString().slice(0, 10) !== date) return null;
  return day.getUTCDay();
}

export function formatTime(time: string) {
  const [hour, minute] = time.split(':');
  return `${Number(hour) - 12}:${minute} pm`;
}

export function formatDate(date: string) {
  return longDateFormat.format(new Date(`${date}T00:00:00Z`));
}

export function allowedTimes(date: string, now = restaurantClock()) {
  const day = serviceDay(date);
  if (day === 1) return [];
  const lateService = day === 0 || day === 5 || day === 6;
  return serviceTimes.filter((time) => (lateService || time !== '22:00') && (date !== now.date || time > now.time));
}

export function validateDate(date: string, now = restaurantClock()) {
  if (serviceDay(date) === null) return 'Choose a valid date.';
  if (date < now.date) return 'Choose today or a future date in Mumbai.';
  if (date > now.max) return 'Choose a date within the next 90 days.';
  if (serviceDay(date) === 1) return 'The dining room is closed on Mondays.';
  if (allowedTimes(date, now).length === 0) return 'Today’s dinner service has ended. Choose a future date.';
  return undefined;
}
