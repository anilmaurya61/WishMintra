import type { WeddingInvitation } from "./types";
import { formatDate, formatTime } from "./format";

export function invitationMessage(invitation: WeddingInvitation, url: string): string {
  const lines = [
    `${invitation.bride} & ${invitation.groom}`,
    `${formatDate(invitation.date, invitation.language)} at ${formatTime(invitation.time, invitation.language)}`,
    [invitation.venue.name, invitation.venue.city].filter(Boolean).join(", "),
    url,
  ];
  return lines.filter(Boolean).join("\n");
}

export function whatsappUrl(invitation: WeddingInvitation, url: string): string {
  return `https://wa.me/?text=${encodeURIComponent(invitationMessage(invitation, url))}`;
}
