import { SCHEMA_VERSION, type WeddingInvitation, type WeddingLanguage } from "./types";

export const MESSAGES: Record<WeddingLanguage, string> = {
  en: "Together with our families, we invite you to share the joy of our wedding.",
  hi: "अपने परिवारों के साथ, हम आपको अपने विवाह के शुभ अवसर पर आमंत्रित करते हैं।",
};

export function defaultMessage(language: WeddingLanguage): string {
  return MESSAGES[language];
}

export function emptyInvitation(): WeddingInvitation {
  return {
    v: SCHEMA_VERSION,
    bride: "",
    groom: "",
    brideParents: "",
    groomParents: "",
    date: "",
    time: "",
    events: [],
    venue: { name: "", address: "", city: "", mapsUrl: "" },
    message: MESSAGES.en,
    familyMessage: "",
    language: "en",
    template: "royal-wedding",
    format: "gate-fold",
  };
}

/** Compact version for hero previews: no extra events, no family note. */
export const HERO_SAMPLE: WeddingInvitation = {
  v: SCHEMA_VERSION,
  bride: "Aarohi",
  groom: "Rohan",
  brideParents: "",
  groomParents: "",
  date: "2027-02-14",
  time: "19:00",
  events: [],
  venue: { name: "The Leela Palace", address: "Chanakyapuri", city: "New Delhi", mapsUrl: "" },
  message: "Together with our families, we invite you to celebrate the beginning of our forever.",
  familyMessage: "",
  language: "en",
  template: "royal-wedding",
  format: "gate-fold",
};

export const SAMPLE_INVITATION: WeddingInvitation = {
  v: SCHEMA_VERSION,
  bride: "Aarohi",
  groom: "Rohan",
  brideParents: "Mr. Anil & Mrs. Sunita Sharma",
  groomParents: "Mr. Vikram & Mrs. Kavita Mehta",
  date: "2027-02-14",
  time: "19:00",
  events: [
    { kind: "haldi", date: "2027-02-12", time: "10:00" },
    { kind: "mehendi", date: "2027-02-13", time: "16:00" },
    { kind: "reception", date: "2027-02-14", time: "20:30" },
  ],
  venue: { name: "The Leela Palace", address: "Diplomatic Enclave, Chanakyapuri", city: "New Delhi", mapsUrl: "" },
  message: "Together with our families, we invite you to celebrate the beginning of our forever.",
  familyMessage: "Your blessings mean more to us than any gift.",
  language: "en",
  template: "royal-wedding",
  format: "gate-fold",
};
