import type { Metadata } from "next";
import Link from "next/link";
import { WEDDING_TEMPLATES } from "@/lib/wedding/templates";
import { HERO_SAMPLE, SAMPLE_INVITATION } from "@/lib/wedding/defaults";
import { WeddingInvitationPreview } from "@/components/wedding/WeddingInvitationPreview";

export const metadata: Metadata = {
  title: "Digital Wedding Invitations — Free Online Indian Wedding Card Maker",
  description:
    "Create free digital wedding invitations online in Hindi or English. Six Indian wedding card designs, live preview, wedding countdown, Google Maps directions, calendar download and WhatsApp sharing.",
  keywords: [
    "digital wedding invitations",
    "online wedding invitations",
    "Indian wedding invitation cards",
    "Hindi wedding invitations",
    "free wedding invitation maker",
  ],
  alternates: { canonical: "/wedding-invitations" },
  openGraph: {
    title: "Digital Wedding Invitations · WishMitra",
    description: "Six beautiful wedding invitation designs with live preview and shareable links.",
    type: "website",
  },
};

const FAQS = [
  {
    q: "Are these wedding invitations free to create?",
    a: "Yes. You can create an invitation, preview it and share the link without paying and without an account.",
  },
  {
    q: "Can I make the invitation in Hindi?",
    a: "Yes. Choose Hindi in the personalization step. Message, event names, date format and countdown labels switch to Hindi, and the fonts support Devanagari.",
  },
  {
    q: "Do guests need an app to open the invitation?",
    a: "No. The invitation is a web page. Anyone with the link can open it in a normal browser on any phone or computer.",
  },
  {
    q: "Is the invitation private?",
    a: "No. Your details are stored inside the link itself. Anyone who has the link can open it, so share it only with the people you invite.",
  },
  {
    q: "Can guests add the wedding to their calendar?",
    a: "Yes. The invitation page has an Add to Calendar button that downloads an .ics file with the wedding and all added events.",
  },
  {
    q: "How do guests find the venue?",
    a: "The invitation page has a directions button that opens Google Maps with your venue and city, or your own Google Maps link if you added one.",
  },
  {
    q: "Can I collect RSVPs?",
    a: "Not in this version. You can add a clear external RSVP form link to your message if you use one. A built-in RSVP system needs a database and is not part of this release.",
  },
  {
    q: "Can I edit the invitation after sharing it?",
    a: "Yes. Open the generator again, make the change and generate a new link. Send the new link to your guests; the old link keeps the old details.",
  },
];

const FEATURES = [
  ["Live preview", "See your invitation change as you type. Every template renders the same live data."],
  ["Wedding countdown", "Guests see the days, hours, minutes and seconds left before the wedding."],
  ["Google Maps directions", "One tap opens directions to your venue, or your own Maps link."],
  ["Add to Calendar", "Downloads an .ics file with the wedding and each added event."],
  ["WhatsApp sharing", "Send the invitation link straight to a family group."],
  ["Hindi and English", "Full Hindi support, including Devanagari fonts and date labels."],
];

