import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Guest Privacy, Reservations & Estate Policy — The Woodpecker Estate Coorg"
  },
  openGraph: {
    title: "Guest Privacy & Estate Policy — The Woodpecker Estate Coorg",
    description:
      "Check-in guidelines, Valley Dining Pavilion hours, pet & BYOB policy, and Maps route for The Woodpecker Estate, Madikeri, Coorg.",
    images: ["/images/woodpecker-estate/timber-villa.webp"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Guest Privacy & Estate Policy — The Woodpecker Estate Coorg",
    description:
      "Check-in guidelines, Valley Dining Pavilion hours, pet & BYOB policy, and Maps route for The Woodpecker Estate, Madikeri, Coorg.",
    images: ["/images/woodpecker-estate/timber-villa.webp"]
  },
  description:
    "Check-in guidelines, Valley Dining Pavilion hours, pet & BYOB policy, Maps route, and reservation terms for The Woodpecker Estate, Madikeri, Coorg."
};

export default function WoodpeckerPrivacyPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F4EFE7",
        color: "#18130F",
        padding: "clamp(32px, 6vw, 72px) 20px"
      }}
    >
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <Link
          href="/preview/woodpecker-estate"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            color: "#16110D",
            fontWeight: 600,
            fontSize: "0.9rem",
            textDecoration: "none",
            marginBottom: 28
          }}
        >
          <ArrowLeft size={16} />
          <span>Back to The Woodpecker Estate</span>
        </Link>

        <div
          style={{
            background: "#FAF7F2",
            border: "1px solid rgba(200,149,90,0.28)",
            borderRadius: 22,
            padding: "clamp(24px, 4vw, 44px)"
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              color: "#8C5B2B",
              fontSize: "0.78rem",
              fontWeight: 700,
              marginBottom: 10
            }}
          >
            <ShieldCheck size={16} />
            <span>GUEST PRIVACY, RESERVATIONS &amp; ESTATE ETIQUETTE</span>
          </div>

          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.9rem, 4vw, 2.6rem)", margin: "0 0 18px" }}>
            The Woodpecker Estate — Guest Stay &amp; Privacy Terms
          </h1>

          <div style={{ display: "grid", gap: 20, fontSize: "0.94rem", lineHeight: 1.7, color: "#433A32" }}>
            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#18130F", marginBottom: 6 }}>
                1. Guest Privacy &amp; Government ID
              </h2>
              <p style={{ margin: 0 }}>
                When you message our Estate Desk on WhatsApp (<code>+91 82176 70210</code>) or reserve via our live Zotel booking partner, your contact details and stay preferences are used exclusively to coordinate your arrival, dining preferences, and guided estate experiences. Valid government photo ID is verified upon arrival for all adult guests in accordance with Kodagu hospitality regulations. Unmarried couples and local IDs are welcome.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#18130F", marginBottom: 6 }}>
                2. Check-In, Quiet Hours &amp; Wilderness Safety
              </h2>
              <p style={{ margin: 0 }}>
                Standard check-in is from <strong>1:15 PM</strong> and check-out is by <strong>11:00 AM</strong>. Families with children are warmly welcomed (extra child tariff ₹750/night, or up to 8 adults + children in the 3BHK Canadian Timber Villa); please supervise children on elevated 20–40 ft treehouse/machaan decks and along the guided 800m Private Waterfall trail. Because The Woodpecker Estate sits inside 9 acres of rainforest and coffee plantation at 4,500 ft, quiet hours are observed from <strong>9:30 PM – 9:00 AM</strong>. Pets are welcomed with prior notice.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#18130F", marginBottom: 6 }}>
                3. Valley Dining Pavilion, Pre-Orders &amp; BYOB
              </h2>
              <p style={{ margin: 0 }}>
                All published room tariffs include complimentary morning breakfast and single-estate Bella (jaggery) coffee at the Valley Dining Pavilion (<strong>7:30 AM – 10:00 AM</strong>). Freshly cooked pure-veg, Kodava, Indian, and Chinese lunches/dinners are prepared to order with 1-day advance notice via our caretaker&rsquo;s menu. Outside food is not permitted; BYOB beverages are welcome and glassware is provided.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#18130F", marginBottom: 6 }}>
                4. Arrival Route &amp; Estate Desk
              </h2>
              <p style={{ margin: 0 }}>
                <strong>Navigation tip:</strong> Search <em>&ldquo;Woodpecker Estate Madikeri, Coorg&rdquo;</em> on Google Maps (please do not select &ldquo;WP Homestay&rdquo;, which is a separate property). Address: Galibeedu–Kaloor Road, Paati Bus Stop, Madikeri, Kodagu, Karnataka 571201 · WhatsApp (preferred prior to calling):{" "}
                <a href="https://wa.me/918217670210" style={{ color: "#8C5B2B", fontWeight: 600 }}>
                  +91 82176 70210
                </a>{" "}
                · Email:{" "}
                <a href="mailto:the.woodpecker.estate.coorg@gmail.com" style={{ color: "#8C5B2B", fontWeight: 600 }}>
                  the.woodpecker.estate.coorg@gmail.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
