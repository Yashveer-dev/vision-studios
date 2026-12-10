import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Accessibility Statement, Nondiscrimination, Language Access & VPAT — California Human Development"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/chd/privacy"
  }
};

export default function ChdAccessibilityCompliancePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#FAF7F2",
        color: "#181E22",
        padding: "clamp(32px, 6vw, 72px) 20px",
        fontFamily: "var(--font-sans)"
      }}
    >
      <div style={{ maxWidth: 840, margin: "0 auto" }}>
        <Link
          href="/preview/chd"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            color: "#7C1D34",
            fontWeight: 800,
            fontSize: "0.9rem",
            textDecoration: "none",
            marginBottom: 24
          }}
        >
          <ArrowLeft size={16} />
          <span>Back to California Human Development · Volver a CHD</span>
        </Link>

        <article
          style={{
            background: "#FFFFFF",
            borderRadius: 24,
            border: "1px solid rgba(124,29,52,0.16)",
            padding: "clamp(26px, 4.5vw, 48px)"
          }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#1E5C42", fontSize: "0.78rem", fontWeight: 800, marginBottom: 10 }}>
            <ShieldCheck size={16} />
            <span>WCAG 2.1 LEVEL AA · REHAB ACT SEC. 504 &amp; 508 · WIOA SEC. 188 (29 CFR PART 38) · VPAT</span>
          </div>

          <h1 style={{ fontSize: "clamp(1.75rem, 3.4vw, 2.35rem)", margin: "0 0 18px", color: "#7C1D34" }}>
            Accessibility Statement, Nondiscrimination &amp; Language Access Notice (EN / ES)
          </h1>

          <div style={{ display: "grid", gap: 20, fontSize: "0.93rem", lineHeight: 1.68, color: "#4C565E" }}>
            <section>
              <h2 style={{ fontSize: "1.06rem", color: "#181E22", marginBottom: 6 }}>
                1. WCAG 2.1 Level AA &amp; Accessibility Conformance Report (VPAT 2.4)
              </h2>
              <p style={{ margin: 0 }}>
                California Human Development (CHD) is committed to ensuring digital accessibility for
                people with disabilities in conformance with <strong>WCAG 2.1 Level AA</strong>,
                Sections 504 and 508 of the Rehabilitation Act, and{" "}
                <strong>Section 188 of WIOA (29 CFR Part 38)</strong>. A formal Accessibility
                Conformance Report (VPAT 2.4 Revised Section 508 / WCAG Edition) is maintained at
                launch and re-verified quarterly throughout the support term.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.06rem", color: "#181E22", marginBottom: 6 }}>
                2. Equal Opportunity, Auxiliary Aids &amp; California Relay Service (711)
              </h2>
              <p style={{ margin: "0 0 8px" }}>
                <strong>English:</strong> CHD is an equal opportunity employer/program. Auxiliary
                aids and services, and information in alternative formats (large print, audio,
                accessible PDF, or sign language interpretation), are available upon request at no
                cost to individuals with disabilities. Call <strong>(707) 523-1155</strong> or use
                TTY/TDD through the <strong>California Relay Service by dialing 711</strong>.
              </p>
              <p style={{ margin: 0 }}>
                <strong>Español:</strong> CHD es un empleador/programa con igualdad de oportunidades.
                Ayudas y servicios auxiliares, así como documentos en formatos alternativos, están
                disponibles gratuitamente a solicitud para personas con discapacidades. Llame al{" "}
                <strong>(707) 523-1155</strong> o marque <strong>711</strong> para el Servicio de
                Retransmisión de California (TTY/TDD).
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.06rem", color: "#181E22", marginBottom: 6 }}>
                3. Language Access (English · Español · ਪੰਜਾਬੀ · ASL) &amp; Barrier Reporting
              </h2>
              <p style={{ margin: 0 }}>
                Free language assistance services are available to individuals with limited English
                proficiency across all 31 CHD counties. To report a digital accessibility barrier or
                request an alternative format, call <strong>(707) 523-1155</strong> (or{" "}
                <strong>711</strong> TTY/TDD) and CHD will respond within two business days.
              </p>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
