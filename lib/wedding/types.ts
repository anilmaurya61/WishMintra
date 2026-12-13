export const SCHEMA_VERSION = 1;

export const TEMPLATE_IDS = [
  "royal-wedding",
  "traditional-hindu",
  "minimal-elegant",
  "floral-wedding",
  "modern-wedding",
  "royal-palace",
] as const;

export type TemplateId = (typeof TEMPLATE_IDS)[number];

export const EVENT_KINDS = ["haldi", "mehendi", "sangeet", "reception"] as const;

export type EventKind = (typeof EVENT_KINDS)[number];

export type WeddingLanguage = "hi" | "en";

export type WeddingEvent = {
  kind: EventKind;
  date: string;
  time: string;
};

export type WeddingVenue = {
  name: string;
  address: string;
  city: string;
  mapsUrl?: string;
};

export type WeddingInvitation = {
  v: typeof SCHEMA_VERSION;
  bride: string;
  groom: string;
  brideParents?: string;
  groomParents?: string;
  date: string;
  time: string;
  events: WeddingEvent[];
  venue: WeddingVenue;
  message: string;
  familyMessage?: string;
  language: WeddingLanguage;
  template: TemplateId;
};

export type ValidationErrors = Record<string, string>;

export type ValidationResult = {
  ok: boolean;
  errors: ValidationErrors;
  value: WeddingInvitation;
};

export type DecodeResult =
  | { ok: true; invitation: WeddingInvitation }
  | { ok: false; reason: "empty" | "too-long" | "corrupt" };
