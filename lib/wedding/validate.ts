import {
  DEFAULT_KEEPSAKE_FORMAT,
  EVENT_KINDS,
  KEEPSAKE_FORMATS,
  SCHEMA_VERSION,
  TEMPLATE_IDS,
  type EventKind,
  type KeepsakeFormat,
  type TemplateId,
  type ValidationErrors,
  type ValidationResult,
  type WeddingEvent,
  type WeddingInvitation,
  type WeddingLanguage,
} from "./types";
import { defaultMessage } from "./defaults";

export const LIMITS = {
  name: 60,
  parents: 80,
  venue: 90,
  address: 180,
  city: 60,
  message: 240,
  family: 200,
  events: 4,
};

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

export function todayISO(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function isValidDate(value: string): boolean {
  if (!DATE_RE.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  if (m < 1 || m > 12 || d < 1 || d > 31) return false;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

export function isValidTime(value: string): boolean {
  return TIME_RE.test(value);
}

export function isValidMapsUrl(value: string): boolean {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && /(^|\.)(google\.[a-z.]+|goo\.gl|maps\.app\.goo\.gl)$/i.test(url.hostname);
  } catch {
    return false;
  }
}

function str(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function asTemplate(value: unknown): TemplateId {
  return TEMPLATE_IDS.includes(value as TemplateId) ? (value as TemplateId) : "royal-wedding";
}

function asLanguage(value: unknown): WeddingLanguage {
  return value === "hi" ? "hi" : "en";
}

export function asKeepsakeFormat(value: unknown): KeepsakeFormat {
  return KEEPSAKE_FORMATS.includes(value as KeepsakeFormat) ? (value as KeepsakeFormat) : DEFAULT_KEEPSAKE_FORMAT;
}

function normalizeEvents(raw: unknown, weddingDate: string, errors: ValidationErrors): WeddingEvent[] {
  if (!Array.isArray(raw)) return [];
  const out: WeddingEvent[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const e = item as Partial<WeddingEvent>;
    const kind = EVENT_KINDS.includes(e.kind as EventKind) ? (e.kind as EventKind) : null;
    const date = str(e.date, 10);
    const time = str(e.time, 5);
    if (!kind || !isValidDate(date) || !isValidTime(time)) {
      errors.events = "Each event needs a valid date and time.";
      continue;
    }
    if (weddingDate && date > weddingDate) {
      errors.events = "Event dates must be on or before the wedding date.";
      continue;
    }
    out.push({ kind, date, time });
  }
  if (out.length > LIMITS.events) {
    errors.events = `Add up to ${LIMITS.events} events.`;
    return out.slice(0, LIMITS.events);
  }
  return out;
}

export function validateInvitation(input: Partial<WeddingInvitation>, now: Date = new Date()): ValidationResult {
  const errors: ValidationErrors = {};
  const today = todayISO(now);

  const bride = str(input.bride, LIMITS.name);
  const groom = str(input.groom, LIMITS.name);
  const date = str(input.date, 10);
  const time = str(input.time, 5);
  const language = asLanguage(input.language);
  const venue = {
    name: str(input.venue?.name, LIMITS.venue),
    address: str(input.venue?.address, LIMITS.address),
    city: str(input.venue?.city, LIMITS.city),
    mapsUrl: str(input.venue?.mapsUrl, 500),
  };

  if (!bride) errors.bride = "Bride's name is required.";
  if (!groom) errors.groom = "Groom's name is required.";
  if (!date) errors.date = "Wedding date is required.";
  else if (!isValidDate(date)) errors.date = "Enter a real calendar date.";
  else if (date < today) errors.date = "Wedding date cannot be in the past.";
  if (!time) errors.time = "Wedding time is required.";
  else if (!isValidTime(time)) errors.time = "Enter a valid time.";
  if (!venue.name) errors.venueName = "Venue name is required.";
  if (!venue.address) errors.venueAddress = "Full address is required.";
  if (!venue.city) errors.city = "City is required.";
  if (venue.mapsUrl && !isValidMapsUrl(venue.mapsUrl)) {
    errors.mapsUrl = "Use a secure https Google Maps link.";
    venue.mapsUrl = "";
  }

  const message = str(input.message, LIMITS.message) || defaultMessage(language);
  const familyMessage = str(input.familyMessage, LIMITS.family);
  const events = normalizeEvents(input.events, isValidDate(date) ? date : "", errors);

  const value: WeddingInvitation = {
    v: SCHEMA_VERSION,
    bride,
    groom,
    brideParents: str(input.brideParents, LIMITS.parents),
    groomParents: str(input.groomParents, LIMITS.parents),
    date,
    time,
    events,
    venue,
    message,
    familyMessage,
    language,
    template: asTemplate(input.template),
    format: asKeepsakeFormat(input.format),
  };

  return { ok: Object.keys(errors).length === 0, errors, value };
}

const STEP_FIELDS: Record<number, string[]> = {
  1: ["bride", "groom"],
  2: ["date", "time", "events"],
  3: ["venueName", "venueAddress", "city", "mapsUrl"],
  4: ["message", "familyMessage"],
  5: [],
  6: [],
  7: [],
};

export function validateStep(step: number, input: Partial<WeddingInvitation>): ValidationErrors {
  const result = validateInvitation(input);
  const keys = STEP_FIELDS[step] ?? [];
  const out: ValidationErrors = {};
  for (const key of keys) {
    if (result.errors[key]) out[key] = result.errors[key];
  }
  return out;
}
