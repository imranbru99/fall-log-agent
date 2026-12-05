import { APP_ZONE } from "@/lib/constants";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function parseMonth(value: string | undefined) {
  const match = /^(\d{4})-(\d{2})$/.exec(value ?? "");
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    if (year >= 2000 && year <= 2100 && month >= 1 && month <= 12) return { year, month };
  }
  const key = new Intl.DateTimeFormat("en-CA", { timeZone: APP_ZONE, year: "numeric", month: "2-digit" }).format(new Date());
  const [year, month] = key.split("-").map(Number);
  return { year, month };
}

export function shiftMonth(year: number, month: number, delta: number) {
  const index = year * 12 + (month - 1) + delta;
  const nextYear = Math.floor(index / 12);
  const nextMonth = (index % 12) + 1;
  return { year: nextYear, month: nextMonth };
}

export function monthParam(year: number, month: number) {
  return `${year}-${String(month).padStart(2, "0")}`;
}

export function monthLabel(year: number, month: number) {
  return new Intl.DateTimeFormat("en-US", { timeZone: APP_ZONE, month: "long", year: "numeric" }).format(
    new Date(`${monthParam(year, month)}-01T12:00:00+06:00`),
  );
}

export function buildCalendar(year: number, month: number) {
  const stamp = `${monthParam(year, month)}-01T12:00:00+06:00`;
  const weekday = new Intl.DateTimeFormat("en-US", { timeZone: APP_ZONE, weekday: "short" }).format(new Date(stamp));
  const pad = Math.max(0, WEEKDAYS.indexOf(weekday));
  const count = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells: Array<{ day: number | null; key: string }> = [];
  for (let i = 0; i < pad; i += 1) cells.push({ day: null, key: `pad-${year}-${month}-${i}` });
  for (let day = 1; day <= count; day += 1) {
    const key = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    cells.push({ day, key });
  }
  return cells;
}

export { WEEKDAYS };
