import type { GreetingCard } from "./types";

export function cardShareText(card: GreetingCard, url: string): string {
  const greeting = card.heading || "A card for you";
  const recipient = card.to ? `For ${card.to}` : "";
  return [greeting, recipient, card.message, url].filter(Boolean).join("\n\n");
}

export function cardWhatsappUrl(card: GreetingCard, url: string): string {
  return `https://wa.me/?text=${encodeURIComponent(cardShareText(card, url))}`;
}
