import {
  CARD_SCHEMA_VERSION,
  CARD_TEMPLATE_IDS,
  OCCASION_IDS,
  type CardDecodeResult,
  type CardOccasion,
  type CardTemplateId,
  type GreetingCard,
} from "./types";
import { validateCard } from "./validate";

/** Greeting cards carry less data than wedding invitations, but Hindi text is three bytes a character. */
export const CARD_SOFT_LIMIT = 1200;
export const CARD_HARD_LIMIT = 1800;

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

function toPayload(card: GreetingCard): unknown[] {
  const payload: unknown[] = [
    CARD_SCHEMA_VERSION,
    OCCASION_IDS.indexOf(card.occasion),
    CARD_TEMPLATE_IDS.indexOf(card.template),
    card.to,
    card.from,
    card.heading,
    card.message,
    card.date,
    card.venue,
    card.language === "hi" ? 1 : 0,
  ];
  while (payload.length > 7 && payload[payload.length - 1] === "") payload.pop();
  return payload;
}

export function encodeCard(card: GreetingCard): string {
  return encodeBytes(new TextEncoder().encode(JSON.stringify(toPayload(card))));
}

function text(value: unknown, max = 400): string {
  return typeof value === "string" ? value.slice(0, max) : "";
}

export function decodeCard(slug: string): CardDecodeResult {
  if (!slug) return { ok: false, reason: "empty" };
  if (slug.length > CARD_HARD_LIMIT) return { ok: false, reason: "too-long" };

  let payload: unknown;
  try {
    payload = JSON.parse(new TextDecoder().decode(decodeBytes(slug)));
  } catch {
    return { ok: false, reason: "corrupt" };
  }

  if (!Array.isArray(payload) || payload.length < 7) return { ok: false, reason: "corrupt" };
  if (payload[0] !== CARD_SCHEMA_VERSION) return { ok: false, reason: "corrupt" };

  const occasionIndex = Number(payload[1]);
  if (!Number.isInteger(occasionIndex) || occasionIndex < 0 || occasionIndex >= OCCASION_IDS.length) {
    return { ok: false, reason: "corrupt" };
  }
  const templateIndex = Number(payload[2]);
  if (!Number.isInteger(templateIndex) || templateIndex < 0 || templateIndex >= CARD_TEMPLATE_IDS.length) {
    return { ok: false, reason: "corrupt" };
  }

  const result = validateCard({
    occasion: OCCASION_IDS[occasionIndex] as CardOccasion,
    template: CARD_TEMPLATE_IDS[templateIndex] as CardTemplateId,
    to: text(payload[3], 60),
    from: text(payload[4], 60),
    heading: text(payload[5], 90),
    message: text(payload[6], 320),
    date: text(payload[7], 10),
    venue: text(payload[8], 140),
    language: payload[9] === 1 ? "hi" : "en",
  });

  if (!result.ok) return { ok: false, reason: "corrupt" };
  return { ok: true, card: result.value };
}

/** Single entry point for the card page. Swap in a database lookup here later. */
export function loadCard(slug: string): GreetingCard | null {
  const decoded = decodeCard(slug);
  return decoded.ok ? decoded.card : null;
}
