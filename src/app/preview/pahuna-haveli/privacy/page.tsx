import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Guest Privacy & Haveli Stay Policy — Pahuna Haveli Udaipur"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/pahuna-haveli/privacy"
  },
  description:
    "Check-in timings, home-cooked Mewari dining guidelines, gated parking, and reservation terms for Pahuna Haveli, Sardarpura, Udaipur.",
  openGraph: {
    title: "Guest Privacy & Haveli Stay Policy — Pahuna Haveli Udaipur",
    description:
      "Official check-in, Mewari home dining & guest stay guidelines for Pahuna Haveli, Sardarpura, Udaipur.",
    images: ["/images/pahuna-haveli/hero-facade-golden.webp"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Guest Privacy & Haveli Stay Policy — Pahuna Haveli Udaipur",
    description:
      "Official check-in, Mewari home dining & guest stay guidelines for Pahuna Haveli, Sardarpura, Udaipur.",
    images: ["/images/pahuna-haveli/hero-facade-golden.webp"]
  }
};

export default function PahunaPrivacyPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#FAF7F1",
        color: "#1E1413",
        padding: "clamp(32px, 6vw, 72px) 20px"
      }}
    >
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <Link
          href="/preview/pahuna-haveli"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            color: "#4A181B",
            fontWeight: 600,
            fontSize: "0.9rem",
            textDecoration: "none",
            marginBottom: 28
          }}
        >
          <ArrowLeft size={16} />
          <span>Back to Pahuna Haveli Udaipur</span>
        </Link>

        <div
          style={{
            background: "#FFFFFF",
            border: "1px solid rgba(212,162,83,0.3)",
            borderRadius: 22,
            padding: "clamp(24px, 4vw, 44px)"
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              color: "#7B262B",
              fontSize: "0.78rem",
              fontWeight: 700,
              marginBottom: 10
            }}
          >
            <ShieldCheck size={16} />
            <span>GUEST PRIVACY &amp; HAVELI ETIQUETTE</span>
          </div>

          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.9rem, 4vw, 2.6rem)", margin: "0 0 18px" }}>
            Pahuna Haveli — Guest Stay &amp; Privacy Terms
          </h1>

          <div style={{ display: "grid", gap: 20, fontSize: "0.94rem", lineHeight: 1.7, color: "#4A3E3A" }}>
            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#1E1413", marginBottom: 6 }}>
                1. Guest Privacy &amp; Government Photo ID
              </h2>
              <p style={{ margin: 0 }}>
                When you inquire directly with Kunwar Prithviraj Singh &amp; Kuvrani Sangeeta Singh via WhatsApp (<code>+91 80033 83887</code>) or phone (<code>+91 98108 78855</code>), your contact details and stay dates are used strictly to confirm your reservation and meal preferences. In accordance with Rajasthan hospitality regulations, valid government photo ID (Aadhaar, Passport, Voter ID, or Driving Licence) is verified upon check-in for all adult guests.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#1E1413", marginBottom: 6 }}>
                2. Check-In, Check-Out &amp; Family Residence Calm
              </h2>
              <p style={{ margin: 0 }}>
                Standard check-in is at <strong>12:00 PM</strong> and check-out is by <strong>12:00 PM</strong> (early check-in or late check-out accommodated subject to chamber availability). Because Pahuna Haveli is a peaceful family residence in central Sardarpura, guests are kindly requested to respect evening quiet hours.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#1E1413", marginBottom: 6 }}>
                3. Homemade Breakfast &amp; Made-to-Order Mewari Meals
              </h2>
              <p style={{ margin: 0 }}>
                Fresh home-cooked breakfast is served in the family dining hall each morning. Hygienic, homestyle Rajasthani and Indian vegetarian lunches/dinners are freshly prepared to guest spice and dietary preferences with advance notice.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#1E1413", marginBottom: 6 }}>
                4. Contact Pahuna Haveli
              </h2>
              <p style={{ margin: 0 }}>
                211, Sardarpura, Near Hanuman Mandir, Udaipur, Rajasthan 313001 · WhatsApp / Phone:{" "}
                <a href="tel:+918003383887" style={{ color: "#7B262B", fontWeight: 600 }}>
                  +91 80033 83887
                </a>{" "}
                /{" "}
                <a href="tel:+919810878855" style={{ color: "#7B262B", fontWeight: 600 }}>
                  +91 98108 78855
                </a>{" "}
                · Email:{" "}
                <a href="mailto:sangeetakush74@gmail.com" style={{ color: "#7B262B", fontWeight: 600 }}>
                  sangeetakush74@gmail.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
