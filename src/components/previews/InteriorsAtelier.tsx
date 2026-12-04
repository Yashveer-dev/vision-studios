"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Calculator, Film, MessageCircle } from "lucide-react";
import {
  buildWhatsappHref,
  type InteriorsPreviewConfig
} from "@/lib/studio-data";

const UNIT_SIZES = [
  { id: "studio", label: "Studio", mult: 1.0, sqft: "450–650 sq.ft" },
  { id: "1br", label: "1BR Apt", mult: 1.4, sqft: "750–1,050 sq.ft" },
  { id: "2br", label: "2BR Apt", mult: 1.95, sqft: "1,250–1,650 sq.ft" },
  { id: "villa", label: "3BR+ / Villa", mult: 2.9, sqft: "2,600–5,500+ sq.ft" }
] as const;

export function InteriorsAtelier({ config }: { config: InteriorsPreviewConfig }) {
  const [customBrand, setCustomBrand] = useState(config.brandName);
  const [customCity, setCustomCity] = useState(config.city);
  const [customPhone, setCustomPhone] = useState(config.whatsappDisplay);
  const [activeCollectionIdx, setActiveCollectionIdx] = useState(0);
  const [pkgIdx, setPkgIdx] = useState(0);
  const [unitIdx, setUnitIdx] = useState(1);
  const [neighborhood, setNeighborhood] = useState(config.neighborhoods[0]);
  const [clientName, setClientName] = useState("");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const f = q.get("for")?.trim();
    if (f) setCustomBrand(f);
    const c = q.get("city")?.trim();
    if (c) {
      setCustomCity(c);
      setNeighborhood(c);
    }
    const p = q.get("phone")?.trim();
    if (p) setCustomPhone(p);
  }, []);

  const activeCol = config.collections[activeCollectionIdx] ?? config.collections[0];
  const activePkg = config.packages[pkgIdx] ?? config.packages[0];
  const activeUnit = UNIT_SIZES[unitIdx] ?? UNIT_SIZES[1];

  const estLow = Math.round((activePkg.baseUsd * activeUnit.mult) / 500) * 500;
  const estHigh = Math.round((estLow * 1.28) / 500) * 500;

  const brief = [
    `Hello ${customBrand},`,
    `I would like to schedule a property walkthrough / scope quote:`,
    `Name: ${clientName.trim() || "Property Owner"}`,
    `Package: ${activePkg.name} (${activePkg.daysLabel})`,
    `Property Size: ${activeUnit.label} (${activeUnit.sqft})`,
    `Property Type: ${neighborhood}`,
    `Preferred Aesthetic: ${activeCol.name}`,
    `Estimator Range: $${estLow.toLocaleString("en-US")} – $${estHigh.toLocaleString("en-US")}`
  ].join("\n");

  const waUrl = buildWhatsappHref(config.whatsappNumber, brief);

  return (
    <div className="w-interiors">
      {/* High-Contrast VISION Studios Claim Bar */}
      <div className="vs-claim-bar">
        <div className="vs-claim-inner">
          <span className="vs-claim-left">
            <span className="vs-claim-dot" aria-hidden="true" />
            <span>
              Interior &amp; Architecture Edition
              {customBrand !== config.brandName ? ` · Preview for ${customBrand}` : " · by VISION Studios"}
            </span>
          </span>
          <div className="vs-claim-actions">
            <Link href={`/?for=${encodeURIComponent(customBrand)}`} className="vs-claim-back">
              VISION Studios
            </Link>
            <Link
              href={`/?for=${encodeURIComponent(customBrand)}#commission`}
              className="vs-claim-cta"
            >
              <span>Launch in 48h ($1,000 + $50/mo)</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* Minimal Architectural Header */}
      <header className="in-header">
        <div className="pv-wrap in-header-inner">
          <span className="in-wordmark">{customBrand}</span>
          <span className="in-hoods">{config.neighborhoods.slice(0, 4).join(" · ")}</span>
          <a href="#estimator" className="in-btn-bronze" style={{ minHeight: 40, padding: "0 16px" }}>
            <Calculator size={15} />
            <span>Project Estimator</span>
          </a>
        </div>
      </header>

      <main>
        {/* 65/35 Full-Bleed Architectural Split Hero */}
        <section className="in-hero-split">
          <div className="in-hero-photo">
            <img src={config.heroImage} alt={config.heroAlt} />
            <span className="in-spec-stamp">{config.heroSpecTag}</span>
          </div>

          <div className="in-hero-col">
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.74rem",
                color: "var(--in-bronze)"
              }}
            >
              {config.founderNote}
            </span>
            <h1 className="in-h1">
              {config.headline} <em>{config.headlineAccent}</em>
            </h1>
            <p
              style={{
                margin: 0,
                fontSize: "0.96rem",
                color: "rgba(237, 231, 221, 0.78)",
                lineHeight: 1.56
              }}
            >
              {config.subheadline}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 8 }}>
              <a href="#estimator" className="in-btn-bronze">
                <span>Estimate Your Property (AED)</span>
                <ArrowUpRight size={15} />
              </a>
              <a
                href="#collections"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: 46,
                  padding: "0 18px",
                  borderRadius: 4,
                  border: "1px solid var(--in-line-dark)",
                  color: "var(--in-ivory)",
                  textDecoration: "none",
                  fontSize: "0.84rem"
                }}
              >
                Explore Material Palettes
              </a>
            </div>
          </div>
        </section>

        {/* Interactive Material & Collection Swatch Bar */}
        <section id="collections" className="in-band">
          <div className="pv-wrap">
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-serif)",
                fontWeight: 400,
                fontSize: "clamp(2rem, 3.8vw, 3.1rem)",
                lineHeight: 1.05
              }}
            >
              Signature collections &amp; material palettes
            </h2>

            <div className="in-swatch-grid">
              <div>
                <div className="in-swatch-tabs" role="tablist">
                  {config.collections.map((col, idx) => (
                    <button
                      key={col.id}
                      type="button"
                      role="tab"
                      aria-selected={activeCollectionIdx === idx}
                      className="in-swatch-tab"
                      onClick={() => setActiveCollectionIdx(idx)}
                    >
                      {col.name}
                    </button>
                  ))}
                </div>

                <h3
                  style={{
                    margin: "22px 0 8px",
                    fontFamily: "var(--font-serif)",
                    fontSize: "2rem",
                    fontWeight: 400
                  }}
                >
                  {activeCol.name}
                </h3>
                <p style={{ margin: 0, color: "var(--in-muted)", fontSize: "0.95rem" }}>
                  {activeCol.mood}
                </p>

                <div className="in-chips-palette" aria-label="Material swatches">
                  {activeCol.swatches.map((hex, i) => (
                    <div
                      key={`${hex}-${i}`}
                      className="in-color-chip"
                      style={{ background: hex }}
                      title={activeCol.materials[i]}
                    />
                  ))}
                </div>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 8,
                    marginTop: 14,
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.74rem",
                    color: "var(--in-muted)"
                  }}
                >
                  {activeCol.materials.map((m) => (
                    <span
                      key={m}
                      style={{
                        padding: "4px 10px",
                        background: "var(--in-card)",
                        border: "1px solid var(--in-line)"
                      }}
                    >
                      {m}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    marginTop: 18,
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.78rem",
                    color: "var(--in-ink)"
                  }}
                >
                  Typical completion: <strong>{activeCol.turnaround}</strong>
                </div>
              </div>

              <div style={{ borderRadius: 6, overflow: "hidden", border: "1px solid var(--in-line)" }}>
                <img
                  src={activeCol.image}
                  alt={activeCol.name}
                  style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Architectural Lookbook Plates with Neighborhood + Area (m² / sq.ft) */}
        <section className="in-band" style={{ background: "var(--in-card)" }}>
          <div className="pv-wrap">
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-serif)",
                fontWeight: 400,
                fontSize: "clamp(1.9rem, 3.6vw, 3rem)"
              }}
            >
              Spatial plates
            </h2>
            <div className="in-plates-grid">
              {config.plates.map((plate) => (
                <article key={plate.number} className="in-plate">
                  <img src={plate.image} alt={plate.title} />
                  <div className="in-plate-meta">
                    <div>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.72rem",
                          color: "#7d5a32"
                        }}
                      >
                        PLATE {plate.number}
                      </span>
                      <div style={{ fontWeight: 600, fontSize: "1.02rem", marginTop: 2 }}>
                        {plate.title}
                      </div>
                    </div>
                    <div
                      style={{
                        textAlign: "right",
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.74rem",
                        color: "var(--in-muted)"
                      }}
                    >
                      <div>{plate.area}</div>
                      <div>{plate.timeline}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Dubai Turnkey Fit-Out & Airbnb Yield Estimator */}
        <section id="estimator" className="in-band in-band-dark">
          <div className="pv-wrap in-estimator-grid">
            <div className="in-dark-card">
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.74rem",
                  color: "var(--in-bronze)"
                }}
              >
                INTERACTIVE DUBAI FIT-OUT &amp; YIELD ESTIMATOR
              </div>
              <h2
                style={{
                  margin: "8px 0 0",
                  fontFamily: "var(--font-serif)",
                  fontWeight: 400,
                  fontSize: "2rem",
                  color: "var(--in-ivory)"
                }}
              >
                Configure your space
              </h2>

              <div className="field-group">
                <span className="field-label" style={{ color: "rgba(237,231,221,0.65)" }}>
                  1. Scope tier
                </span>
                <div className="chip-row">
                  {config.packages.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      className="in-dark-chip"
                      aria-pressed={pkgIdx === idx}
                      onClick={() => setPkgIdx(idx)}
                    >
                      {p.name} ({p.daysLabel})
                    </button>
                  ))}
                </div>
              </div>

              <div className="field-group">
                <span className="field-label" style={{ color: "rgba(237,231,221,0.65)" }}>
                  2. Property size
                </span>
                <div className="chip-row">
                  {UNIT_SIZES.map((u, idx) => (
                    <button
                      key={u.id}
                      type="button"
                      className="in-dark-chip"
                      aria-pressed={unitIdx === idx}
                      onClick={() => setUnitIdx(idx)}
                    >
                      {u.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field-group">
                <span className="field-label" style={{ color: "rgba(237,231,221,0.65)" }}>
                  3. Dubai neighborhood
                </span>
                <div className="chip-row">
                  {config.neighborhoods.map((hood) => (
                    <button
                      key={hood}
                      type="button"
                      className="in-dark-chip"
                      aria-pressed={neighborhood === hood}
                      onClick={() => setNeighborhood(hood)}
                    >
                      {hood}
                    </button>
                  ))}
                </div>
              </div>

              <label className="field-group">
                <span className="field-label" style={{ color: "rgba(237,231,221,0.65)" }}>
                  4. Your name or tower
                </span>
                <input
                  type="text"
                  className="in-dark-input"
                  placeholder="e.g. Omar · Marina Gate Tower 2"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                />
              </label>
            </div>

            {/* Live Output Card */}
            <div className="in-dark-card">
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.74rem",
                  color: "var(--in-bronze)"
                }}
              >
                ESTIMATED TURNKEY BRIEF · {activeUnit.sqft}
              </div>

                <div
                  className="num"
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(2rem, 3.6vw, 3rem)",
                    color: "var(--in-ivory)",
                    marginTop: 10,
                    lineHeight: 1.05
                  }}
                >
                  ${estLow.toLocaleString("en-US")} – ${estHigh.toLocaleString("en-US")} USD
                </div>

                <div
                  style={{
                    marginTop: 14,
                    padding: "10px 12px",
                    borderRadius: 6,
                    border: "1px solid var(--in-line-dark)",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: "0.78rem",
                    color: "var(--in-bronze)"
                  }}
                >
                  <Film size={15} />
                  <span>Cinematic 3D / Room Walkthrough Film ($1,000 Standalone or Bundled)</span>
                </div>

              <div
                style={{
                  marginTop: 18,
                  borderTop: "1px solid var(--in-line-dark)",
                  paddingTop: 14,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  fontSize: "0.88rem"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "rgba(237,231,221,0.65)" }}>Selected package</span>
                  <strong>{activePkg.name}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "rgba(237,231,221,0.65)" }}>Target handover</span>
                  <strong>{activePkg.daysLabel}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "rgba(237,231,221,0.65)" }}>Projected value lift</span>
                  <strong style={{ color: "var(--in-bronze)" }}>{activePkg.upliftPct}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                  <span style={{ color: "rgba(237,231,221,0.65)" }}>Preferred aesthetic</span>
                  <strong style={{ textAlign: "right" }}>{activeCol.name}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                  <span style={{ color: "rgba(237,231,221,0.65)" }}>Included</span>
                  <span style={{ textAlign: "right" }}>{activePkg.bonus}</span>
                </div>
              </div>

              <div style={{ marginTop: 24 }}>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="in-btn-bronze"
                  style={{ width: "100%" }}
                >
                  <MessageCircle size={16} />
                  <span>Send Pre-Qualified Brief to {config.whatsappDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer
        style={{
          padding: "26px 0",
          background: "var(--in-dark)",
          borderTop: "1px solid var(--in-line-dark)",
          fontSize: "0.8rem",
          color: "rgba(237, 231, 221, 0.72)"
        }}
      >
        <div
          className="pv-wrap"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 12
          }}
        >
          <span>
            © 2026 {customBrand} · {customCity}
          </span>
          <span>
            {config.hours.map((h) => `${h.day}: ${h.time}`).join(" · ")} · {customPhone}
          </span>
        </div>
      </footer>
    </div>
  );
}
