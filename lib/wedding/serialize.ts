import {
  DEFAULT_KEEPSAKE_FORMAT,
  EVENT_KINDS,
  KEEPSAKE_FORMATS,
  SCHEMA_VERSION,
  TEMPLATE_IDS,
  type DecodeResult,
  type EventKind,
  type KeepsakeFormat,
  type WeddingEvent,
  type WeddingInvitation,
} from "./types";
import { validateInvitation } from "./validate";

export const SOFT_LIMIT = 1200;
export const HARD_LIMIT = 1800;

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

const LOOKUP: Record<string, number> = {};
for (let i = 0; i < ALPHABET.length; i += 1) LOOKUP[ALPHABET[i]] = i;

function encodeBytes(bytes: Uint8Array): string {
  let out = "";
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i];
    const b1 = i + 1 < bytes.length ? bytes[i + 1] : undefined;
    const b2 = i + 2 < bytes.length ? bytes[i + 2] : undefined;
    out += ALPHABET[b0 >> 2];
    out += ALPHABET[((b0 & 3) << 4) | ((b1 ?? 0) >> 4)];
    if (b1 === undefined) break;
    out += ALPHABET[((b1 & 15) << 2) | ((b2 ?? 0) >> 6)];
    if (b2 === undefined) break;
    out += ALPHABET[b2 & 63];
  }
  return out;
}

function decodeBytes(text: string): Uint8Array {
  const out: number[] = [];
  let buffer = 0;
  let bits = 0;
  for (const char of text) {
    const value = LOOKUP[char];
    if (value === undefined) throw new Error("Invalid URL character");
    buffer = (buffer << 6) | value;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out.push((buffer >> bits) & 0xff);
    }
  }
  return Uint8Array.from(out);
}

/** Compact, ordered payload. Empty optional fields are dropped from the tail. */
function toPayload(invitation: WeddingInvitation): unknown[] {
  const payload: unknown[] = [
    SCHEMA_VERSION,
    invitation.bride,
    invitation.groom,
    invitation.date,
    invitation.time,
    invitation.venue.name,
    invitation.venue.address,
    invitation.venue.city,
    invitation.venue.mapsUrl ?? "",
    invitation.message,
    invitation.familyMessage ?? "",
    invitation.language === "hi" ? 1 : 0,
    Math.max(0, TEMPLATE_IDS.indexOf(invitation.template)),
    invitation.brideParents ?? "",
    invitation.groomParents ?? "",
  ];
  for (const event of invitation.events) {
    payload.push(EVENT_KINDS.indexOf(event.kind), event.date, event.time);
  }
  // The keepsake format is always the last value. Old links have no such
  // trailing number, which is exactly how the decoder tells them apart.
  payload.push(Math.max(0, KEEPSAKE_FORMATS.indexOf(invitation.format ?? DEFAULT_KEEPSAKE_FORMAT)));
  return payload;
}

export function encodeInvitation(invitation: WeddingInvitation): string {
  const json = JSON.stringify(toPayload(invitation));
  return encodeBytes(new TextEncoder().encode(json));
}

function text(value: unknown, max = 240): string {
  return typeof value === "string" ? value.slice(0, max) : "";
}

export function deserialize(slug: string): DecodeResult {
  if (!slug) return { ok: false, reason: "empty" };
  if (slug.length > HARD_LIMIT) return { ok: false, reason: "too-long" };

  let payload: unknown;
  try {
    const bytes = decodeBytes(slug);
    payload = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return { ok: false, reason: "corrupt" };
  }

  if (!Array.isArray(payload) || payload.length < 8) return { ok: false, reason: "corrupt" };
  if (payload[0] !== SCHEMA_VERSION) return { ok: false, reason: "corrupt" };

  const rawLast = payload[payload.length - 1];
  const hasFormat =
    payload.length >= 16 &&
    (payload.length - 16) % 3 === 0 &&
    typeof rawLast === "number" &&
    Number.isInteger(rawLast) &&
    rawLast >= 0 &&
    rawLast < KEEPSAKE_FORMATS.length;
  const format: KeepsakeFormat = hasFormat ? KEEPSAKE_FORMATS[rawLast as number] : DEFAULT_KEEPSAKE_FORMAT;

  const events: WeddingEvent[] = [];
  for (let i = 15; i + 2 < payload.length; i += 3) {
    const kindIndex = Number(payload[i]);
    if (!Number.isInteger(kindIndex) || kindIndex < 0 || kindIndex >= EVENT_KINDS.length) continue;
    events.push({
      kind: EVENT_KINDS[kindIndex] as EventKind,
      date: text(payload[i + 1], 10),
      time: text(payload[i + 2], 5),
    });
  }

  const result = validateInvitation({
    bride: text(payload[1], 60),
    groom: text(payload[2], 60),
    date: text(payload[3], 10),
    time: text(payload[4], 5),
    venue: {
      name: text(payload[5], 90),
      address: text(payload[6], 180),
      city: text(payload[7], 60),
      mapsUrl: text(payload[8], 500),
    },
    message: text(payload[9], 240),
    familyMessage: text(payload[10], 200),
    language: payload[11] === 1 ? "hi" : "en",
    template: TEMPLATE_IDS[Number(payload[12])] ?? "royal-wedding",
    brideParents: text(payload[13], 80),
    groomParents: text(payload[14], 80),
    events,
    format,
  });

  if (!result.ok) return { ok: false, reason: "corrupt" };
  return { ok: true, invitation: result.value };
}

/**
 * Single entry point for the invite page. A database can later be read here
 * first, with the slug as a fallback, without touching the page or components.
 */
export function loadInvitation(slug: string): WeddingInvitation | null {
  const decoded = deserialize(slug);
  return decoded.ok ? decoded.invitation : null;
}
