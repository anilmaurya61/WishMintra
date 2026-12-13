"use client";

import { useEffect, useState } from "react";
import { cardWhatsappUrl } from "@/lib/cards/share";
import type { GreetingCard } from "@/lib/cards/types";

type Props = {
  card: GreetingCard;
  /** Absolute URL or a site-relative path such as /card/abc123 */
  url: string;
  /** Label for the copy button, so the form can say "copy card link". */
  copyLabel?: string;
};

export function CardActions({ card, url, copyLabel = "Copy card link" }: Props) {
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState(url);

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

  return (
    <div className="action-grid">
      <a className="act act--wa" href={cardWhatsappUrl(card, shareUrl)} target="_blank" rel="noopener noreferrer">
        Share on WhatsApp
      </a>
      <button type="button" className="act act--gold" onClick={copyLink}>
        {copied ? "✓ Link copied" : `🔗 ${copyLabel}`}
      </button>
      <a className="act" href={shareUrl || "#"} target="_blank" rel="noopener noreferrer">
        Open card
      </a>
    </div>
  );
}
