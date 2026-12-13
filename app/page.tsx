import Link from "next/link";
import { CATEGORIES, TOTAL_TEMPLATES } from "@/lib/categories";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="shell">
          <span className="tag">✦ 11 occasions · {TOTAL_TEMPLATES} templates</span>
          <h1 className="hero__title">
            Cards and invitations that feel
            <br />
            personal, in Hindi and English.
          </h1>
          <p className="hero__lead">
            WishMitra helps you make a beautiful digital card in minutes. Pick an occasion, add your details and share a
            link. Wedding invitations and ten greeting-card occasions, with Hindi and English. No app, no account.
          </p>

          <div className="wedding-banner">
            <div>
              <span className="tag" style={{ background: "rgba(200,162,74,0.16)", color: "#e8c98d" }}>
                New · Digital wedding invitations
              </span>
              <h2>Your wedding, beautifully invited.</h2>
              <p>
                Create beautiful personalized digital wedding invitations and share your special day with family and
                friends.
              </p>
              <p className="wedding-banner__hi">
                अपनी शादी का खूबसूरत डिजिटल निमंत्रण बनाएं और अपनों के साथ शेयर करें।
              </p>
              <div className="wedding-banner__chips">
                <span>6 designs</span>
                <span>Live preview</span>
                <span>Countdown</span>
                <span>Google Maps</span>
                <span>Calendar file</span>
              </div>
              <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
                <Link href="/wedding-invitations/create" className="btn btn--gold">
                  Create invitation
                </Link>
                <Link
                  href="/wedding-invitations"
                  className="btn"
                  style={{ background: "rgba(255,255,255,0.08)", color: "#f7ead6", border: "1px solid rgba(200,162,74,0.4)" }}
                >
                  See the six designs
                </Link>
              </div>
            </div>
            <div style={{ display: "grid", gap: "0.55rem", fontSize: "0.85rem", color: "#e8d6bb" }}>
              {[
                ["🕊️", "Royal Wedding", "Deep red and gold"],
                ["🪔", "Traditional Hindu", "Mandap and flowers"],
                ["🤍", "Minimal Elegant", "Ivory and gold"],
                ["🌸", "Floral Wedding", "Pastel and soft"],
                ["◻️", "Modern Wedding", "Clean and sharp"],
                ["🏛️", "Royal Palace", "Heritage motifs"],
              ].map(([icon, name, note]) => (
                <div
                  key={name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.7rem",
                    padding: "0.6rem 0.8rem",
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(200,162,74,0.22)",
                  }}
                >
                  <span style={{ fontSize: "1.1rem" }}>{icon}</span>
                  <span style={{ flex: 1, fontWeight: 600 }}>{name}</span>
                  <span style={{ color: "#cdb894", fontSize: "0.76rem" }}>{note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <span className="tag">Occasions</span>
          <h2 className="section__title">Pick an occasion</h2>
          <p className="section__lead">
            Eleven occasions, {TOTAL_TEMPLATES} templates. Wedding invitations and all ten greeting-card categories are
            live now, in Hindi and English.
          </p>

          <div className="cat-grid">
            {CATEGORIES.map((category) => {
              const body = (
                <>
                  <span className="cat__icon" aria-hidden>
                    {category.icon}
                  </span>
                  <span className="cat__name">{category.name}</span>
                  <span className="cat__hi">{category.nameHi}</span>
                  <span className="cat__desc">{category.description}</span>
                  <span className="cat__foot">
                    <span>{category.templates} templates</span>
                    <span>{category.featured ? "Open →" : "Create →"}</span>
                  </span>
                </>
              );

              return category.href ? (
                <Link key={category.id} href={category.href} className={`cat${category.featured ? " cat--featured" : ""}`}>
                  {body}
                </Link>
              ) : (
                <div key={category.id} className="cat" aria-disabled>
                  {body}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer style={{ borderTop: "1px solid var(--line)", padding: "2rem 0", color: "var(--muted)", fontSize: "0.82rem" }}>
        <div className="shell" style={{ display: "flex", flexWrap: "wrap", gap: "0.8rem", justifyContent: "space-between" }}>
          <span>WishMitra · Digital cards and wedding invitations</span>
          <span>
            <Link href="/wedding-invitations">Wedding invitations</Link> ·{" "}
            <Link href="/cards">Greeting cards</Link> ·{" "}
            <Link href="/wedding-invitations/create">Create</Link>
          </span>
        </div>
      </footer>
    </main>
  );
}
