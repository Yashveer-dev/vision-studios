import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#F7F6F2",
        color: "#111214",
        display: "grid",
        placeItems: "center",
        padding: "32px 20px"
      }}
    >
      <div
        style={{
          maxWidth: 520,
          textAlign: "center",
          background: "#FFFFFF",
          border: "1px solid rgba(17,18,20,0.09)",
          borderRadius: 24,
          padding: "clamp(28px, 5vw, 48px)",
          boxShadow: "0 18px 44px rgba(17,18,20,0.05)"
        }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 999,
            background: "rgba(31, 78, 61, 0.1)",
            color: "#1F4E3D",
            display: "grid",
            placeItems: "center",
            margin: "0 auto 16px"
          }}
        >
          <Compass size={24} />
        </div>

        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.74rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#1F4E3D",
            fontWeight: 600
          }}
        >
          404 · Off the Estate Trail
        </div>

        <h1
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(2rem, 4.5vw, 2.75rem)",
            fontWeight: 400,
            margin: "10px 0 12px",
            lineHeight: 1.1
          }}
        >
          This page drifted into the mist.
        </h1>

        <p
          style={{
            margin: "0 0 24px",
            color: "#57606A",
            fontSize: "0.94rem",
            lineHeight: 1.6
          }}
        >
          The link you followed may have moved or been mistyped. Head back to
          explore our live flagships and direct-booking sanctuaries.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              minHeight: 44,
              padding: "0 20px",
              borderRadius: 999,
              background: "#111214",
              color: "#F7F6F2",
              fontWeight: 600,
              fontSize: "0.88rem",
              textDecoration: "none"
            }}
          >
            <ArrowLeft size={15} />
            <span>VISION Studios Home</span>
          </Link>
          <Link
            href="/preview/greenhouse-coorg"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              minHeight: 44,
              padding: "0 20px",
              borderRadius: 999,
              border: "1px solid rgba(17,18,20,0.16)",
              color: "#111214",
              fontWeight: 600,
              fontSize: "0.88rem",
              textDecoration: "none"
            }}
          >
            <span>Greenhouse Coorg Preview</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
