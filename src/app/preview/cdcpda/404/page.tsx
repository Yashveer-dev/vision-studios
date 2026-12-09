import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Building2, Calendar, Compass, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "404 Page Not Found — Central District Community Preservation & Development Authority (CDCPDA)"
  }
};

export default function CdcpdaNotFoundPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0E241C",
        color: "#F8F6F1",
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
          background: "#143127",
          border: "1px solid rgba(237,170,80,0.3)",
          borderRadius: 26,
          padding: "clamp(28px, 5vw, 48px)",
          textAlign: "center"
        }}
      >
        <div
          style={{
            width: 54,
            height: 54,
            borderRadius: 99,
            background: "rgba(237,170,80,0.16)",
            color: "#EDAA50",
            display: "grid",
            placeItems: "center",
            margin: "0 auto 16px"
          }}
        >
          <Compass size={26} />
        </div>

        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "#EDAA50", fontWeight: 700 }}>
          404 · PAGE MOVED DURING CONTENT AUDIT
        </div>

        <h1 style={{ fontSize: "clamp(1.85rem, 4vw, 2.45rem)", margin: "10px 0 12px", lineHeight: 1.12 }}>
          Let&rsquo;s guide you back to 22nd &amp; Jackson.
        </h1>

        <p style={{ margin: "0 0 24px", fontSize: "0.94rem", lineHeight: 1.6, color: "rgba(248,246,241,0.8)" }}>
          Legacy links from the retired WordPress layout have been reorganized under the Central
          District Community Preservation &amp; Development Authority (CDCPDA) digital hub.
        </p>

        <div style={{ display: "grid", gap: 10, textAlign: "left", marginBottom: 24 }}>
          <Link
            href="/preview/cdcpda#rent-space"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "12px 16px",
              borderRadius: 14,
              background: "rgba(255,255,255,0.06)",
              color: "#F8F6F1",
              textDecoration: "none",
              fontSize: "0.88rem",
              fontWeight: 600
            }}
          >
            <Building2 size={16} style={{ color: "#EDAA50" }} />
            <span>Rent Space or Tour The McKinney Center</span>
          </Link>
          <Link
            href="/preview/cdcpda#events"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "12px 16px",
              borderRadius: 14,
              background: "rgba(255,255,255,0.06)",
              color: "#F8F6F1",
              textDecoration: "none",
              fontSize: "0.88rem",
              fontWeight: 600
            }}
          >
            <Calendar size={16} style={{ color: "#EDAA50" }} />
            <span>McKinney Centennial Events &amp; Opportunity Fair</span>
          </Link>
          <Link
            href="/preview/cdcpda#governance"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "12px 16px",
              borderRadius: 14,
              background: "rgba(255,255,255,0.06)",
              color: "#F8F6F1",
              textDecoration: "none",
              fontSize: "0.88rem",
              fontWeight: 600
            }}
          >
            <FileText size={16} style={{ color: "#EDAA50" }} />
            <span>Public Board Meetings, Records &amp; Active RFPs</span>
          </Link>
        </div>

        <Link
          href="/preview/cdcpda"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "12px 22px",
            borderRadius: 999,
            background: "#EDAA50",
            color: "#111815",
            fontWeight: 700,
            fontSize: "0.9rem",
            textDecoration: "none"
          }}
        >
          <ArrowLeft size={15} />
          <span>Return to CDCPDA Homepage</span>
        </Link>
      </div>
    </main>
  );
}
