import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "WCAG 2.2 Level AA Accessibility Statement & Privacy Policy — CPSNL"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/cpsnl/privacy"
  }
};

export default function CpsnlPrivacyPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#F8F8FA",
        color: "#131C26",
        padding: "clamp(32px, 6vw, 72px) 20px",
        fontFamily: "var(--font-sans)"
      }}
    >
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        <Link
          href="/preview/cpsnl"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            color: "#0D2D53",
            fontWeight: 800,
            fontSize: "0.9rem",
            textDecoration: "none",
            marginBottom: 24
          }}
        >
          <ArrowLeft size={16} />
          <span>Back to CPSNL</span>
        </Link>

        <article
          style={{
            background: "#FFFFFF",
            borderRadius: 24,
            border: "1px solid rgba(13,45,83,0.14)",
            padding: "clamp(26px, 4.5vw, 48px)"
          }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#146841", fontSize: "0.78rem", fontWeight: 800, marginBottom: 10 }}>
            <ShieldCheck size={16} />
            <span>WCAG 2.2 LEVEL AA CONFORMANCE · MEDICAL ACT, 2011 · ATIPPA / PIPEDA PRIVACY</span>
          </div>

          <h1 style={{ fontSize: "clamp(1.75rem, 3.4vw, 2.35rem)", margin: "0 0 18px", color: "#0D2D53" }}>
            Accessibility Statement, Conformance Record &amp; Privacy Notice
          </h1>

          <div style={{ display: "grid", gap: 20, fontSize: "0.93rem", lineHeight: 1.68, color: "#485463" }}>
            <section>
              <h2 style={{ fontSize: "1.06rem", color: "#131C26", marginBottom: 6 }}>
                1. WCAG 2.2 Level AA Conformance (Visual Identity &amp; Website)
              </h2>
              <p style={{ margin: 0 }}>
                The College of Physicians and Surgeons of Newfoundland and Labrador (CPSNL) is
                committed to full <strong>WCAG 2.2 Level AA</strong> accessibility across its visual
                identity system, responsive website components, forms, and downloadable public
                documents. Status indicators, alerts, and charts never rely on colour alone to
                communicate meaning, and all templates are verified via automated testing plus
                manual keyboard-only, screen-reader (NVDA/VoiceOver), and 400% reflow testing.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.06rem", color: "#131C26", marginBottom: 6 }}>
                2. Requesting Accessible Formats &amp; Reporting Barriers
              </h2>
              <p style={{ margin: 0 }}>
                Members of the public, patients, applicants, and registrants may request any
                standard, discipline decision, or complaint form in an alternative accessible format
                by contacting{" "}
                <a href="mailto:cpsnl@cpsnl.ca" style={{ color: "#0D2D53", fontWeight: 700 }}>
                  cpsnl@cpsnl.ca
                </a>{" "}
                or calling <strong>(709) 726-8546</strong> / toll-free{" "}
                <strong>1-844-701-8330</strong>.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.06rem", color: "#131C26", marginBottom: 6 }}>
                3. Privacy, Consent &amp; Public Register Governance
              </h2>
              <p style={{ margin: 0 }}>
                CPSNL collects and protects personal and health-regulatory information strictly in
                accordance with the <em>Medical Act, 2011</em> and applicable Newfoundland and
                Labrador privacy legislation. Cookie consent controls and encrypted form submissions
                protect all public and registrant inquiries.
              </p>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
