import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "404 Page Not Found — Housing Assistance Council (Ruralhome.org)"
  }
};

export default function HacNotFoundPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0A273B",
        color: "#FAF8F3",
        display: "grid",
        placeItems: "center",
        padding: "32px 20px",
        fontFamily: "var(--font-sans)"
      }}
    >
      <div
        style={{
          maxWidth: 560,
          width: "100%",
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(242,184,48,0.34)",
          borderRadius: 26,
          padding: "clamp(28px, 5vw, 46px)",
          textAlign: "center"
        }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 99,
            background: "rgba(242,184,48,0.18)",
            color: "#F2B830",
            display: "grid",
            placeItems: "center",
            margin: "0 auto 14px"
          }}
        >
          <Compass size={25} />
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "#F2B830", fontWeight: 700 }}>
          404 · RURALHOME.ORG RESOURCE REDIRECT
        </div>
        <h1 style={{ fontSize: "clamp(1.75rem, 4vw, 2.3rem)", margin: "10px 0 12px" }}>
          This legacy PDF or page URL moved—let&rsquo;s get you there fast.
        </h1>
        <p style={{ margin: "0 0 24px", fontSize: "0.93rem", lineHeight: 1.6, opacity: 0.86 }}>
          Search HAC&rsquo;s full-text indexed research &amp; lending library, or contact our
          Washington, DC desk directly at (202) 842-8600.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
          <Link
            href="/preview/ruralhome"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "12px 20px",
              borderRadius: 999,
              background: "#F2B830",
              color: "#0A273B",
              fontWeight: 800,
              fontSize: "0.9rem",
              textDecoration: "none"
            }}
          >
            <ArrowLeft size={15} />
            <span>Search HAC Resources &amp; Loans</span>
          </Link>
          <a
            href="tel:+12028428600"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "12px 20px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.28)",
              color: "#FAF8F3",
              fontWeight: 700,
              fontSize: "0.9rem",
              textDecoration: "none"
            }}
          >
            <Phone size={15} />
            <span>Call (202) 842-8600</span>
          </a>
        </div>
      </div>
    </main>
  );
}
