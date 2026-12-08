import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Guest Privacy & House Policy — Rhonda's Bed and Breakfast Brooklyn"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/rhondas-bnb/privacy"
  },
  description:
    "Check-in hours, adults-only house guidelines, reservation fees, and guest privacy terms for Rhonda's Bed and Breakfast at 26 Van Buren St, Brooklyn, NY.",
  openGraph: {
    title: "Guest Privacy & House Policy — Rhonda's Bed and Breakfast",
    description:
      "Check-in guidelines, adults-only brownstone etiquette & direct booking terms for Rhonda's B&B, Brooklyn, NY.",
    images: ["/images/rhondas-bnb/brownstone-facade-hero.webp"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Guest Privacy & House Policy — Rhonda's Bed and Breakfast",
    description:
      "Check-in guidelines, adults-only brownstone etiquette & direct booking terms for Rhonda's B&B, Brooklyn, NY.",
    images: ["/images/rhondas-bnb/brownstone-facade-hero.webp"]
  }
};

export default function RhondasPrivacyPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F6F2EC",
        color: "#1B1411",
        padding: "clamp(32px, 6vw, 72px) 20px"
      }}
    >
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <Link
          href="/preview/rhondas-bnb"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            color: "#2B1D17",
            fontWeight: 600,
            fontSize: "0.9rem",
            textDecoration: "none",
            marginBottom: 28
          }}
        >
          <ArrowLeft size={16} />
          <span>Back to Rhonda&rsquo;s Bed and Breakfast</span>
        </Link>

        <div
          style={{
            background: "#FCFBF8",
            border: "1px solid rgba(201,150,91,0.3)",
            borderRadius: 22,
            padding: "clamp(24px, 4vw, 44px)"
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              color: "#8D4B32",
              fontSize: "0.78rem",
              fontWeight: 700,
              marginBottom: 10
            }}
          >
            <ShieldCheck size={16} />
            <span>GUEST PRIVACY &amp; BROWNSTONE HOUSE POLICY</span>
          </div>

          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.9rem, 4vw, 2.6rem)", margin: "0 0 18px" }}>
            Rhonda&rsquo;s Bed and Breakfast — Stay &amp; Privacy Terms
          </h1>

          <div style={{ display: "grid", gap: 20, fontSize: "0.94rem", lineHeight: 1.7, color: "#4A3E38" }}>
            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#1B1411", marginBottom: 6 }}>
                1. Guest Privacy &amp; Direct Reservations
              </h2>
              <p style={{ margin: 0 }}>
                Guest contact details shared via email (<code>rhondasbnb@gmail.com</code>), phone (<code>347-409-2450</code>), or our online reservation system are used solely to confirm your stay and coordinate arrival details. We never sell or share guest data with third parties.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#1B1411", marginBottom: 6 }}>
                2. Check-In, Adults-Only Policy &amp; Cleaning Fee
              </h2>
              <p style={{ margin: 0 }}>
                Check-in begins at <strong>4:00 PM</strong> and check-out is by <strong>11:00 AM</strong>. Rhonda&rsquo;s Bed and Breakfast is an <strong>adults-only</strong> historic brownstone residence (children and pets are not accommodated). A standard <strong>$100 per-reservation cleaning fee</strong> applies to all stays; seasonal and holiday rates may vary.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#1B1411", marginBottom: 6 }}>
                3. Breakfast, Suite Kitchens &amp; Extended Stays
              </h2>
              <p style={{ margin: 0 }}>
                Reservations in the Unit 1 Standard Room include continental breakfast and concierge service. The 650 sq ft 2nd-Floor Main Suite includes a private full kitchen (cooked breakfast not included) and is available for both nightly and long-term extended stays.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#1B1411", marginBottom: 6 }}>
                4. Contact Innkeeper Rhonda Halls
              </h2>
              <p style={{ margin: 0 }}>
                26 Van Buren Street, Unit 1, Brooklyn, NY 11221 · Telephone:{" "}
                <a href="tel:+13474092450" style={{ color: "#8D4B32", fontWeight: 600 }}>
                  (347) 409-2450
                </a>{" "}
                · Email:{" "}
                <a href="mailto:rhondasbnb@gmail.com" style={{ color: "#8D4B32", fontWeight: 600 }}>
                  rhondasbnb@gmail.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
