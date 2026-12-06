import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Privacy & Guest Stay Policy — Greenhouse Homestay Coorg"
  },
  openGraph: {
    title: "Guest Privacy & Stay Policy — Greenhouse Homestay Coorg",
    description:
      "Direct UPI booking terms, check-in/check-out guidelines, and estate etiquette for Greenhouse Homestay Coorg.",
    images: ["/images/greenhouse/room-cottage.webp"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Guest Privacy & Stay Policy — Greenhouse Homestay Coorg",
    description:
      "Direct UPI booking terms, check-in/check-out guidelines, and estate etiquette for Greenhouse Homestay Coorg.",
    images: ["/images/greenhouse/room-cottage.webp"]
  },
  description:
    "Guest data privacy, direct UPI booking terms, check-in/check-out guidelines, and estate etiquette for Greenhouse Homestay Coorg."
};

export default function GreenhousePrivacyPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F6F4EC",
        color: "#182316",
        padding: "clamp(32px, 6vw, 72px) 20px"
      }}
    >
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <Link
          href="/preview/greenhouse-coorg"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            color: "#1E331B",
            fontWeight: 600,
            fontSize: "0.9rem",
            textDecoration: "none",
            marginBottom: 28
          }}
        >
          <ArrowLeft size={16} />
          <span>Back to Greenhouse Homestay Coorg</span>
        </Link>

        <div
          style={{
            background: "#FCFBF7",
            border: "1px solid rgba(30,51,27,0.12)",
            borderRadius: 22,
            padding: "clamp(24px, 4vw, 44px)"
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              color: "#4B711D",
              fontSize: "0.78rem",
              fontWeight: 700,
              marginBottom: 10
            }}
          >
            <ShieldCheck size={16} />
            <span>PRIVACY, RESERVATIONS &amp; GUEST POLICY</span>
          </div>

          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.9rem, 4vw, 2.6rem)", margin: "0 0 18px" }}>
            Greenhouse Homestay — Guest Privacy &amp; Stay Terms
          </h1>

          <div style={{ display: "grid", gap: 20, fontSize: "0.94rem", lineHeight: 1.7, color: "#364433" }}>
            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#182316", marginBottom: 6 }}>
                1. Guest Information &amp; Government ID
              </h2>
              <p style={{ margin: 0 }}>
                When you inquire via WhatsApp (<code>+91 93806 95521</code>) or book online through our Zotel reservation partner, we collect only your name, phone number, email address, and stay dates solely to confirm your reservation. As required by Karnataka hospitality regulations, valid government photo ID (Aadhaar, Passport, Driving Licence, or Voter ID) is verified upon check-in for all adult guests. Guest records are never sold or shared with third-party marketers.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#182316", marginBottom: 6 }}>
                2. Check-In, Check-Out &amp; Estate Hours
              </h2>
              <p style={{ margin: 0 }}>
                Standard check-in begins at <strong>1:00 PM (13:00)</strong> and check-out is by <strong>11:00 AM</strong>. Early check-in or late check-out is happily accommodated subject to room availability. Outdoor campfire and music hours follow Kodagu district quiet-hour guidelines out of respect for surrounding wildlife and plantation neighbours.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#182316", marginBottom: 6 }}>
                3. Direct Estate Tariff &amp; Flexible Reschedule Support
              </h2>
              <p style={{ margin: 0 }}>
                Direct reservations via WhatsApp or our Zotel UPI engine receive our privileged 20% direct estate tariff inclusive of GST and complimentary breakfast. While standard instant-discount bookings on Zotel are non-refundable, guests booking directly with Host Zayan on WhatsApp receive complimentary 72-hour date-reschedule credit for family, group, and villa buyout stays subject to calendar availability.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#182316", marginBottom: 6 }}>
                4. Contact Our Estate Desk
              </h2>
              <p style={{ margin: 0 }}>
                Greenhouse Homestay, Dubare Road, near Elephant Camp, Kushalnagar, Kodagu (Coorg), Karnataka 571234 · Phone / WhatsApp:{" "}
                <a href="tel:+919380695521" style={{ color: "#1E331B", fontWeight: 600 }}>
                  +91 93806 95521
                </a>{" "}
                · Email:{" "}
                <a href="mailto:greenhomestay400@gmail.com" style={{ color: "#1E331B", fontWeight: 600 }}>
                  greenhomestay400@gmail.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
