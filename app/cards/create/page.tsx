import type { Metadata } from "next";
import Link from "next/link";
import { CardForm } from "@/components/cards/CardForm";
import { OCCASION_IDS, type CardOccasion } from "@/lib/cards/types";
import { getOccasion } from "@/lib/cards/occasions";

export const metadata: Metadata = {
  title: "Create a greeting card",
  description: "Build a free digital greeting card in Hindi or English in a few short steps.",
  robots: { index: false, follow: true },
};

export default async function CreateCardPage({
  searchParams,
}: {
  searchParams: Promise<{ occasion?: string }>;
}) {
  const query = await searchParams;
  const requested = query.occasion;
  const occasion: CardOccasion = OCCASION_IDS.includes(requested as CardOccasion)
    ? (requested as CardOccasion)
    : "birthday";
  const meta = getOccasion(occasion);

  return (
    <main>
      <div className="shell" style={{ paddingTop: "1.4rem" }}>
        <p style={{ color: "var(--muted)", fontSize: "0.82rem", margin: 0 }}>
          <Link href="/cards">Greeting cards</Link> / Create / {meta.name}
        </p>
        <h1 className="hero__title" style={{ fontSize: "clamp(1.7rem, 4.5vw, 2.4rem)", marginBottom: "0.4rem" }}>
          Create your {meta.name.toLowerCase()} card
        </h1>
        <p className="section__lead" style={{ marginTop: 0 }}>
          Four short steps. Nothing is saved on a server; the card is built into the link you get at the end.
        </p>
      </div>
      <div className="shell">
        <CardForm initialOccasion={occasion} />
      </div>
    </main>
  );
}
