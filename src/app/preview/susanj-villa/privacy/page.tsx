import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Guest Privacy, Lake Safety & Stay Policy — Susanj Waterfront Villa Sakleshpur"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/susanj-villa/privacy"
  },
  description:
    "Check-in timings, private lake boating safety, child tariff, whole-villa buyout, and Malnad kitchen guidelines for Susanj Waterfront Villa, Sakleshpur.",
  openGraph: {
    title: "Guest Privacy & Lakefront Stay Policy — Susanj Waterfront Villa",
    description:
      "Official check-in, private lake boating safety & reservation terms for Susanj Waterfront Villa, Sakleshpur.",
    images: ["/images/susanj-villa/hero-villa-twilight.webp"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Guest Privacy & Lakefront Stay Policy — Susanj Waterfront Villa",
    description:
      "Official check-in, private lake boating safety & reservation terms for Susanj Waterfront Villa, Sakleshpur.",
    images: ["/images/susanj-villa/hero-villa-twilight.webp"]
  }
};

export default function SusanjPrivacyPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F3F5F2",
        color: "#11201F",
        padding: "clamp(32px, 6vw, 72px) 20px"
      }}
    >
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <Link
          href="/preview/susanj-villa"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            color: "#102524",
            fontWeight: 600,
            fontSize: "0.9rem",
            textDecoration: "none",
            marginBottom: 28
          }}
        >
          <ArrowLeft size={16} />
          <span>Back to Susanj Waterfront Villa</span>
        </Link>

        <div
          style={{
            background: "#FAFBFA",
            border: "1px solid rgba(206,170,107,0.3)",
            borderRadius: 22,
            padding: "clamp(24px, 4vw, 44px)"
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              color: "#1E4946",
              fontSize: "0.78rem",
              fontWeight: 700,
              marginBottom: 10
            }}
          >
            <ShieldCheck size={16} />
            <span>GUEST PRIVACY, LAKE SAFETY &amp; RESERVATION POLICY</span>
          </div>

          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.9rem, 4vw, 2.6rem)", margin: "0 0 18px" }}>
            Susanj Waterfront Villa — Guest Stay &amp; Privacy Terms
          </h1>

          <div style={{ display: "grid", gap: 20, fontSize: "0.94rem", lineHeight: 1.7, color: "#3D4E4C" }}>
            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#11201F", marginBottom: 6 }}>
                1. Guest Privacy, Advance Confirmation &amp; ID
              </h2>
              <p style={{ margin: 0 }}>
                Reservations with Hosts Sindhura &amp; Sachin via WhatsApp (<code>+91 94492 85888</code>) or phone (<code>+91 94480 33858</code>) are confirmed against a 50% advance deposit on a first-come, first-served basis. Valid government photo identification is verified at check-in for adult guests.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#11201F", marginBottom: 6 }}>
                2. Check-In, Children &amp; Whole-Villa Group Access
              </h2>
              <p style={{ margin: 0 }}>
                Standard check-in is at <strong>12:00 PM</strong> and check-out is by <strong>11:00 AM</strong>. Children below <strong>5 years stay complimentary</strong>, and children aged <strong>5–10 years</strong> are charged at <strong>50% of the adult tariff</strong>. Exclusive whole-villa access across all 5 suites is reserved for groups of 20–22+ guests.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#11201F", marginBottom: 6 }}>
                3. Private Lake Safety &amp; Homestyle Malnad Kitchen
              </h2>
              <p style={{ margin: 0 }}>
                Pedal boating on our fenced private lake requires wearing provided life jackets under supervision; swimming in the lake is strictly prohibited for guest safety. Fresh Malnad vegetarian and non-vegetarian meals are prepared at scheduled homestay dining hours — extra starters may be pre-ordered ahead of kitchen prep time.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#11201F", marginBottom: 6 }}>
                4. Contact Bykere Estate Desk
              </h2>
              <p style={{ margin: 0 }}>
                Susanj Waterfront Villa, Bykere Road, Near Gudde Basava, Sakleshpur, Hassan District, Karnataka 573134 · WhatsApp / Phone:{" "}
                <a href="tel:+919449285888" style={{ color: "#1E4946", fontWeight: 600 }}>
                  +91 94492 85888
                </a>{" "}
                /{" "}
                <a href="tel:+919448033858" style={{ color: "#1E4946", fontWeight: 600 }}>
                  +91 94480 33858
                </a>{" "}
                · Email:{" "}
                <a href="mailto:sindhurasachin@gmail.com" style={{ color: "#1E4946", fontWeight: 600 }}>
                  sindhurasachin@gmail.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
