import type { EventKind, WeddingLanguage } from "./types";

const EN_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const HI_MONTHS = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
const EN_DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const HI_DAYS = ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];

export function parseLocalDate(date: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const [y, m, d] = date.split("-").map(Number);
  const value = new Date(y, m - 1, d);
  return Number.isNaN(value.getTime()) ? null : value;
}

export function formatDate(date: string, language: WeddingLanguage): string {
  const value = parseLocalDate(date);
  if (!value) return date;
  const day = value.getDate();
  const month = (language === "hi" ? HI_MONTHS : EN_MONTHS)[value.getMonth()];
  const year = value.getFullYear();
  return language === "hi" ? `${day} ${month} ${year}` : `${day} ${month} ${year}`;
}

export function weekday(date: string, language: WeddingLanguage): string {
  const value = parseLocalDate(date);
  if (!value) return "";
  return (language === "hi" ? HI_DAYS : EN_DAYS)[value.getDay()];
}

export function formatTime(time: string, language: WeddingLanguage): string {
  if (!/^\d{2}:\d{2}$/.test(time)) return time;
  const [h, m] = time.split(":").map(Number);
  const suffix = language === "hi" ? (h < 12 ? "पूर्वाह्न" : "अपराह्न") : h < 12 ? "AM" : "PM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
}

export const EVENT_LABELS: Record<EventKind, { en: string; hi: string }> = {
  haldi: { en: "Haldi", hi: "हल्दी" },
  mehendi: { en: "Mehendi", hi: "मेहंदी" },
  sangeet: { en: "Sangeet", hi: "संगीत" },
  reception: { en: "Reception", hi: "रिसेप्शन" },
};

export function eventLabel(kind: EventKind, language: WeddingLanguage): string {
  return EVENT_LABELS[kind][language];
}

export function targetDateTime(date: string, time: string): Date | null {
  const value = parseLocalDate(date);
  if (!value || !/^\d{2}:\d{2}$/.test(time)) return null;
  const [h, m] = time.split(":").map(Number);
  value.setHours(h, m, 0, 0);
  return value;
}
