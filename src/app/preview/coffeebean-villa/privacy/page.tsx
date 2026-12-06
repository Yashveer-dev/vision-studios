import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Guest Privacy, Refund & Stay Policy — CoffeeBean Villa Sakleshpur"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/coffeebean-villa/privacy"
  },
  description:
    "Check-in timings, separate Veg & Non-Veg Malnad kitchen guidelines, child & driver policies, and refund terms for CoffeeBean Villa, Heddaravalli, Sakleshpur.",
  openGraph: {
    title: "Guest Privacy & Stay Policy — CoffeeBean Villa Sakleshpur",
    description:
      "Official check-in, separate Veg/Non-Veg Malnad kitchen, child & driver stay guidelines for CoffeeBean Villa, Sakleshpur.",
    images: ["/images/coffeebean-villa/hero-villa-twilight.webp"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Guest Privacy & Stay Policy — CoffeeBean Villa Sakleshpur",
    description:
      "Official check-in, separate Veg/Non-Veg Malnad kitchen, child & driver stay guidelines for CoffeeBean Villa, Sakleshpur.",
    images: ["/images/coffeebean-villa/hero-villa-twilight.webp"]
  }
};

export default function CoffeeBeanPrivacyPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F6F2EA",
        color: "#1B1410",
        padding: "clamp(32px, 6vw, 72px) 20px"
      }}
    >
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <Link
          href="/preview/coffeebean-villa"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            color: "#1B120E",
            fontWeight: 600,
            fontSize: "0.9rem",
            textDecoration: "none",
            marginBottom: 28
          }}
        >
          <ArrowLeft size={16} />
          <span>Back to CoffeeBean Villa Sakleshpur</span>
        </Link>

        <div
          style={{
            background: "#FBF9F4",
            border: "1px solid rgba(207,161,91,0.28)",
            borderRadius: 22,
            padding: "clamp(24px, 4vw, 44px)"
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              color: "#5A2D1E",
              fontSize: "0.78rem",
              fontWeight: 700,
              marginBottom: 10
            }}
          >
            <ShieldCheck size={16} />
            <span>GUEST PRIVACY, DINING &amp; RESERVATION POLICY</span>
          </div>

          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.9rem, 4vw, 2.6rem)", margin: "0 0 18px" }}>
            CoffeeBean Villa — Guest Stay &amp; Privacy Terms
          </h1>

          <div style={{ display: "grid", gap: 20, fontSize: "0.94rem", lineHeight: 1.7, color: "#443A32" }}>
            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#1B1410", marginBottom: 6 }}>
                1. Guest Privacy &amp; Government Photo ID
              </h2>
              <p style={{ margin: 0 }}>
                When you inquire via WhatsApp with Host Dhanush VK (<code>+91 74063 39977</code> / <code>+91 91104 45164</code>) or book online through our eZee reservation engine, your contact details and stay dates are used solely to coordinate your accommodation and dining preferences. Valid government photo identification is verified at check-in for all adult guests. Guest records are never sold or shared with third-party marketers.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#1B1410", marginBottom: 6 }}>
                2. Check-In, Children, Free Driver Stay &amp; Estate Etiquette
              </h2>
              <p style={{ margin: 0 }}>
                Standard check-in begins at <strong>12:30 PM</strong> and check-out is by <strong>11:30 AM</strong>. Children below <strong>5 years stay complimentary</strong> (with age proof), and children aged <strong>5–12 years</strong> are charged at <strong>50% of the adult tariff</strong>. Driver accommodation is provided <strong>complimentary</strong> (all 3 driver meals available at nominal ₹300/day). Pet-friendly stays are welcomed with prior notice; outdoor music is restricted at night to respect endemic Western Ghats wildlife.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#1B1410", marginBottom: 6 }}>
                3. Separate Vegetarian &amp; Non-Vegetarian Malnad Kitchens
              </h2>
              <p style={{ margin: 0 }}>
                CoffeeBean Villa operates <strong>strictly separate Vegetarian and Non-Vegetarian kitchens with separate utensils</strong>. Unlimited home-cooked Malnad buffets, Jain meals, and light infant/children&rsquo;s dishes are freshly prepared on site. Guests carrying personal beverages (BYOB) are assisted with refrigeration, ice, and glassware.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#1B1410", marginBottom: 6 }}>
                4. Cancellation, Refund &amp; Contact Desk
              </h2>
              <p style={{ margin: 0 }}>
                Cancellations made within 48 hours of booking (where check-in is at least 30 days away) qualify for a full refund processed within 7–8 business days; advances for dates within 30 days of arrival are non-refundable as plantation suites and fresh provisions are held exclusively for your group. Address: #5, NH-75 Highway, Ankihally Post, Heddaravalli, Via Biccod, Sakleshpur Taluk, Hassan District, Karnataka 573215 · WhatsApp / Phone:{" "}
                <a href="tel:+917406339977" style={{ color: "#5A2D1E", fontWeight: 600 }}>
                  +91 74063 39977
                </a>{" "}
                /{" "}
                <a href="tel:+919110445164" style={{ color: "#5A2D1E", fontWeight: 600 }}>
                  +91 91104 45164
                </a>{" "}
                · Email:{" "}
                <a href="mailto:bookings@coffeebeanvilla.com" style={{ color: "#5A2D1E", fontWeight: 600 }}>
                  bookings@coffeebeanvilla.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