export default function WeddingInvitationsPage() {
  const faqJson = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />

      <section className="landing-hero">
        <div className="shell landing-grid">
          <div>
            <span className="tag">✦ Digital wedding invitations</span>
            <h1 className="hero__title">Online wedding invitations, made in minutes.</h1>
            <p className="hero__lead">
              Create a beautiful digital wedding invitation in Hindi or English. Six Indian wedding card designs, a live
              preview and one shareable link for your family and friends. Free to make, no account needed.
            </p>
            <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", marginTop: "1.4rem" }}>
              <Link href="/wedding-invitations/create" className="btn btn--primary">
                Create your invitation
              </Link>
              <a href="#designs" className="btn btn--ghost">
                See all six designs
              </a>
            </div>
            <p style={{ color: "var(--muted)", fontSize: "0.8rem", marginTop: "1rem" }}>
              Works on mobile · Countdown · Maps · Calendar · WhatsApp
            </p>
          </div>
          <div style={{ maxWidth: "430px", margin: "0 auto", width: "100%" }}>
            <WeddingInvitationPreview invitation={HERO_SAMPLE} />
          </div>
        </div>
      </section>

      <section className="section" id="designs">
        <div className="shell">
          <span className="tag">Six designs</span>
          <h2 className="section__title">Wedding invitation templates</h2>
          <p className="section__lead">
            Each design is a live page, not a picture. Your names, date, venue and events fill in automatically.
          </p>
          <div className="showcase">
            {WEDDING_TEMPLATES.map((template) => (
              <div className="showcase__item" key={template.id}>
                <WeddingInvitationPreview invitation={{ ...SAMPLE_INVITATION, template: template.id }} variant="card" />
                <h3>{template.name}</h3>
                <p>
                  <span style={{ fontFamily: "var(--font-hindi), serif" }}>{template.nameHi}</span> · {template.blurb}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fbf7f2", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div className="shell">
          <span className="tag">How it works</span>
          <h2 className="section__title">From names to a shared link</h2>
          <ol className="steps-list">
            <li>
              <strong>1. Add the couple</strong>
              <p className="section__lead" style={{ marginTop: "0.4rem", fontSize: "0.85rem" }}>
                Bride and groom names, plus the parents if you want them on the card.
              </p>
            </li>
            <li>
              <strong>2. Add the details</strong>
              <p className="section__lead" style={{ marginTop: "0.4rem", fontSize: "0.85rem" }}>
                Wedding date and time, then Haldi, Mehendi, Sangeet or Reception with their own times.
              </p>
            </li>
            <li>
              <strong>3. Add the venue</strong>
              <p className="section__lead" style={{ marginTop: "0.4rem", fontSize: "0.85rem" }}>
                Venue name, full address and city. A Google Maps link is optional.
              </p>
            </li>
            <li>
              <strong>4. Pick a design and share</strong>
              <p className="section__lead" style={{ marginTop: "0.4rem", fontSize: "0.85rem" }}>
                Choose one of six designs, check the preview and send the link on WhatsApp.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <span className="tag">Features</span>
          <h2 className="section__title">What your guests get</h2>
          <div className="feature-grid">
            {FEATURES.map(([title, text]) => (
              <div className="feature" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="shell" style={{ display: "grid", gap: "1.6rem" }}>
          <div>
            <span className="tag">Why digital</span>
            <h2 className="section__title">Digital invitations save time and paper</h2>
            <p className="section__lead">
              A printed Indian wedding invitation card takes days to design, print and deliver. A digital invitation is
              ready in minutes. You can send it to relatives in other cities, and guests can open directions and add the
              wedding to their calendar from the same page. Hindi and English guests can each read the card in the
              language they prefer.
            </p>
          </div>
          <div>
            <span className="tag">Good to know</span>
            <h2 className="section__title">Honest limits of this version</h2>
            <p className="section__lead">
              The invitation is encoded inside its link. There is no login and no database, so the link is the invitation.
              Anyone with the link can open it, and it is not private. Keep messages short so the link stays within safe
              length limits. There is no built-in RSVP collection in this version.
            </p>
          </div>
        </div>
      </section>

      <section className="section faq" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="shell" style={{ maxWidth: "780px" }}>
          <h2 className="section__title">Wedding invitation questions</h2>
          {FAQS.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="wedding-banner" style={{ gridTemplateColumns: "1fr", textAlign: "center", justifyItems: "center" }}>
            <h2 style={{ margin: 0 }}>Ready to invite your guests?</h2>
            <p style={{ margin: 0 }}>Six designs, Hindi and English, one shareable link.</p>
            <Link href="/wedding-invitations/create" className="btn btn--gold">
              Create your wedding invitation
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
