import type { Metadata } from "next";
import Link from "next/link";
import { loadCard } from "@/lib/cards/serialize";
import { getOccasion } from "@/lib/cards/occasions";
import type { CardLanguage } from "@/lib/cards/types";
import { CardTemplateRenderer } from "@/components/cards/CardTemplateRenderer";
import { CardActions } from "@/components/cards/CardActions";

export const metadata: Metadata = {
  title: "A Greeting Card",
  description: "Someone sent you a card.",
  robots: { index: false, follow: true },
};

type Params = { slug: string };

export default async function CardPage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const { slug } = await params;
  const query = await searchParams;
  const card = loadCard(slug);

  if (!card) {
    return (
      <main className="invite-page">
        <div className="shell">
          <div className="invite-error">
            <span style={{ fontSize: "2rem" }} aria-hidden>
              💌
            </span>
            <h1>This card link is incomplete or damaged.</h1>
            <p>
              The link may have been cut when it was copied or shared. Ask the sender for the full link, or make your own
              card in a couple of minutes.
            </p>
            <div style={{ display: "flex", gap: "0.6rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/cards/create?occasion=birthday" className="act act--gold">
                Create a card
              </Link>
              <Link href="/cards" className="act">
                Browse occasions
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const language: CardLanguage = query.lang === "hi" || query.lang === "en" ? query.lang : card.language;
  const shown = { ...card, language };
  const occasion = getOccasion(card.occasion);
  const base = `/card/${slug}`;
  const other: CardLanguage = language === "hi" ? "en" : "hi";

  return (
    <main className="invite-page">
      <div className="shell invite-wrap">
        <div className="invite-top">
          <Link href="/">✦ WishMitra</Link>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <span style={{ color: "#8d7f94", fontSize: "0.75rem" }}>
              {occasion.icon} {language === "hi" ? occasion.nameHi : occasion.name}
            </span>
            <div className="lang-toggle" style={{ background: "#241a29", borderColor: "#372b3d" }}>
              <Link
                href={`${base}?lang=en`}
                data-active={language === "en"}
                style={{
                  display: "grid",
                  placeItems: "center",
                  minHeight: 34,
                  padding: "0 0.9rem",
                  borderRadius: 999,
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: language === "en" ? "#1b1520" : "#a294a9",
                  background: language === "en" ? "#fff" : "transparent",
                }}
              >
                EN
              </Link>
              <Link
                href={`${base}?lang=hi`}
                data-active={language === "hi"}
                style={{
                  display: "grid",
                  placeItems: "center",
                  minHeight: 34,
                  padding: "0 0.9rem",
                  borderRadius: 999,
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: language === "hi" ? "#1b1520" : "#a294a9",
                  background: language === "hi" ? "#fff" : "transparent",
                }}
              >
                हिं
              </Link>
            </div>
          </div>
        </div>

        <CardTemplateRenderer card={shown} />

        <div className="invite-actions-bar">
          <CardActions card={shown} url={base} />
          <div className="action-grid" style={{ marginTop: "0.3rem" }}>
            <Link href={`/cards/create?occasion=${card.occasion}`} className="act">
              ✦ Create another card
            </Link>
            <Link href={`${base}?lang=${other}`} className="act">
              {other === "hi" ? "हिंदी में देखें" : "View in English"}
            </Link>
          </div>
        </div>

        <p className="invite-note" style={{ textAlign: "center" }}>
          Made with WishMitra · Free digital greeting cards · The card is stored in this link, not on a server. Anyone with
          the link can open it.
        </p>
      </div>
    </main>
  );
}
