import { DateTime } from "luxon";

export function toISO(date: Date): string {
  return DateTime.fromJSDate(date).toISODate() ?? date.toISOString();
}

export function fromISO(s: string): DateTime {
  return DateTime.fromISO(s);
}

export function formatDob(iso: string): string {
  return DateTime.fromISO(iso).toFormat("MMM d, yyyy");
}

export function age(iso: string): number {
  return Math.floor(DateTime.fromISO(iso).diffNow("years").years * -1);
}
