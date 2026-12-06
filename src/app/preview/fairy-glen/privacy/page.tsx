import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Guest Privacy, Cancellation & Bungalow Policy — Fairy Glen Coonoor"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/fairy-glen/privacy"
  },
  description:
    "Check-in timings, 7-day 100% refund cancellation policy, heirloom meal pre-order notice, and house guidelines for Fairy Glen, Hatherly Road, Coonoor.",
  openGraph: {
    title: "Guest Privacy & Bungalow Policy — Fairy Glen Coonoor",
    description:
      "Official check-in, 7-day full-refund policy & bungalow guidelines for Fairy Glen, Coonoor.",
    images: ["/images/fairy-glen/hero-colonial-bungalow.webp"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Guest Privacy & Bungalow Policy — Fairy Glen Coonoor",
    description:
      "Official check-in, 7-day full-refund policy & bungalow guidelines for Fairy Glen, Coonoor.",
    images: ["/images/fairy-glen/hero-colonial-bungalow.webp"]
  }
};

export default function FairyGlenPrivacyPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F7F4EC",
        color: "#15201A",
        padding: "clamp(32px, 6vw, 72px) 20px"
      }}
    >
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <Link
          href="/preview/fairy-glen"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            color: "#14241C",
            fontWeight: 600,
            fontSize: "0.9rem",
            textDecoration: "none",
            marginBottom: 28
          }}
        >
          <ArrowLeft size={16} />
          <span>Back to Fairy Glen Coonoor</span>
        </Link>

        <div
          style={{
            background: "#FCFBF8",
            border: "1px solid rgba(201,164,97,0.3)",
            borderRadius: 22,
            padding: "clamp(24px, 4vw, 44px)"
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              color: "#2A4738",
              fontSize: "0.78rem",
              fontWeight: 700,
              marginBottom: 10
            }}
          >
            <ShieldCheck size={16} />
            <span>GUEST PRIVACY, CANCELLATION &amp; BUNGALOW POLICY</span>
          </div>

          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.9rem, 4vw, 2.6rem)", margin: "0 0 18px" }}>
            Fairy Glen — Guest Stay &amp; Privacy Terms
          </h1>

          <div style={{ display: "grid", gap: 20, fontSize: "0.94rem", lineHeight: 1.7, color: "#3E4A42" }}>
            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#15201A", marginBottom: 6 }}>
                1. Exclusive Privacy &amp; Government ID
              </h2>
              <p style={{ margin: 0 }}>
                Fairy Glen is reserved exclusively as an entire 2-bedroom colonial bungalow (maximum 4 adults + 2 children) so your family or group enjoys complete privacy across the cottage, verandah, and manicured gardens. Valid government photo identification is verified at check-in for all adult guests.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#15201A", marginBottom: 6 }}>
                2. Check-In, Extra Beds &amp; House Guidelines
              </h2>
              <p style={{ margin: 0 }}>
                Standard check-in is from <strong>12:00 PM</strong> and check-out is by <strong>12:00 PM</strong>. Baby cribs (0–1 yr) are complimentary upon request, and extra beds are available at <strong>₹500 per person/night</strong>. Indoor smoking and pets are not permitted (a designated outdoor smoking area is provided). Driver accommodation is not available on-site, though nearby stays can be arranged at an additional charge.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#15201A", marginBottom: 6 }}>
                3. Complimentary Breakfast &amp; 24-Hour Heirloom Dining Notice
              </h2>
              <p style={{ margin: 0 }}>
                Daily Continental Breakfast is included in your stay tariff. Home-cooked generational lunches and dinners (signature biryanis, kebabs, and vegetarian curries prepared fresh by Head Chef Regina) require placing your menu order <strong>24 hours in advance</strong>.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#15201A", marginBottom: 6 }}>
                4. Cancellation Policy &amp; Contact Desk
              </h2>
              <p style={{ margin: 0 }}>
                Cancellations made <strong>7 days or more before check-in</strong> receive a <strong>100% full refund</strong>; <strong>3–6 days prior</strong> receive a <strong>50% refund</strong>; cancellations within 3 days of arrival are non-refundable. Address: 56, Spring Glen, Hatherly Road, Alwarpet, Coonoor, The Nilgiris, Tamil Nadu 643101 · WhatsApp / Phone:{" "}
                <a href="tel:+919845169609" style={{ color: "#2A4738", fontWeight: 600 }}>
                  +91 98451 69609
                </a>{" "}
                · Email:{" "}
                <a href="mailto:uzma@prestigeconstructions.com" style={{ color: "#2A4738", fontWeight: 600 }}>
                  uzma@prestigeconstructions.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
