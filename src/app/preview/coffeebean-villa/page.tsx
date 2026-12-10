import type { Metadata } from "next";
import Link from "next/link";
import { Lock } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Private Preview Window Closed — VISION Studios"
  },
  robots: {
    index: false,
    follow: false
  }
};

export default function CoffeeBeanVillaVaultedPage() {
  return (
    <main
      style={{
        minHeight: "100svh",
        background: "#121514",
        color: "#F6F4EE",
        display: "grid",
        placeItems: "center",
        padding: "28px 20px",
        fontFamily: "var(--font-sans)"
      }}
    >
      <div
        style={{
          maxWidth: 520,
          width: "100%",
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: 24,
          padding: "clamp(28px, 5vw, 44px)",
          textAlign: "center"
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 99,
            background: "rgba(218, 165, 82, 0.16)",
            color: "#E4B363",
            display: "grid",
            placeItems: "center",
            margin: "0 auto 14px"
          }}
        >
          <Lock size={22} />
        </div>

        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.73rem",
            letterSpacing: "0.08em",
            color: "#E4B363",
            fontWeight: 600,
            marginBottom: 8
          }}
        >
          PRIVATE STAGING VAULT · PREVIEW WINDOW CLOSED
        </div>

        <h1
          style={{
            fontSize: "clamp(1.55rem, 3.6vw, 2.05rem)",
            lineHeight: 1.15,
            fontWeight: 700,
            margin: "0 0 12px"
          }}
        >
          This complimentary staging preview has been archived.
        </h1>

        <p
          style={{
            margin: "0 0 24px",
            fontSize: "0.92rem",
            lineHeight: 1.62,
            color: "rgba(246, 244, 238, 0.76)"
          }}
        >
          The completed production build for <strong>CoffeeBean Villa</strong> is safely stored in
          VISION Studios&rsquo; staging vault and ready for instant custom-domain deployment upon
          kickoff confirmation.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
          <a
            href="mailto:desk@odinsystems.in?subject=Activate%20CoffeeBean%20Villa%20Domain%20Build"
            style={{
              padding: "11px 20px",
              borderRadius: 999,
              background: "#F6F4EE",
              color: "#121514",
              fontWeight: 700,
              fontSize: "0.86rem",
              textDecoration: "none"
            }}
          >
            Activate Build · desk@odinsystems.in
          </a>
          <Link
            href="/"
            style={{
              padding: "11px 18px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.22)",
              color: "#F6F4EE",
              fontWeight: 600,
              fontSize: "0.86rem",
              textDecoration: "none"
            }}
          >
            VISION Studios Showcase →
          </Link>
        </div>
      </div>
    </main>
  );
}
