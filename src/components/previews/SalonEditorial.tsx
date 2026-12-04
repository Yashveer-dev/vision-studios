"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  MessageCircle,
  Plus,
  Sparkles
} from "lucide-react";
import { buildWhatsappHref, type SalonPreviewConfig } from "@/lib/studio-data";

export function SalonEditorial({ config }: { config: SalonPreviewConfig }) {
  const [customBrand, setCustomBrand] = useState(config.brandName);
  const [customAddress, setCustomAddress] = useState(config.addressLine);
  const [selectedIds, setSelectedIds] = useState<string[]>([
    config.rituals[0]?.id,
    config.rituals[2]?.id
  ].filter(Boolean));
  const [selectedStylist, setSelectedStylist] = useState(
    config.stylists[0]?.name ?? "First Available Artist"
  );
  const [privateSuite, setPrivateSuite] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(config.timeSlots[0]);
  const [guestName, setGuestName] = useState("");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const f = q.get("for")?.trim();
    if (f) setCustomBrand(f);
    const a = q.get("addr")?.trim() || q.get("city")?.trim();
    if (a) setCustomAddress(a);
  }, []);

  const toggleRitual = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((x) => x !== id)
          : prev
        : [...prev, id]
    );
  };

  const chosenRituals = config.rituals.filter((r) => selectedIds.includes(r.id));
  const totalUsd = chosenRituals.reduce((acc, r) => acc + r.priceUsd, 0);
  const totalMin = chosenRituals.reduce((acc, r) => acc + r.durationMin, 0);
  const hrs = Math.floor(totalMin / 60);
  const mins = totalMin % 60;
  const durationText = hrs > 0 ? `${hrs}h ${mins > 0 ? `${mins}m` : ""}`.trim() : `${mins}m`;

  const waMsg = [
    `Hello ${customBrand},`,
    `I'd like to lock a chair appointment:`,
    `Guest: ${guestName.trim() || "Client"}`,
    `Rituals: ${chosenRituals.map((r) => r.name).join(" + ")}`,
    `Stylist: ${selectedStylist}`,
    `Preferred Time: ${selectedSlot}`,
    privateSuite ? `Private Ladies' / VIP Suite: Yes please` : null,
    `Estimated Total: $${totalUsd.toLocaleString("en-US")} (${durationText})`
  ]
    .filter(Boolean)
    .join("\n");

  const waUrl = buildWhatsappHref(config.whatsappNumber, waMsg);

  return (
    <div className="w-salon">
      {/* High-Contrast VISION Studios Claim Bar */}
      <div className="vs-claim-bar">
        <div className="vs-claim-inner">
          <span className="vs-claim-left">
            <span className="vs-claim-dot" aria-hidden="true" />
            <span>
              Boutique &amp; Salon Edition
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

      {/* Editorial Salon Masthead */}
      <header className="sl-masthead">
        <div className="pv-wrap sl-masthead-inner">
          <span className="sl-wordmark">{customBrand}</span>
          <span className="sl-suite-tag">{config.privateSuiteLabel}</span>
          <a
            href="#chair-menu"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "9px 18px",
              borderRadius: 999,
              background: "var(--sl-plum)",
              color: "#fbf7f4",
              textDecoration: "none",
              fontSize: "0.82rem",
              fontWeight: 600
            }}
          >
            <span className="num">
              Chair Bag ({chosenRituals.length} · ${totalUsd.toLocaleString("en-US")})
            </span>
          </a>
        </div>
      </header>

      <main>
        {/* Champagne Editorial Hero with Arched Frame */}
        <section className="sl-hero">
          <div className="pv-wrap sl-hero-grid">
            <div>
              <h1 className="sl-h1">
                {config.headline} <em>{config.headlineAccent}</em>
              </h1>
              <p
                style={{
                  margin: "18px 0 0",
                  color: "var(--sl-muted)",
                  fontSize: "1.02rem",
                  maxWidth: "46ch"
                }}
              >
                {config.subheadline}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 22 }}>
                {config.stylists.map((st) => (
                  <button
                    key={st.name}
                    type="button"
                    className="chip"
                    style={{
                      borderColor:
                        selectedStylist === st.name ? "var(--sl-plum)" : "var(--sl-blush)",
                      background:
                        selectedStylist === st.name ? "var(--sl-plum)" : "var(--sl-card)",
                      color: selectedStylist === st.name ? "#fbf7f4" : "var(--sl-ink)"
                    }}
                    aria-pressed={selectedStylist === st.name}
                    onClick={() => setSelectedStylist(st.name)}
                  >
                    {st.name} · {st.specialty}
                  </button>
                ))}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 24 }}>
                <a
                  href="#chair-menu"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    minHeight: 48,
                    padding: "0 24px",
                    borderRadius: 999,
                    background: "var(--sl-plum)",
                    color: "#fbf7f4",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    textDecoration: "none"
                  }}
                >
                  <span>Build Your Visit</span>
                  <ArrowUpRight size={15} />
                </a>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    fontSize: "0.82rem",
                    color: "var(--sl-muted)"
                  }}
                >
                  {customAddress}
                </span>
              </div>
            </div>

            <div className="sl-arch-frame">
              <img src={config.heroImage} alt={config.heroAlt} />
            </div>
          </div>
        </section>

        {/* Interactive Multi-Ritual "One-Morning" Menu + Live Chair Cart */}
        <section id="chair-menu" style={{ padding: "clamp(48px, 7vw, 88px) 0" }}>
          <div className="pv-wrap sl-menu-grid">
            <div>
              <h2
                style={{
                  margin: "0 0 20px",
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(2rem, 3.6vw, 3rem)",
                  fontWeight: 400
                }}
              >
                Build your one-morning visit
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {config.rituals.map((ritual) => {
                  const added = selectedIds.includes(ritual.id);
                  return (
                    <div
                      key={ritual.id}
                      className={`sl-ritual-row ${added ? "is-added" : ""}`}
                    >
                      <div>
                        <div
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.7rem",
                            color: "#7d5239"
                          }}
                        >
                          {ritual.category} · {ritual.durationMin} min
                        </div>
                        <div style={{ fontWeight: 600, fontSize: "1rem", marginTop: 3 }}>
                          {ritual.name}
                        </div>
                        <div style={{ fontSize: "0.84rem", color: "var(--sl-muted)", marginTop: 3 }}>
                          {ritual.detail}
                        </div>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <span className="num" style={{ fontWeight: 600, whiteSpace: "nowrap" }}>
                          ${ritual.priceUsd}
                        </span>
                        <button
                          type="button"
                          className="sl-add-btn"
                          aria-label={added ? `Remove ${ritual.name}` : `Add ${ritual.name}`}
                          onClick={() => toggleRitual(ritual.id)}
                        >
                          {added ? <Check size={16} /> : <Plus size={16} />}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sticky Velvet Chair Cart */}
            <aside className="sl-cart-card">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.6rem" }}>
                  Your Chair Summary
                </span>
                <span
                  className="num"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    fontSize: "0.78rem",
                    color: "var(--sl-rose)"
                  }}
                >
                  <Clock size={14} /> {durationText}
                </span>
              </div>

              <div
                style={{
                  marginTop: 16,
                  paddingBlock: 12,
                  borderTop: "1px solid rgba(251,247,244,0.14)",
                  borderBottom: "1px solid rgba(251,247,244,0.14)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  fontSize: "0.86rem"
                }}
              >
                {chosenRituals.map((r) => (
                  <div key={r.id} style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                    <span>{r.name}</span>
                    <span className="num" style={{ color: "var(--sl-rose)" }}>
                      ${r.priceUsd}
                    </span>
                  </div>
                ))}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 10,
                    paddingTop: 6,
                    fontSize: "0.78rem",
                    opacity: 0.85
                  }}
                >
                  <span>Selected artist</span>
                  <strong>{selectedStylist}</strong>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginTop: 14
                }}
              >
                <span style={{ fontSize: "0.86rem", opacity: 0.75 }}>Combined Total</span>
                <span
                  className="num"
                  style={{ fontFamily: "var(--font-serif)", fontSize: "2.1rem" }}
                >
                  ${totalUsd.toLocaleString("en-US")}
                </span>
              </div>

              <div style={{ marginTop: 16 }}>
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontSize: "0.84rem",
                    cursor: "pointer"
                  }}
                >
                  <input
                    type="checkbox"
                    checked={privateSuite}
                    onChange={(e) => setPrivateSuite(e.target.checked)}
                  />
                  <span>Request Private Ladies&apos; / Hijabi Suite (Complimentary)</span>
                </label>
              </div>

              <div className="field-group">
                <span className="field-label" style={{ color: "rgba(251,247,244,0.7)" }}>
                  Preferred window
                </span>
                <div className="chip-row">
                  {config.timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      className="in-dark-chip"
                      style={{
                        borderColor:
                          selectedSlot === slot ? "var(--sl-rose)" : "rgba(251,247,244,0.2)",
                        background: selectedSlot === slot ? "var(--sl-rose)" : "transparent",
                        color: selectedSlot === slot ? "var(--sl-plum)" : "#fbf7f4"
                      }}
                      onClick={() => setSelectedSlot(slot)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <label className="field-group">
                <span className="field-label" style={{ color: "rgba(251,247,244,0.7)" }}>
                  Your name
                </span>
                <input
                  type="text"
                  className="in-dark-input"
                  placeholder="Enter your name"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                />
              </label>

              <div style={{ marginTop: 20 }}>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sl-btn-rose"
                >
                  <MessageCircle size={16} />
                  <span>Lock My Chair on WhatsApp</span>
                </a>
              </div>
              <div
                style={{
                  marginTop: 10,
                  textAlign: "center",
                  fontSize: "0.74rem",
                  opacity: 0.72,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6
                }}
              >
                <Sparkles size={12} /> Direct salon booking · 0% marketplace commission
              </div>
            </aside>
          </div>
        </section>
      </main>

      <footer
        style={{
          padding: "26px 0",
          background: "var(--sl-bg)",
          borderTop: "1px solid var(--sl-blush)",
          fontSize: "0.8rem",
          color: "var(--sl-muted)"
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
            © 2026 {customBrand} · {customAddress}
          </span>
          <span>
            {config.hours.map((h) => `${h.day}: ${h.time}`).join(" · ")}
          </span>
        </div>
      </footer>
    </div>
  );
}
