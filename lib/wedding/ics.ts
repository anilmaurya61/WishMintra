import type { WeddingInvitation } from "./types";
import { eventLabel, formatDate } from "./format";

function escapeIcs(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}

function stamp(date: string, time: string, addHours = 0): string {
  const [y, m, d] = date.split("-").map(Number);
  const [h, min] = time.split(":").map(Number);
  const dt = new Date(y, m - 1, d, (h || 0) + addHours, min || 0, 0, 0);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${dt.getFullYear()}${pad(dt.getMonth() + 1)}${pad(dt.getDate())}T${pad(dt.getHours())}${pad(dt.getMinutes())}00`;
}

function uid(invitation: WeddingInvitation): string {
  const seed = `${invitation.bride}-${invitation.groom}-${invitation.date}`.replace(/[^a-z0-9-]/gi, "").toLowerCase();
  return `${seed || "invitation"}@wishmitra`;
}

/** Calendar file with one event for the wedding and one per added celebration. */
export function buildIcs(invitation: WeddingInvitation): string {
  const location = [invitation.venue.name, invitation.venue.address, invitation.venue.city].filter(Boolean).join(", ");
  const couple = `${invitation.bride} & ${invitation.groom}`;
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//WishMitra//Wedding Invitations//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
  ];

  const push = (title: string, date: string, time: string, description: string, suffix = "") => {
    lines.push(
      "BEGIN:VEVENT",
      `UID:${escapeIcs(uid(invitation) + suffix)}`,
      `DTSTAMP:${stamp(date, time)}`,
      `DTSTART:${stamp(date, time)}`,
      `DTEND:${stamp(date, time, 3)}`,
      `SUMMARY:${escapeIcs(title)}`,
      `DESCRIPTION:${escapeIcs(description)}`,
      `LOCATION:${escapeIcs(location)}`,
      "BEGIN:VALARM",
      "TRIGGER:-P1D",
      "ACTION:DISPLAY",
      "DESCRIPTION:Wedding tomorrow",
      "END:VALARM",
      "END:VEVENT",
    );
  };

  push(
    `${couple} — Wedding`,
    invitation.date,
    invitation.time,
    [formatDate(invitation.date, invitation.language), invitation.message].filter(Boolean).join(" · "),
  );

  invitation.events.forEach((event, index) => {
    push(
      `${eventLabel(event.kind, invitation.language)} — ${couple}`,
      event.date,
      event.time,
      `${eventLabel(event.kind, invitation.language)} for ${couple}.`,
      `-${index}`,
    );
  });

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

export function icsFilename(invitation: WeddingInvitation): string {
  const base = `${invitation.bride}-${invitation.groom}`.replace(/[^a-z0-9-]/gi, "-").toLowerCase();
  return `${base || "wedding"}-invitation.ics`;
}
