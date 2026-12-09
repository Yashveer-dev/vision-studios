import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Member Privacy & Data Protection Policy — Idaho School Nutrition Association (ISNA)"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/idaho-sna/privacy"
  },
  description:
    "Wild Apricot member record privacy, school district consolidated billing security, and data governance policy for the Idaho School Nutrition Association (ISNA)."
};

export default function IdahoSnaPrivacyPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#FAF7F0",
        color: "#132026",
        padding: "clamp(32px, 6vw, 72px) 20px",
        fontFamily: "var(--font-sans)"
      }}
    >
      <div style={{ maxWidth: 780, margin: "0 auto" }}>
        <Link
          href="/preview/idaho-sna"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            color: "#00685B",
            fontWeight: 700,
            fontSize: "0.9rem",
            textDecoration: "none",
            marginBottom: 24
          }}
        >
          <ArrowLeft size={16} />
          <span>Back to Idaho School Nutrition Association</span>
        </Link>

        <article
          style={{
            background: "#FFFFFF",
            borderRadius: 24,
            border: "1px solid rgba(16,61,91,0.12)",
            padding: "clamp(26px, 4.5vw, 46px)"
          }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#00685B", fontSize: "0.78rem", fontWeight: 700, marginBottom: 10 }}>
            <ShieldCheck size={16} />
            <span>MEMBER PRIVACY &amp; WILD APRICOT DATA GOVERNANCE</span>
          </div>

          <h1 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.45rem)", color: "#103D5B", margin: "0 0 18px" }}>
            Idaho School Nutrition Association — Privacy Policy
          </h1>

          <div style={{ display: "grid", gap: 18, fontSize: "0.94rem", lineHeight: 1.7, color: "#425259" }}>
            <section>
              <h2 style={{ fontSize: "1.06rem", color: "#103D5B", marginBottom: 6 }}>
                1. Member &amp; School District Roster Confidentiality
              </h2>
              <p style={{ margin: 0 }}>
                The Idaho School Nutrition Association (ISNA) protects all individual member,
                School District-Owned Membership (SDM), and chapter officer records stored within
                our Wild Apricot association management environment and synced with the national
                School Nutrition Association (SNA). Member contact lists are restricted strictly to
                authorized association business and approved Platinum partner communications in
                accordance with ISNA Bylaws.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.06rem", color: "#103D5B", marginBottom: 6 }}>
                2. Event Registration &amp; Payment Security
              </h2>
              <p style={{ margin: 0 }}>
                Registrations for the Annual State Conference, Boise Food Show, and industry
                sponsorships are processed over encrypted TLS connections via PCI-DSS compliant
                payment gateways. ISNA never stores raw credit card numbers on website servers.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.06rem", color: "#103D5B", marginBottom: 6 }}>
                3. Ownership &amp; Contact
              </h2>
              <p style={{ margin: 0 }}>
                ISNA retains 100% administrative ownership of its domain (<code>idahosna.org</code>),
                member records, and educational publications. For privacy or membership questions,
                contact ISNA President Rene Osman at{" "}
                <a href="mailto:osmarene@snakeriver.org" style={{ color: "#00685B", fontWeight: 700 }}>
                  osmarene@snakeriver.org
                </a>
                .
              </p>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
