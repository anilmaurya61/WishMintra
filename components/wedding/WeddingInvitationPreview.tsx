"use client";

import type { WeddingInvitation } from "@/lib/wedding/types";
import { WeddingTemplateRenderer } from "./WeddingTemplateRenderer";

type Props = {
  invitation: WeddingInvitation;
  className?: string;
  /** thumb = names and date only, preview = most of the card, full = everything */
  variant?: "full" | "preview" | "card" | "thumb";
};

/** Live preview used by the form and the landing page. Same renderer as the real invite. */
export function WeddingInvitationPreview({ invitation, className = "", variant = "preview" }: Props) {
  return (
    <div className={className} aria-label="Invitation preview">
      <WeddingTemplateRenderer invitation={invitation} variant={variant} />
    </div>
  );
}
