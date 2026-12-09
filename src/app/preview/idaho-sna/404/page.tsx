import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "404 Page Not Found — Idaho School Nutrition Association (ISNA)"
  }
};

export default function IdahoSnaNotFoundPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#103D5B",
        color: "#FAF7F0",
        display: "grid",
        placeItems: "center",
        padding: "32px 20px",
        fontFamily: "var(--font-sans)"
      }}
    >
      <div
        style={{
          maxWidth: 540,
          width: "100%",
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(226,155,33,0.36)",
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
            background: "rgba(226,155,33,0.2)",
            color: "#E29B21",
            display: "grid",
            placeItems: "center",
            margin: "0 auto 14px"
          }}
        >
          <Compass size={25} />
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "#E29B21", fontWeight: 700 }}>
          404 · LEGACY STARCHAPTER LINK RETIRED
        </div>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.35rem)", margin: "10px 0 12px" }}>
          This page moved during our Wild Apricot upgrade.
        </h1>
        <p style={{ margin: "0 0 24px", fontSize: "0.93rem", lineHeight: 1.6, opacity: 0.84 }}>
          Old StarChapter links (<code>meetinginfo.php</code>, <code>classifieds.php</code>,{" "}
          <code>form.php</code>) now live inside ISNA&rsquo;s unified Wild Apricot hub.
        </p>
        <Link
          href="/preview/idaho-sna"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "12px 22px",
            borderRadius: 999,
            background: "#E29B21",
            color: "#132026",
            fontWeight: 700,
            fontSize: "0.9rem",
            textDecoration: "none"
          }}
        >
          <ArrowLeft size={15} />
          <span>Return to Idaho SNA Home</span>
        </Link>
      </div>
    </main>
  );
}
