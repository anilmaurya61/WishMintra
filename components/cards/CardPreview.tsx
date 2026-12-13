import type { GreetingCard } from "@/lib/cards/types";
import { CardTemplateRenderer } from "./CardTemplateRenderer";

type Props = {
  card: GreetingCard;
  className?: string;
  /** thumb = headline only, preview = most of the card, full = everything */
  variant?: "full" | "preview" | "card" | "thumb";
};

/** Live preview used by the form and the landing page. Same renderer as the shared card. */
export function CardPreview({ card, className = "", variant = "preview" }: Props) {
  return (
    <div className={className} aria-label="Card preview">
      <CardTemplateRenderer card={card} variant={variant} />
    </div>
  );
}
