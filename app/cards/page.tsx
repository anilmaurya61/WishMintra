import type { Metadata } from "next";
import Link from "next/link";
import { OCCASIONS, SAMPLE_CARD, TOTAL_CARD_TEMPLATES } from "@/lib/cards/occasions";
import { CARD_TEMPLATES, templatesForOccasion } from "@/lib/cards/templates";
import { CardPreview } from "@/components/cards/CardPreview";
import type { CardOccasion } from "@/lib/cards/types";

export const metadata: Metadata = {
  title: "Free Greeting Cards — Birthday, Anniversary, Diwali and More",
  description:
    "Create a free digital greeting card in Hindi or English for birthdays, anniversaries, Diwali, Holi, baby showers, housewarmings and more. Pick a design, write a message and share one link.",
  keywords: [
    "free greeting cards",
    "digital greeting cards",
    "birthday card maker",
    "Hindi greeting cards",
    "Diwali wishes card",
    "anniversary card",
    "online invitation cards",
  ],
  alternates: { canonical: "/cards" },
  openGraph: {
    title: "Free Greeting Cards · WishMitra",
    description: "Ten occasions, 25 card designs, Hindi and English, one shareable link.",
    type: "website",
  },
};

const SAMPLE_BY_OCCASION: Record<CardOccasion, string> = {
  birthday: "confetti-pop",
  anniversary: "rose-gold",
  "baby-shower": "little-cloud",
  housewarming: "griha-pravesh",
  diwali: "diya-glow",
  holi: "gulal-splash",
  graduation: "laurel-day",
  congratulations: "confetti-cheer",
  "thank-you": "heartfelt-note",
  retirement: "golden-years",
};

export default function CardsPage() {
  return (
    <main>
      <section className="landing-hero">
        <div className="shell landing-grid">
          <div>
            <span className="tag">✦ Greeting cards · {TOTAL_CARD_TEMPLATES} designs</span>
            <h1 className="hero__title">A card for every occasion, made in minutes.</h1>
            <p className="hero__lead">
              Birthdays, anniversaries, Diwali, a new baby, a new home or a simple thank you. Pick an occasion, choose a
              design and write your message in Hindi or English. Free, no account, one link to share.
            </p>
            <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", marginTop: "1.4rem" }}>
              <Link href="/cards/create?occasion=birthday" className="btn btn--primary">
                Create a card
              </Link>
              <a href="#occasions" className="btn btn--ghost">
                See all occasions
              </a>
            </div>
            <p style={{ color: "var(--muted)", fontSize: "0.8rem", marginTop: "1rem" }}>
              Ten occasions · {TOTAL_CARD_TEMPLATES} designs · Hindi and English · Shareable link
            </p>
          </div>
          <div style={{ maxWidth: "430px", margin: "0 auto", width: "100%" }}>
            <CardPreview card={SAMPLE_CARD} />
          </div>
        </div>
      </section>

      <section className="section" id="occasions">
        <div className="shell">
          <span className="tag">Occasions</span>
          <h2 className="section__title">What are you celebrating?</h2>
          <p className="section__lead">
            Every occasion has its own wording and its own set of designs. Pick one to start; you can change it later
            without losing your message.
          </p>

          <div className="card-occasion-grid">
            {OCCASIONS.map((occasion) => (
              <div className="card-occasion" key={occasion.id}>
                <CardPreview
                  card={{
                    ...SAMPLE_CARD,
                    occasion: occasion.id,
                    template: SAMPLE_BY_OCCASION[occasion.id] as typeof SAMPLE_CARD.template,
                    heading: occasion.heading.en,
                    message: occasion.message.en,
                    to: "",
                    from: "",
                  }}
                  variant="card"
                />
                <div className="card-occasion__body">
                  <h3>
                    <span aria-hidden>{occasion.icon}</span> {occasion.name}
                    <span className="card-occasion__hi">{occasion.nameHi}</span>
                  </h3>
                  <p>{occasion.blurb}</p>
                  <div className="card-occasion__foot">
                    <span>{occasion.templates} templates</span>
                    <Link href={`/cards/create?occasion=${occasion.id}`} className="btn btn--ghost btn--sm">
                      Create
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section"
        style={{ background: "#fbf7f2", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}
      >
        <div className="shell">
          <span className="tag">How it works</span>
          <h2 className="section__title">Three steps to a shared card</h2>
          <ol className="steps-list">
            <li>
              <strong>1. Pick an occasion</strong>
              <p className="section__lead" style={{ marginTop: "0.4rem", fontSize: "0.85rem" }}>
                Birthday, anniversary, Diwali, housewarming and more. Each one starts you with the right wording.
              </p>
            </li>
            <li>
              <strong>2. Write your message</strong>
              <p className="section__lead" style={{ marginTop: "0.4rem", fontSize: "0.85rem" }}>
                Add the names, a headline and a short note, in Hindi or English. See it change as you type.
              </p>
            </li>
            <li>
              <strong>3. Choose a design and share</strong>
              <p className="section__lead" style={{ marginTop: "0.4rem", fontSize: "0.85rem" }}>
                Pick from the designs for that occasion. Copy the link or send it on WhatsApp.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <span className="tag">All designs</span>
          <h2 className="section__title">Every card template</h2>
          <p className="section__lead">
            {CARD_TEMPLATES.length} live designs across {OCCASIONS.length} occasions. Each one fills in with your message;
            none of them is a static picture.
          </p>

          {OCCASIONS.map((occasion) => (
            <div key={occasion.id} style={{ marginTop: "2rem" }}>
              <h3 className="design-group-title">
                {occasion.icon} {occasion.name}
                <span>{occasion.nameHi}</span>
              </h3>
              <div className="card-design-grid">
                {templatesForOccasion(occasion.id).map((template) => (
                  <div className="card-design" key={template.id}>
                    <CardPreview
                      card={{
                        ...SAMPLE_CARD,
                        occasion: occasion.id,
                        template: template.id,
                        heading: occasion.heading.en,
                        message: occasion.message.en,
                        to: "",
                        from: "",
                      }}
                      variant="thumb"
                    />
                    <h4>{template.name}</h4>
                    <p>{template.blurb}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="wedding-banner" style={{ gridTemplateColumns: "1fr", textAlign: "center", justifyItems: "center" }}>
            <h2 style={{ margin: 0 }}>Ready to make someone&apos;s day?</h2>
            <p style={{ margin: 0 }}>Ten occasions, {TOTAL_CARD_TEMPLATES} designs, Hindi and English, one shareable link.</p>
            <Link href="/cards/create?occasion=birthday" className="btn btn--gold">
              Create a free card
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
