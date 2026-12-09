import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Lock, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Notice of Privacy Practices (HIPAA, 42 CFR Part 2 & Zero-Tracking Policy) — Lund Vermont"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/lund-vt/privacy"
  },
  description:
    "HIPAA (45 CFR Part 164), 42 CFR Part 2 substance use confidentiality, Blackbaud donor security, and strict zero-ad-pixel website privacy policy for Lund Family Center, Inc."
};

export default function LundPrivacyPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#FAF8F4",
        color: "#1A2024",
        padding: "clamp(32px, 6vw, 72px) 20px",
        fontFamily: "var(--font-sans)"
      }}
    >
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        <Link
          href="/preview/lund-vt"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            color: "#860719",
            fontWeight: 700,
            fontSize: "0.9rem",
            textDecoration: "none",
            marginBottom: 24
          }}
        >
          <ArrowLeft size={16} />
          <span>Back to Lund Vermont</span>
        </Link>

        <article
          style={{
            background: "#FFFFFF",
            borderRadius: 24,
            border: "1px solid rgba(26,32,36,0.12)",
            padding: "clamp(26px, 4.5vw, 48px)"
          }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#146C43", fontSize: "0.78rem", fontWeight: 700, marginBottom: 10 }}>
            <Lock size={15} />
            <span>HIPAA · 42 CFR PART 2 · ZERO THIRD-PARTY AD TRACKING ON CLINICAL PAGES</span>
          </div>

          <h1 style={{ fontSize: "clamp(1.85rem, 3.6vw, 2.5rem)", margin: "0 0 18px" }}>
            Lund Website Privacy Policy &amp; Notice of Privacy Practices
          </h1>

          <div style={{ display: "grid", gap: 20, fontSize: "0.94rem", lineHeight: 1.7, color: "#434E55" }}>
            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#1A2024", marginBottom: 6 }}>
                1. Strict Separation of Clinical / Family Pathways from Web Analytics
              </h2>
              <p style={{ margin: 0 }}>
                To protect the dignity and confidentiality of Vermonters seeking clinical treatment,
                pregnancy options counseling, adoption services, or family support,{" "}
                <strong>
                  Lund prohibits advertising pixels, remarketing tags, session-replay scripts, and
                  third-party tracking
                </strong>{" "}
                on all client, family, and referral workflows. Sensitive inquiries and referrals are
                processed exclusively through Lund-approved, BAA-covered encrypted platforms and are
                never transmitted to Google Analytics or external marketing tools.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#1A2024", marginBottom: 6 }}>
                2. HIPAA (45 CFR Part 164) &amp; Federal SUD Confidentiality (42 CFR Part 2)
              </h2>
              <p style={{ margin: 0 }}>
                Protected health information and substance use disorder treatment records maintained
                by Lund are protected by federal law under HIPAA, HITECH, and{" "}
                <strong>42 CFR Part 2</strong>. For questions regarding your clinical privacy rights
                or to request our full Notice of Privacy Practices, contact Lund&rsquo;s Privacy Officer
                at{" "}
                <a href="mailto:lundcst@lundvt.org" style={{ color: "#860719", fontWeight: 700 }}>
                  lundcst@lundvt.org
                </a>{" "}
                or call <strong>(802) 864-7467</strong>.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#1A2024", marginBottom: 6 }}>
                3. Donor Security (Blackbaud Merchant Services)
              </h2>
              <p style={{ margin: 0 }}>
                Online charitable gifts to Lund Family Center, Inc. (EIN 03-0179434) are processed
                directly via PCI-compliant <strong>Blackbaud Merchant Services</strong>. Lund never
                sells, rents, or trades donor personal information.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#1A2024", marginBottom: 6 }}>
                4. Digital Accessibility (WCAG 2.1 Level AA)
              </h2>
              <p style={{ margin: 0 }}>
                Lund is committed to WCAG 2.1 Level AA accessibility across desktop, tablet, mobile,
                and assistive technologies. Contact{" "}
                <a href="mailto:info@lundvt.org" style={{ color: "#860719", fontWeight: 700 }}>
                  info@lundvt.org
                </a>{" "}
                or <strong>(800) 639-1741</strong> for assistance.
              </p>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
