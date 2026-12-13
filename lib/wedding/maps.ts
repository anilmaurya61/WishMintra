import type { WeddingInvitation } from "./types";

/** Directions link. Uses the supplied Maps URL when it is valid, else builds one. */
export function mapsDirectionsUrl(invitation: WeddingInvitation): string {
  if (invitation.venue.mapsUrl) return invitation.venue.mapsUrl;
  const destination = [invitation.venue.name, invitation.venue.address, invitation.venue.city]
    .filter(Boolean)
    .join(", ");
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

export function mapsSearchUrl(invitation: WeddingInvitation): string {
  const query = [invitation.venue.name, invitation.venue.city].filter(Boolean).join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
