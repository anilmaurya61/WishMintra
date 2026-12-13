import type { Metadata } from "next";
import { WeddingInvitationForm } from "@/components/wedding/WeddingInvitationForm";

export const metadata: Metadata = {
  title: "Create a wedding invitation",
  description: "Build your digital wedding invitation in seven short steps.",
  robots: { index: false, follow: true },
};

export default function CreatePage() {
  return (
    <main>
      <div className="shell" style={{ paddingTop: "1.4rem" }}>
        <p style={{ color: "var(--muted)", fontSize: "0.82rem", margin: 0 }}>
          Wedding invitations / Create
        </p>
        <h1 className="hero__title" style={{ fontSize: "clamp(1.7rem, 4.5vw, 2.4rem)", marginBottom: "0.4rem" }}>
          Create your wedding invitation
        </h1>
        <p className="section__lead" style={{ marginTop: 0 }}>
          Seven short steps. Nothing is saved on a server; the invitation is built into the link you get at the end.
        </p>
      </div>
      <div className="shell">
        <WeddingInvitationForm />
      </div>
    </main>
  );
}
