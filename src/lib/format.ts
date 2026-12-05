import { APP_ZONE } from "@/lib/constants";

export function dayKey(value: Date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: APP_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(value);
}

export function todayKey() {
  return dayKey(new Date());
}

export function formatDate(value: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: APP_ZONE,
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(value);
}

export function formatDateTime(value: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: APP_ZONE,
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(value);
}

export function parseDay(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const year = Number(value.slice(0, 4));
  if (year < 2000 || year > 2100) return null;
  const date = new Date(`${value}T12:00:00+06:00`);
  if (Number.isNaN(date.getTime())) return null;
  if (dayKey(date) !== value) return null;
  return date;
}

export function money(cents: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
}

export function readFeatures(value: string) {
  try {
    const parsed = JSON.parse(value) as unknown;
    if (Array.isArray(parsed)) return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return value
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
  }
  return [];
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

export function safeNextPath(value: string, fallback: string) {
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\") || value.includes("://")) return fallback;
  if (value.startsWith("/desk") || value.startsWith("/admin")) return value;
  return fallback;
}

export function yesNo(value: boolean) {
  return value ? "yes" : "no";
}

export function roomLabel(room: string) {
  if (!room) return "";
  return room.charAt(0).toUpperCase() + room.slice(1);
}
