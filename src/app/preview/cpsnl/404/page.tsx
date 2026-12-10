import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "404 Page Not Found — CPSNL"
  }
};

export default function CpsnlNotFoundPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#081C35",
        color: "#F8F8FA",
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
          border: "1px solid rgba(234,179,56,0.36)",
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
            background: "rgba(234,179,56,0.18)",
            color: "#EAB338",
            display: "grid",
            placeItems: "center",
            margin: "0 auto 14px"
          }}
        >
          <Compass size={25} />
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "#EAB338", fontWeight: 700 }}>
          404 · CPSNL PUBLIC RESOURCE REDIRECT
        </div>
        <h1 style={{ fontSize: "clamp(1.7rem, 3.8vw, 2.25rem)", margin: "10px 0 12px" }}>
          This standard or page moved—find what you need below.
        </h1>
        <p style={{ margin: "0 0 24px", fontSize: "0.92rem", lineHeight: 1.6, opacity: 0.86 }}>
          Search the Public Register of Physicians &amp; Physician Assistants, access Standards of
          Practice, or call CPSNL in St. John&rsquo;s at (709) 726-8546.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
          <Link
            href="/preview/cpsnl"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "12px 20px",
              borderRadius: 999,
              background: "#EAB338",
              color: "#081C35",
              fontWeight: 850,
              fontSize: "0.9rem",
              textDecoration: "none"
            }}
          >
            <ArrowLeft size={15} />
            <span>CPSNL Register &amp; Standards</span>
          </Link>
          <a
            href="tel:+17097268546"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "12px 20px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.28)",
              color: "#F8F8FA",
              fontWeight: 750,
              fontSize: "0.9rem",
              textDecoration: "none"
            }}
          >
            <Phone size={15} />
            <span>(709) 726-8546</span>
          </a>
        </div>
      </div>
    </main>
  );
}
