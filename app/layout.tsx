import type { Metadata } from "next";
import { Inter, Playfair_Display, Tiro_Devanagari_Hindi } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const hindi = Tiro_Devanagari_Hindi({
  subsets: ["devanagari", "latin"],
  weight: "400",
  variable: "--font-hindi",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "WishMitra — Digital Wedding Invitations and Greeting Cards",
    template: "%s · WishMitra",
  },
  description:
    "Create personalised digital wedding invitations and greeting cards in Hindi or English, then share them with family and friends.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${hindi.variable}`}>
      <body>
        <header className="site-head">
          <div className="shell site-head__row">
            <Link href="/" className="logo">
              <span className="logo__mark" aria-hidden>
                ✦
              </span>
              WishMitra
            </Link>
            <nav style={{ display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "wrap", justifyContent: "flex-end" }}>
              <Link href="/wedding-invitations" className="btn btn--ghost btn--sm">
                Weddings
              </Link>
              <Link href="/cards" className="btn btn--ghost btn--sm">
                Cards
              </Link>
              <Link href="/wedding-invitations/create" className="btn btn--primary btn--sm">
                Create free
              </Link>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
