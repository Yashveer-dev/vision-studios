import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Privacy Policy, Civil Rights & Equal Opportunity Lender — Housing Assistance Council"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/ruralhome/privacy"
  },
  description:
    "Civil Rights compliance, Equal Opportunity Provider/Employer/Lender notice, donor privacy, and WCAG 2.2 Level AA digital accessibility commitment for the Housing Assistance Council (ruralhome.org)."
};

export default function HacPrivacyPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#FAF8F3",
        color: "#152028",
        padding: "clamp(32px, 6vw, 72px) 20px",
        fontFamily: "var(--font-sans)"
      }}
    >
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        <Link
          href="/preview/ruralhome"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            color: "#0F3D5C",
            fontWeight: 750,
            fontSize: "0.9rem",
            textDecoration: "none",
            marginBottom: 24
          }}
        >
          <ArrowLeft size={16} />
          <span>Back to Housing Assistance Council (Ruralhome.org)</span>
        </Link>

        <article
          style={{
            background: "#FFFFFF",
            borderRadius: 24,
            border: "1px solid rgba(15,61,92,0.14)",
            padding: "clamp(26px, 4.5vw, 48px)"
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              color: "#1D5B38",
              fontSize: "0.78rem",
              fontWeight: 750,
              marginBottom: 10
            }}
          >
            <ShieldCheck size={16} />
            <span>EQUAL OPPORTUNITY PROVIDER, EMPLOYER &amp; LENDER · WCAG 2.2 LEVEL AA</span>
          </div>

          <h1 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.45rem)", margin: "0 0 18px", color: "#0F3D5C" }}>
            Privacy Policy, Civil Rights &amp; Accessibility Statement
          </h1>

          <div style={{ display: "grid", gap: 20, fontSize: "0.94rem", lineHeight: 1.7, color: "#4A5660" }}>
            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#152028", marginBottom: 6 }}>
                1. Equal Opportunity Provider, Employer, and CDFI Lender
              </h2>
              <p style={{ margin: 0 }}>
                The Housing Assistance Council (HAC) is an equal opportunity provider, employer, and
                lender. In accordance with federal civil rights law and U.S. Department of
                Agriculture (USDA) and U.S. Department of Housing and Urban Development (HUD) civil
                rights regulations and policies, HAC is prohibited from discriminating on the basis
                of race, color, national origin, religion, sex, disability, age, marital status,
                family/parental status, or income derived from a public assistance program.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#152028", marginBottom: 6 }}>
                2. Analytics, Donor Security &amp; Zero Data Resale
              </h2>
              <p style={{ margin: 0 }}>
                HAC collects privacy-respecting site engagement analytics solely to measure research
                downloads, webinar registrations, and resource findability. Charitable contributions
                are processed via PCI-DSS compliant Give Lively encryption, and HAC never sells,
                rents, or trades subscriber, borrower, or donor personal information.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#152028", marginBottom: 6 }}>
                3. WCAG 2.2 Level AA Accessibility Commitment
              </h2>
              <p style={{ margin: 0 }}>
                Ruralhome.org is engineered and manually tested to conform to{" "}
                <strong>WCAG 2.2 Level AA</strong> accessibility standards across desktop, tablet,
                screen readers, keyboard navigation, and low-bandwidth rural mobile connections. If
                you need any research report, dataset, or loan application in an alternative format,
                please email{" "}
                <a href="mailto:hac@ruralhome.org" style={{ color: "#0F3D5C", fontWeight: 700 }}>
                  hac@ruralhome.org
                </a>{" "}
                or call <strong>(202) 842-8600</strong>.
              </p>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
