"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Calendar, Check, Film, ShieldCheck } from "lucide-react";
import { WalkthroughShowcase } from "@/components/WalkthroughShowcase";
import {
  STUDIO_INFO,
  type VillaPreviewConfig
} from "@/lib/studio-data";

export function VillaSanctuary({ config }: { config: VillaPreviewConfig }) {
  const [customBrand, setCustomBrand] = useState(config.brandName);
  const [customMonogram, setCustomMonogram] = useState(config.monogram);
  const [customTagline, setCustomTagline] = useState(config.tagline);
  const [suiteIdx, setSuiteIdx] = useState(0);
  const [nights, setNights] = useState(4);
  const [guests, setGuests] = useState(2);
  const [guestName, setGuestName] = useState("");
  const [checkIn, setCheckIn] = useState("");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const f = q.get("for")?.trim();
    if (f) {
      setCustomBrand(f);
      const words = f.replace(/[^A-Za-z0-9 ]/g, "").trim().split(/\s+/).filter(Boolean);
      const mono = words.length >= 2 ? (words[0][0] + words[1][0]).toUpperCase() : f.slice(0, 2).toUpperCase();
      if (mono) setCustomMonogram(mono);
    }
    const c = q.get("city")?.trim();
    if (c) setCustomTagline(`${c} · Direct-Booking Flagship`);
  }, []);

  const suite = config.suites[suiteIdx] ?? config.suites[0];
  const directTotal = suite.nightlyUsd * nights;
  const otaTotal = Math.round(directTotal / (1 - config.commissionPct / 100));
  const savedAmount = otaTotal - directTotal;

  const inquiryBody = [
    `Hello ${customBrand},`,
    `Direct reservation request (0% platform fee):`,
    `Guest: ${guestName.trim() || "Guest"}`,
    `Residence: ${suite.name}`,
    `Stay: ${nights} nights for ${guests} guests${checkIn ? ` (Check-in: ${checkIn})` : ""}`,
    `Direct Rate: $${directTotal.toLocaleString("en-US")} (Saving $${savedAmount.toLocaleString("en-US")} vs OTA)`
  ].join("\n");

  const mailHref = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
    `Direct Stay Demo Inquiry — ${customBrand}`
  )}&body=${encodeURIComponent(inquiryBody)}`;

  return (
    <div className="w-clinic" style={{ background: "#f6f2eb" }}>
      {/* VISION Studios Claim Bar */}
      <div className="vs-claim-bar">
        <div className="vs-claim-inner">
          <span className="vs-claim-left">
            <span className="vs-claim-dot" aria-hidden="true" />
            <span>
              Airbnb &amp; Luxury Villa Flagship
              {customBrand !== config.brandName ? ` · Preview for ${customBrand}` : " · by VISION Studios"}
            </span>
          </span>
          <div className="vs-claim-actions">
            <Link href="/" className="vs-claim-back">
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

      {/* Header */}
      <header className="cl-header" style={{ background: "rgba(246, 242, 235, 0.94)" }}>
        <div className="pv-wrap cl-header-inner">
          <div className="cl-brand">
            <span className="cl-monogram">{customMonogram}</span>
            <div>
              <div className="cl-brand-name">{customBrand}</div>
              <div style={{ fontSize: "0.74rem", color: "var(--cl-muted)" }}>
                {customTagline}
              </div>
            </div>
          </div>

          <nav className="cl-nav" aria-label="Villa navigation">
            <a href="#suites">Residences</a>
            <a href="#direct-calc">Direct Calculator</a>
          </nav>

          <a href="#direct-calc" className="cl-btn" style={{ minHeight: 40, padding: "0 18px" }}>
            <Calendar size={15} />
            <span>Check Direct Rate</span>
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="cl-hero">
          <div className="pv-wrap cl-hero-grid">
            <div>
              <h1 className="cl-h1">
                {config.headline} <em>{config.headlineAccent}</em>
              </h1>
              <p className="cl-sub">{config.subheadline}</p>

              <div className="cl-pills">
                {config.highlights.map((h) => (
                  <span key={h} className="cl-pill">
                    {h}
                  </span>
                ))}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 26 }}>
                <a href="#direct-calc" className="cl-btn">
                  <span>Calculate Direct Savings (18%)</span>
                  <ArrowUpRight size={15} />
                </a>
                <a href="#suites" className="cl-btn cl-btn-ghost">
                  <span>Explore Suites</span>
                </a>
              </div>
            </div>

            <div className="cl-hero-frame">
              <img src={config.heroImage} alt={config.heroAlt} />
              <div className="cl-hero-caption">
                <strong>Direct-Booking Villa Edition</strong>
                <span style={{ color: "var(--cl-emerald)", fontWeight: 600 }}>
                  0% Airbnb / OTA Commission
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Suites Grid */}
        <section id="suites" className="cl-band cl-band-stone">
          <div className="pv-wrap">
            <h2 className="cl-h2">Select your residence</h2>
            <div className="cl-service-grid" style={{ marginTop: 24 }}>
              {config.suites.map((s, idx) => {
                const active = suiteIdx === idx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    className={`cl-service-card ${active ? "is-picked" : ""}`}
                    onClick={() => {
                      setSuiteIdx(idx);
                      document.getElementById("direct-calc")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    <div>
                      <span
                        className="num"
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.74rem",
                          color: "var(--cl-emerald)",
                          fontWeight: 600
                        }}
                      >
                        ${s.nightlyUsd} / night · {s.capacity}
                      </span>
                      <div style={{ fontSize: "1.1rem", fontWeight: 600, marginTop: 6 }}>
                        {s.name}
                      </div>
                      <p
                        style={{
                          margin: "8px 0 0",
                          fontSize: "0.86rem",
                          color: "var(--cl-muted)",
                          lineHeight: 1.5
                        }}
                      >
                        {s.detail}
                      </p>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        paddingTop: 10,
                        borderTop: "1px solid var(--cl-line)",
                        fontSize: "0.78rem",
                        fontWeight: 600,
                        color: "var(--cl-emerald)"
                      }}
                    >
                      <span>{s.perks}</span>
                      {active && <Check size={14} />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Live Cinematic Villa Walkthrough Showcase */}
        <section className="cl-band cl-band-stone">
          <div className="pv-wrap">
            <WalkthroughShowcase priceLabel="$1,000" compact />
          </div>
        </section>

        {/* Direct Zero-Commission Stay Calculator */}
        <section id="direct-calc" className="cl-band">
          <div className="pv-wrap cl-triage-grid">
            <div>
              <h2 className="cl-h2">Instant direct-booking savings</h2>
              <p style={{ margin: "12px 0 0", color: "var(--cl-muted)", fontSize: "0.94rem" }}>
                Guests instantly see how much they save by booking straight on your
                website instead of paying 18% marketplace markups.
              </p>

              <div
                style={{
                  marginTop: 22,
                  padding: 18,
                  borderRadius: 16,
                  background: "var(--cl-surface)",
                  border: "1px solid var(--cl-line)",
                  display: "flex",
                  gap: 12,
                  alignItems: "flex-start"
                }}
              >
                <Film size={20} style={{ color: "var(--cl-emerald)", flexShrink: 0, marginTop: 2 }} />
                <div style={{ fontSize: "0.86rem", color: "var(--cl-muted)" }}>
                  <strong style={{ color: "var(--cl-ink)", display: "block" }}>
                    Cinematic Villa Walkthrough Film ($1,000 Standalone or Bundled)
                  </strong>
                  Turn your property photography &amp; room flow into an indulgent
                  soothing walkthrough film embedded right in your flagship.
                </div>
              </div>

              <div style={{ marginTop: 22, borderTop: "1px solid var(--cl-ink)" }}>
                {config.policies.map((p) => (
                  <div
                    key={p.label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 12,
                      padding: "12px 0",
                      borderBottom: "1px solid var(--cl-line)",
                      fontSize: "0.86rem"
                    }}
                  >
                    <strong>{p.label}</strong>
                    <span style={{ color: "var(--cl-muted)", textAlign: "right" }}>
                      {p.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="cl-triage-card">
              <div style={{ fontWeight: 600, fontSize: "1.12rem" }}>
                Direct Stay Estimator · {suite.name}
              </div>

              <div className="form-grid-2">
                <label className="field-group">
                  <span className="field-label">Nights</span>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    className="field-input num"
                    value={nights}
                    onChange={(e) =>
                      setNights(Math.max(1, Math.min(30, Number(e.target.value) || 1)))
                    }
                  />
                </label>

                <label className="field-group">
                  <span className="field-label">Guests</span>
                  <input
                    type="number"
                    min={1}
                    max={14}
                    className="field-input num"
                    value={guests}
                    onChange={(e) =>
                      setGuests(Math.max(1, Math.min(14, Number(e.target.value) || 1)))
                    }
                  />
                </label>
              </div>

              <div className="form-grid-2">
                <label className="field-group">
                  <span className="field-label">Guest name</span>
                  <input
                    type="text"
                    className="field-input"
                    placeholder="Full name"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                  />
                </label>

                <label className="field-group">
                  <span className="field-label">Preferred check-in</span>
                  <input
                    type="date"
                    className="field-input"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                  />
                </label>
              </div>

              <div
                style={{
                  marginTop: 20,
                  padding: 16,
                  borderRadius: 14,
                  background: "var(--cl-bg)",
                  border: "1px solid var(--cl-line)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  fontSize: "0.88rem"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--cl-muted)" }}>Typical OTA / Airbnb Total</span>
                  <span className="num" style={{ textDecoration: "line-through", color: "var(--cl-muted)" }}>
                    ${otaTotal.toLocaleString("en-US")}
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <strong>Direct Website Rate ({nights} nights)</strong>
                  <strong className="num" style={{ fontSize: "1.35rem" }}>
                    ${directTotal.toLocaleString("en-US")}
                  </strong>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    color: "var(--cl-emerald)",
                    fontWeight: 600
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <ShieldCheck size={15} /> Saved vs 18% Platform Fees
                  </span>
                  <span className="num">${savedAmount.toLocaleString("en-US")}</span>
                </div>
              </div>

              <div style={{ marginTop: 20 }}>
                <a href={mailHref} className="cl-btn" style={{ width: "100%" }}>
                  <span>Request Direct Reservation</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer
        style={{
          padding: "26px 0",
          background: "#f6f2eb",
          borderTop: "1px solid var(--cl-line)",
          fontSize: "0.8rem",
          color: "var(--cl-muted)"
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
          <span>© 2026 {customBrand} · Direct-Booking Flagship</span>
          <span>Powered by VISION Studios · {STUDIO_INFO.email}</span>
        </div>
      </footer>
    </div>
  );
}
