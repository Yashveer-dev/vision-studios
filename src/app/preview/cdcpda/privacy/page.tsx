import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute:
      "Privacy Policy & Public Records (RCW 42.56) — Central District Community Preservation & Development Authority (CDCPDA)"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/cdcpda/privacy"
  },
  description:
    "Website privacy practices, donor data stewardship, and Washington Public Records Act (RCW 42.56) transparency notice for the Central District Community Preservation & Development Authority (CDCPDA)."
};

export default function CdcpdaPrivacyPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#F8F6F1",
        color: "#151A18",
        padding: "clamp(32px, 6vw, 72px) 20px",
        fontFamily: "var(--font-sans)"
      }}
    >
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <Link
          href="/preview/cdcpda"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            color: "#008756",
            fontWeight: 600,
            fontSize: "0.9rem",
            textDecoration: "none",
            marginBottom: 26
          }}
        >
          <ArrowLeft size={16} />
          <span>Back to CDCPDA &amp; The McKinney Center</span>
        </Link>

        <article
          style={{
            background: "#FFFFFF",
            borderRadius: 24,
            border: "1px solid rgba(21,26,24,0.12)",
            padding: "clamp(26px, 4.5vw, 48px)"
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              color: "#008756",
              fontSize: "0.78rem",
              fontWeight: 700,
              marginBottom: 10
            }}
          >
            <ShieldCheck size={16} />
            <span>PRIVACY, DATA STEWARDSHIP &amp; WASHINGTON PUBLIC RECORDS ACT</span>
          </div>

          <h1 style={{ fontSize: "clamp(1.85rem, 3.6vw, 2.5rem)", margin: "0 0 18px" }}>
            Privacy Policy &amp; Public Authority Disclosure
          </h1>

          <div style={{ display: "grid", gap: 20, fontSize: "0.94rem", lineHeight: 1.7, color: "#414B47" }}>
            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#151A18", marginBottom: 6 }}>
                1. Organization Identity
              </h2>
              <p style={{ margin: 0 }}>
                This website is operated by the{" "}
                <strong>
                  Central District Community Preservation &amp; Development Authority (CDCPDA)
                </strong>
                , a public authority chartered by the Washington State Legislature under{" "}
                <strong>RCW 43.167</strong> and steward of{" "}
                <strong>The McKinney Center for Community &amp; Economic Development</strong> at
                2120 S Jackson St, Seattle, WA 98144.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#151A18", marginBottom: 6 }}>
                2. Information Collected &amp; Third-Party Platforms
              </h2>
              <p style={{ margin: 0 }}>
                Information voluntarily submitted through space rental inquiries, building tour
                requests, Constant Contact newsletter sign-ups, or the SOIC/SVI Alumni Oral History
                Archive is used strictly to fulfill community programming and tenant stewardship.
                Charitable contributions are processed securely through our designated partners —{" "}
                <strong>Classy</strong> (recurring monthly giving) and the{" "}
                <strong>Seattle Parks Foundation</strong> (one-time gifts) — and CDCPDA never
                stores payment card credentials on this server.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#151A18", marginBottom: 6 }}>
                3. Washington Public Records Act (RCW 42.56)
              </h2>
              <p style={{ margin: 0 }}>
                As a Washington state-chartered public authority, records prepared, owned, used, or
                retained by the CDCPDA relating to the conduct of public business may be subject to
                disclosure under the Washington Public Records Act (RCW 42.56), subject to statutory
                exemptions protecting personal privacy. Public records requests may be submitted in
                writing to{" "}
                <a href="mailto:info@cdcpda.org" style={{ color: "#008756", fontWeight: 600 }}>
                  info@cdcpda.org
                </a>
                .
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.08rem", color: "#151A18", marginBottom: 6 }}>
                4. Accessibility Commitment (WCAG 2.1 Level AA)
              </h2>
              <p style={{ margin: 0 }}>
                CDCPDA is committed to ensuring digital accessibility for elders, youth, and people
                with disabilities across all devices and screen readers in accordance with WCAG 2.1
                Level AA guidelines. To request accommodations or alternative document formats,
                contact{" "}
                <a href="mailto:info@cdcpda.org" style={{ color: "#008756", fontWeight: 600 }}>
                  info@cdcpda.org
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
