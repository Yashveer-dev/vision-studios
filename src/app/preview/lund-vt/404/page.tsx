import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "404 Page Not Found — Lund Vermont"
  }
};

export default function LundNotFoundPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#1C242B",
        color: "#FAF8F4",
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
          border: "1px solid rgba(245,123,32,0.34)",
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
            background: "rgba(245,123,32,0.18)",
            color: "#F57B20",
            display: "grid",
            placeItems: "center",
            margin: "0 auto 14px"
          }}
        >
          <Compass size={25} />
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "#FCB900", fontWeight: 700 }}>
          404 · WE&rsquo;RE STILL HERE TO HELP
        </div>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.35rem)", margin: "10px 0 12px" }}>
          This link moved, but support is one click away.
        </h1>
        <p style={{ margin: "0 0 24px", fontSize: "0.94rem", lineHeight: 1.6, opacity: 0.84 }}>
          If you or a family you work with needs immediate assistance anywhere in Vermont, call our
          toll-free line or jump straight to Lund&rsquo;s program &amp; document directory.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
          <Link
            href="/preview/lund-vt"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "12px 20px",
              borderRadius: 999,
              background: "#F57B20",
              color: "#15191C",
              fontWeight: 800,
              fontSize: "0.9rem",
              textDecoration: "none"
            }}
          >
            <ArrowLeft size={15} />
            <span>Lund Programs &amp; Search</span>
          </Link>
          <a
            href="tel:+18006391741"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "12px 20px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.28)",
              color: "#FAF8F4",
              fontWeight: 700,
              fontSize: "0.9rem",
              textDecoration: "none"
            }}
          >
            <Phone size={15} />
            <span>Call (800) 639-1741</span>
          </a>
        </div>
      </div>
    </main>
  );
}
