import type { Metadata } from "next";
import Link from "next/link";
import { loadInvitation } from "@/lib/wedding/serialize";
import type { WeddingLanguage } from "@/lib/wedding/types";
import { strings } from "@/lib/wedding/i18n";
import { WeddingTemplateRenderer } from "@/components/wedding/WeddingTemplateRenderer";
import { InviteActions } from "@/components/wedding/InviteActions";
import { OpeningVeil } from "@/components/wedding/OpeningVeil";

export const metadata: Metadata = {
  title: "Wedding Invitation",
  description: "You are invited to a wedding celebration.",
  robots: { index: false, follow: true },
};

type Params = { slug: string };

export default async function InvitePage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const { slug } = await params;
  const query = await searchParams;
  const invitation = loadInvitation(slug);

  if (!invitation) {
    return (
      <main className="invite-page">
        <div className="shell">
          <div className="invite-error">
            <span style={{ fontSize: "2rem" }} aria-hidden>
              ✉️
            </span>
            <h1>This invitation link is incomplete or damaged.</h1>
            <p>
              The link may have been cut when it was copied or shared. Ask the host to send the full link again, or create
              your own invitation in a few minutes.
            </p>
            <div style={{ display: "flex", gap: "0.6rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/wedding-invitations/create" className="act act--gold">
                Create an invitation
              </Link>
              <Link href="/wedding-invitations" className="act">
                See wedding designs
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const language: WeddingLanguage = query.lang === "hi" || query.lang === "en" ? query.lang : invitation.language;
  const shown = { ...invitation, language };
  const s = strings(language);
  const monogram = `${invitation.bride.charAt(0)}${invitation.groom.charAt(0)}`.toUpperCase();
  const base = `/invite/wedding/${slug}`;
  const other: WeddingLanguage = language === "hi" ? "en" : "hi";

  return (
    <main className="invite-page">
      <OpeningVeil monogram={monogram} />
      <div className="shell invite-wrap">
        <div className="invite-top">
          <Link href="/">✦ WishMitra</Link>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <span style={{ color: "#8d7f94", fontSize: "0.75rem" }}>{s.language}</span>
            <div className="lang-toggle" style={{ background: "#241a29", borderColor: "#372b3d" }}>
              <Link href={`${base}?lang=en`} data-active={language === "en"} style={{ display: "grid", placeItems: "center", minHeight: 34, padding: "0 0.9rem", borderRadius: 999, fontSize: "0.8rem", fontWeight: 600, color: language === "en" ? "#1b1520" : "#a294a9", background: language === "en" ? "#fff" : "transparent" }}>
                EN
              </Link>
              <Link href={`${base}?lang=hi`} data-active={language === "hi"} style={{ display: "grid", placeItems: "center", minHeight: 34, padding: "0 0.9rem", borderRadius: 999, fontSize: "0.8rem", fontWeight: 600, color: language === "hi" ? "#1b1520" : "#a294a9", background: language === "hi" ? "#fff" : "transparent" }}>
                हिं
              </Link>
            </div>
          </div>
        </div>

        <WeddingTemplateRenderer invitation={shown} />

        <div className="invite-actions-bar">
          <InviteActions invitation={shown} url={base} />
          <div className="action-grid" style={{ marginTop: "0.3rem" }}>
            <Link href="/wedding-invitations/create" className="act">
              ✦ {s.createAnother}
            </Link>
            <Link href={`${base}?lang=${other}`} className="act">
              {other === "hi" ? "हिंदी में देखें" : "View in English"}
            </Link>
          </div>
        </div>

        <p className="invite-note" style={{ textAlign: "center" }}>
          Made with WishMitra · Digital wedding invitations · The invitation is stored in this link, not on a server.
        </p>
      </div>
    </main>
  );
}
