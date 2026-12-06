import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Privacy, Refund & Guest Stay Policy — Adi's Home Kalasa"
  },
  openGraph: {
    title: "Guest Privacy & Stay Policy — Adi's Home Kalasa",
    description:
      "3-day full-refund cancellation policy, check-in timings, and waterfall safety guidelines for Adi's Home, Kalasa, Chikmagalur.",
    images: ["/images/adis-home/hero-house.webp"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Guest Privacy & Stay Policy — Adi's Home Kalasa",
    description:
      "3-day full-refund cancellation policy, check-in timings, and waterfall safety guidelines for Adi's Home, Kalasa, Chikmagalur.",
    images: ["/images/adis-home/hero-house.webp"]
  },
  description:
    "Guest privacy, 3-day full-refund cancellation policy, check-in timings, and house guidelines for Adi's Home Waterfall Homestay, Kalasa, Chikmagalur."
};

export default function AdisHomePrivacyPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F7F4EC",
        color: "#14201C",
        padding: "clamp(32px, 6vw, 72px) 20px"
      }}
    >
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <Link
          href="/preview/adis-home"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            color: "#172924",
            fontWeight: 600,
            fontSize: "0.9rem",
            textDecoration: "none",
            marginBottom: 28
          }}
        >
          <ArrowLeft size={16} />
          <span>Back to Adi&rsquo;s Home Kalasa</span>
        </Link>

        <div
          style={{
            background: "#FCFBF8",
            border: "1px solid rgba(23,41,36,0.12)",
            borderRadius: 22,
            padding: "clamp(24px, 4vw, 44px)"
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              color: "#2C5546",
              fontSize: "0.78rem",
              fontWeight: 700,
              marginBottom: 10
            }}
          >
            <ShieldCheck size={16} />
            <span>PRIVACY, CANCELLATION &amp; GUEST POLICY</span>
          </div>

          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.9rem, 4vw, 2.6rem)", margin: "0 0 18px" }}>
            Adi&rsquo;s Home — Guest Privacy &amp; Stay Terms
          </h1>

          <div style={{ display: "grid", gap: 20, fontSize: "0.94rem", lineHeight: 1.7, color: "#364640" }}>
            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#14201C", marginBottom: 6 }}>
                1. Guest Privacy &amp; Government Photo ID
              </h2>
              <p style={{ margin: 0 }}>
                When you inquire or confirm a reservation with Hosts Adi &amp; Sunil via WhatsApp (<code>+91 99802 47888</code>) or phone (<code>+91 79751 47879</code>), your name, contact number, and travel dates are used strictly to manage your stay and meal preparation. In accordance with Karnataka hospitality regulations, valid government photo identification is verified at check-in for adult guests. We never sell or share guest details with third parties.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#14201C", marginBottom: 6 }}>
                2. Check-In, Check-Out, Access &amp; Waterfall Safety
              </h2>
              <p style={{ margin: 0 }}>
                Standard check-in is from <strong>11:30 AM – 12:00 PM</strong> and check-out is by <strong>11:00 AM</strong>. Direct tarmac road access leads to courtyard car parking, supported by 24×7 power backup, hot water, WiFi, and pure-veg/Malnad meal prep to order. Guests visiting Soormane Waterfalls (3-minute walk) and our private natural stream are requested to exercise caution on wet rocks during monsoon showers and supervise children at all times.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#14201C", marginBottom: 6 }}>
                3. Direct Booking &amp; 3-Day Full Refund Policy
              </h2>
              <p style={{ margin: 0 }}>
                Cancellations made <strong>at least 3 days prior to arrival</strong> receive a <strong>100% full refund</strong> (or complimentary date reschedule). Cancellations within the final 3 days before arrival are non-refundable as rooms and fresh Malnad provisions are reserved exclusively for your group. Pet-friendly stays are welcomed with prior notice.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#14201C", marginBottom: 6 }}>
                4. Contact Our Kalasa Desk
              </h2>
              <p style={{ margin: 0 }}>
                Adi&rsquo;s Home, Abbugoduge, Near Soormane Waterfalls, Kalasa, Mudigere Taluk, Chikkamagaluru District, Karnataka 577124 · WhatsApp / Phone:{" "}
                <a href="tel:+919980247888" style={{ color: "#172924", fontWeight: 600 }}>
                  +91 99802 47888
                </a>{" "}
                /{" "}
                <a href="tel:+917975147879" style={{ color: "#172924", fontWeight: 600 }}>
                  +91 79751 47879
                </a>{" "}
                · Email:{" "}
                <a href="mailto:AdiVibeHomestay@gmail.com" style={{ color: "#172924", fontWeight: 600 }}>
                  AdiVibeHomestay@gmail.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
