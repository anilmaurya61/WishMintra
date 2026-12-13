"use client";

import { useEffect, useState } from "react";
import { buildIcs, icsFilename } from "@/lib/wedding/ics";
import { strings } from "@/lib/wedding/i18n";
import { mapsDirectionsUrl } from "@/lib/wedding/maps";
import { whatsappUrl } from "@/lib/wedding/share";
import type { WeddingInvitation } from "@/lib/wedding/types";

type Props = {
  invitation: WeddingInvitation;
  /** Absolute URL or a site-relative path such as /invite/wedding/abc */
  url: string;
};

export function InviteActions({ invitation, url }: Props) {
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState(url);
  const s = strings(invitation.language);

  useEffect(() => {
    if (url.startsWith("/")) setShareUrl(`${window.location.origin}${url}`);
  }, [url]);

  async function copyLink() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const area = document.createElement("textarea");
        area.value = shareUrl;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        document.body.removeChild(area);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  function downloadCalendar() {
    const blob = new Blob([buildIcs(invitation)], { type: "text/calendar;charset=utf-8" });
    const href = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = href;
    link.download = icsFilename(invitation);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(href);
  }

  return (
    <div>
      <div className="action-grid">
        <button type="button" className="act" onClick={downloadCalendar}>
          📅 {s.addToCalendar}
        </button>
        <a className="act" href={mapsDirectionsUrl(invitation)} target="_blank" rel="noopener noreferrer">
          📍 {s.directions}
        </a>
        <a className="act act--wa" href={whatsappUrl(invitation, shareUrl)} target="_blank" rel="noopener noreferrer">
          {s.shareWhatsapp}
        </a>
        <button type="button" className="act act--gold" onClick={copyLink}>
          {copied ? `✓ ${s.copied}` : `🔗 ${s.copyLink}`}
        </button>
      </div>
      <p className="invite-note">{s.linkNote}</p>
    </div>
  );
}
