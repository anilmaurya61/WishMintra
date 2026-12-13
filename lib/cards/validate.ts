import {
  CARD_SCHEMA_VERSION,
  OCCASION_IDS,
  type CardLanguage,
  type CardOccasion,
  type CardTemplateId,
  type CardValidationErrors,
  type CardValidationResult,
  type GreetingCard,
} from "./types";
import { getOccasion } from "./occasions";
import { CARD_TEMPLATES, firstTemplateFor } from "./templates";
import { isValidDate } from "../wedding/validate";

export const CARD_LIMITS = {
  to: 60,
  from: 60,
  heading: 90,
  message: 320,
  date: 10,
  time: 5,
  venue: 140,
};

function str(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function asOccasion(value: unknown): CardOccasion {
  return OCCASION_IDS.includes(value as CardOccasion) ? (value as CardOccasion) : "birthday";
}

function asLanguage(value: unknown): CardLanguage {
  return value === "hi" ? "hi" : "en";
}

function asTemplate(value: unknown, occasion: CardOccasion): CardTemplateId {
  const template = CARD_TEMPLATES.find((item) => item.id === value);
  if (template && template.occasion === occasion) return template.id;
  return firstTemplateFor(occasion);
}

export function validateCard(input: Partial<GreetingCard>): CardValidationResult {
  const errors: CardValidationErrors = {};
  const occasion = asOccasion(input.occasion);
  const meta = getOccasion(occasion);
  const language = asLanguage(input.language);

  const to = str(input.to, CARD_LIMITS.to);
  const from = str(input.from, CARD_LIMITS.from);
  const heading = str(input.heading, CARD_LIMITS.heading) || meta.heading[language];
  const message = str(input.message, CARD_LIMITS.message) || meta.message[language];
  const date = str(input.date, CARD_LIMITS.date);
  const venue = str(input.venue, CARD_LIMITS.venue);

  if (date && !isValidDate(date)) errors.date = "Enter a real calendar date.";

  const value: GreetingCard = {
    v: CARD_SCHEMA_VERSION,
    occasion,
    template: asTemplate(input.template, occasion),
    to,
    from,
    heading,
    message,
    date,
    venue,
    language,
  };

  return { ok: Object.keys(errors).length === 0, errors, value };
}

const STEP_FIELDS: Record<number, string[]> = {
  1: [],
  2: ["heading", "message", "to", "from"],
  3: ["date", "venue"],
  4: [],
};

export function validateCardStep(step: number, input: Partial<GreetingCard>): CardValidationErrors {
  const result = validateCard(input);
  const out: CardValidationErrors = {};
  for (const key of STEP_FIELDS[step] ?? []) {
    if (result.errors[key]) out[key] = result.errors[key];
  }
  return out;
}

