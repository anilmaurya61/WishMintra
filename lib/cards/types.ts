export const CARD_SCHEMA_VERSION = 1;

export const OCCASION_IDS = [
  "birthday",
  "anniversary",
  "baby-shower",
  "housewarming",
  "diwali",
  "holi",
  "graduation",
  "congratulations",
  "thank-you",
  "retirement",
] as const;

export type CardOccasion = (typeof OCCASION_IDS)[number];

export const CARD_TEMPLATE_IDS = [
  "confetti-pop",
  "balloon-fiesta",
  "golden-hour",
  "pastel-party",
  "rose-gold",
  "timeless-ivory",
  "candlelight",
  "little-cloud",
  "soft-blossom",
  "griha-pravesh",
  "warm-threshold",
  "new-horizons",
  "diya-glow",
  "rangoli-night",
  "golden-lamps",
  "gulal-splash",
  "rang-barsaat",
  "laurel-day",
  "black-gold",
  "confetti-cheer",
  "bold-hooray",
  "heartfelt-note",
  "garden-gratitude",
  "golden-years",
  "next-chapter",
] as const;

export type CardTemplateId = (typeof CARD_TEMPLATE_IDS)[number];

export type CardLanguage = "hi" | "en";

export type GreetingCard = {
  v: typeof CARD_SCHEMA_VERSION;
  occasion: CardOccasion;
  template: CardTemplateId;
  to: string;
  from: string;
  heading: string;
  message: string;
  date: string;
  venue: string;
  language: CardLanguage;
};

export type CardValidationErrors = Record<string, string>;

export type CardValidationResult = {
  ok: boolean;
  errors: CardValidationErrors;
  value: GreetingCard;
};

export type CardDecodeResult =
  | { ok: true; card: GreetingCard }
  | { ok: false; reason: "empty" | "too-long" | "corrupt" };
