import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "404 Page Not Found / Página No Encontrada — California Human Development"
  }
};

export default function ChdNotFoundPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#4E1120",
        color: "#FAF7F2",
        display: "grid",
        placeItems: "center",
        padding: "32px 20px",
        fontFamily: "var(--font-sans)"
      }}
    >
      <div
        style={{
          maxWidth: 580,
          width: "100%",
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(243,180,63,0.38)",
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
            background: "rgba(243,180,63,0.2)",
            color: "#F3B43F",
            display: "grid",
            placeItems: "center",
            margin: "0 auto 14px"
          }}
        >
          <Compass size={25} />
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "#F3B43F", fontWeight: 700 }}>
          404 · WE&rsquo;RE HERE TO HELP · ESTAMOS AQUÍ PARA AYUDARLE
        </div>
        <h1 style={{ fontSize: "clamp(1.65rem, 3.8vw, 2.2rem)", margin: "10px 0 12px" }}>
          This link moved / Este enlace cambió
        </h1>
        <p style={{ margin: "0 0 24px", fontSize: "0.92rem", lineHeight: 1.6, opacity: 0.88 }}>
          Return to CHD&rsquo;s bilingual program &amp; 31-county office finder, or call{" "}
          <strong>707-523-1155</strong> (TTY/TDD California Relay: <strong>711</strong>).
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
          <Link
            href="/preview/chd"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "12px 20px",
              borderRadius: 999,
              background: "#F3B43F",
              color: "#4E1120",
              fontWeight: 850,
              fontSize: "0.9rem",
              textDecoration: "none"
            }}
          >
            <ArrowLeft size={15} />
            <span>CHD Programs · Programas</span>
          </Link>
          <a
            href="tel:+17075231155"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "12px 20px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.3)",
              color: "#FAF7F2",
              fontWeight: 750,
              fontSize: "0.9rem",
              textDecoration: "none"
            }}
          >
            <Phone size={15} />
            <span>707-523-1155 (TTY 711)</span>
          </a>
        </div>
      </div>
    </main>
  );
}
