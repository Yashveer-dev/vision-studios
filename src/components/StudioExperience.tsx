"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Clock,
  Globe,
  Mail,
  MessageCircle,
  MoveHorizontal,
  ShieldCheck,
  Zap
} from "lucide-react";
import { DaylightPreloader } from "@/components/DaylightPreloader";
import {
  CURRENCY_MAP,
  DynamicIsland,
  type CurrencyCode,
  type IslandZone
} from "@/components/DynamicIsland";
import {
  HERO_COMPARE_PRESETS,
  LIVE_PROOF,
  MARQUEE_ITEMS,
  STUDIO_INFO,
  buildWhatsappHref
} from "@/lib/studio-data";

const SECTORS = [
  "Aesthetic / Dental Clinic",
  "Boutique Villa / Stay",
  "Interior & Architecture",
  "Private Brand"
] as const;

function computeDeliverySlot(): { weekday: string; shortDate: string; full: string } {
  const target = new Date(Date.now() + 48 * 60 * 60 * 1000);
  const weekday = target.toLocaleDateString("en-US", { weekday: "long" });
  const shortDate = target.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric"
  });
  return {
    weekday,
    shortDate,
    full: `${weekday}, ${shortDate}`
  };
}

export function StudioExperience() {
  const [revealed, setRevealed] = useState(false);
  const [zone, setZone] = useState<IslandZone>("hero");
  const [islandExpanded, setIslandExpanded] = useState(false);
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [delivery, setDelivery] = useState(() => ({
    weekday: "Saturday",
    shortDate: "Dec 5",
    full: "Saturday, Dec 5"
  }));

  // Zero-lag 0% -> 100% Hero Comparison Slider (pure DOM refs — zero React re-renders!)
  const [comparePresetIdx, setComparePresetIdx] = useState(0);
  const compareStageRef = useRef<HTMLDivElement | null>(null);
  const beforeLayerRef = useRef<HTMLDivElement | null>(null);
  const dividerRef = useRef<HTMLDivElement | null>(null);
  const comparePctRef = useRef(26);
  const draggingRef = useRef(false);

  // Commission Sheet State
  const [sector, setSector] = useState<string>(SECTORS[0]);
  const [brandName, setBrandName] = useState("");
  const [city, setCity] = useState("");
  const [handle, setHandle] = useState("");
  const [copied, setCopied] = useState(false);

  const heroRef = useRef<HTMLElement | null>(null);
  const proofRef = useRef<HTMLElement | null>(null);
  const termsRef = useRef<HTMLElement | null>(null);
  const commissionRef = useRef<HTMLElement | null>(null);

  const preloadUrls = useMemo(
    () =>
      Array.from(
        new Set([
          ...HERO_COMPARE_PRESETS.map((p) => p.image),
          ...LIVE_PROOF.map((p) => p.image)
        ])
      ),
    []
  );

  // Automatically computes current day + 48h live in visitor's local timezone every single day
  useEffect(() => {
    setDelivery(computeDeliverySlot());
  }, []);

  const applyComparePct = useCallback((pct: number) => {
    const clamped = Math.max(0, Math.min(100, pct));
    comparePctRef.current = clamped;
    if (beforeLayerRef.current) {
      beforeLayerRef.current.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
      beforeLayerRef.current.style.visibility = clamped <= 0.4 ? "hidden" : "visible";
    }
    if (dividerRef.current) {
      dividerRef.current.style.left = `${clamped}%`;
    }
    if (compareStageRef.current) {
      compareStageRef.current.setAttribute("aria-valuenow", String(Math.round(clamped)));
    }
  }, []);

  // Zero-lag IntersectionObserver (fires only on section changes — 120fps native scroll!)
  useEffect(() => {
    const sections: Array<[IslandZone, HTMLElement | null]> = [
      ["hero", heroRef.current],
      ["proof", proofRef.current],
      ["terms", termsRef.current],
      ["commission", commissionRef.current]
    ];

    const zoneObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-zone") as IslandZone | null;
            if (id) setZone(id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach(([, el]) => {
      if (el) zoneObserver.observe(el);
    });

    const revealEls = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    return () => {
      zoneObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  const handleReveal = useCallback(() => {
    setRevealed(true);
  }, []);

  const jumpTo = useCallback((target: IslandZone) => {
    const map: Record<IslandZone, HTMLElement | null> = {
      hero: heroRef.current,
      proof: proofRef.current,
      terms: termsRef.current,
      commission: commissionRef.current
    };
    map[target]?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const updateCompareFromClientX = (clientX: number) => {
    const rect = compareStageRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    applyComparePct(((clientX - rect.left) / rect.width) * 100);
  };

  const activePreset = HERO_COMPARE_PRESETS[comparePresetIdx] ?? HERO_COMPARE_PRESETS[0];
  const curr = CURRENCY_MAP[currency];

  const cleanBrand = brandName.trim() || "Lumière Dental Clinic";
  const cleanCity = city.trim() || "Dubai";
  const cleanHandle = handle.trim();

  const executiveBrief = [
    `Hi VISION Studios,`,
    `Booking a 48-hour website build (${curr.total} — ${curr.splitText} via PayPal or UPI, plus ${curr.annualCare} hosting & domain care).`,
    `Business: ${cleanBrand}`,
    `Type: ${sector}`,
    `City: ${cleanCity}`,
    cleanHandle ? `Link / IG: ${cleanHandle}` : null
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = buildWhatsappHref(STUDIO_INFO.whatsappDigits, executiveBrief);
  const mailtoUrl = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
    `48-Hour Build — ${cleanBrand}`
  )}&body=${encodeURIComponent(executiveBrief)}`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(executiveBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <DaylightPreloader preloadUrls={preloadUrls} onReveal={handleReveal} />

      <DynamicIsland
        zone={zone}
        expanded={islandExpanded}
        onToggleExpand={() => setIslandExpanded((v) => !v)}
        onCloseExpand={() => setIslandExpanded(false)}
        currency={currency}
        onChangeCurrency={setCurrency}
        onJump={jumpTo}
        whatsappHref={whatsappUrl}
        deliveryDateLabel={delivery.full}
      />

      <main>
        {/* ============================================================
            HERO — ZERO PREHEADERS, PURE VISUAL IMPACT
           ============================================================ */}
        <section ref={heroRef} data-zone="hero" className="hero-daylight">
          <div
            className="vs-container"
            style={{
              opacity: revealed ? 1 : 0.01,
              transform: revealed ? "translate3d(0,0,0)" : "translate3d(0,14px,0)",
              transition:
                "opacity 0.55s var(--ease-cinema), transform 0.55s var(--ease-cinema)"
            }}
          >
            <div className="hero-utility-right">
              <div
                className="currency-switch-inline"
                role="group"
                aria-label="Select display currency"
              >
                {(["USD", "AED", "INR"] as CurrencyCode[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={`currency-pill ${currency === code ? "is-active" : ""}`}
                    onClick={() => setCurrency(code)}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            <div className="hero-split">
              <div>
                <h1 className="hero-h1">
                  Websites built for brands that sell on <em>taste.</em>
                </h1>

                <p className="hero-sub">
                  Custom design &amp; direct WhatsApp booking, live by{" "}
                  <strong style={{ color: "var(--ink-primary)", fontWeight: 600 }}>
                    {delivery.full}
                  </strong>{" "}
                  —{" "}
                  <strong className="num" style={{ color: "var(--ink-primary)", fontWeight: 600 }}>
                    {curr.total}
                  </strong>{" "}
                  ({curr.splitText}).
                </p>

                <div className="hero-cta-row">
                  <button
                    type="button"
                    className="btn-primary shimmer-btn"
                    onClick={() => jumpTo("commission")}
                  >
                    <span>Book 48h build</span>
                    <ArrowUpRight size={17} />
                  </button>
                  <button
                    type="button"
                    className="btn-quiet"
                    onClick={() => jumpTo("proof")}
                  >
                    <span>See live sites</span>
                  </button>
                </div>
              </div>

              {/* Zero-Lag 0% -> 100% Visual Comparison */}
              <div className="compare-wrap">
                <div className="compare-niche-bar">
                  <div className="compare-tabs" role="tablist" aria-label="Industry preview">
                    {HERO_COMPARE_PRESETS.map((preset, idx) => (
                      <button
                        key={preset.id}
                        type="button"
                        role="tab"
                        aria-selected={comparePresetIdx === idx}
                        className={`compare-tab ${comparePresetIdx === idx ? "is-active" : ""}`}
                        onClick={() => {
                          setComparePresetIdx(idx);
                          applyComparePct(26);
                        }}
                      >
                        {preset.tab}
                      </button>
                    ))}
                  </div>
                  <span className="compare-hint">Drag 0%–100%</span>
                </div>

                <div
                  ref={compareStageRef}
                  className="compare-stage"
                  role="slider"
                  aria-label="Drag from 0 to 100 percent to compare old site with VISION Studios build"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={26}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowLeft") applyComparePct(comparePctRef.current - 8);
                    if (e.key === "ArrowRight") applyComparePct(comparePctRef.current + 8);
                  }}
                  onPointerDown={(e) => {
                    draggingRef.current = true;
                    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                    updateCompareFromClientX(e.clientX);
                  }}
                  onPointerMove={(e) => {
                    if (!draggingRef.current) return;
                    updateCompareFromClientX(e.clientX);
                  }}
                  onPointerUp={() => {
                    draggingRef.current = false;
                  }}
                  onPointerCancel={() => {
                    draggingRef.current = false;
                  }}
                >
                  <div className="compare-layer compare-after">
                    <img src={activePreset.image} alt={activePreset.alt} />
                    <div className="compare-after-overlay">
                      <span className="compare-badge-after">{activePreset.badge}</span>
                      <div className="compare-after-card">
                        <div>
                          <div className="compare-after-name">{activePreset.brand}</div>
                          <div className="compare-after-sub">{activePreset.subtitle}</div>
                        </div>
                        <span className="compare-after-wa">{activePreset.cta}</span>
                      </div>
                    </div>
                  </div>

                  <div
                    ref={beforeLayerRef}
                    className="compare-layer compare-before"
                    style={{ clipPath: "inset(0 74% 0 0)" }}
                  >
                    <span className="compare-badge-before">{activePreset.oldLabel}</span>
                    <div className="compare-old-mock">
                      <div className="compare-old-bar" style={{ width: "62%" }} />
                      <div className="compare-old-bar" style={{ width: "90%" }} />
                      <div className="compare-old-bar" style={{ width: "48%" }} />
                      <div style={{ fontSize: "0.74rem", color: "#6b7280", marginTop: 4 }}>
                        {activePreset.oldNote}
                      </div>
                    </div>
                    <span className="compare-old-foot">Drag 0%–100%</span>
                  </div>

                  <div ref={dividerRef} className="compare-divider" style={{ left: "26%" }}>
                    <div className="compare-knob">
                      <MoveHorizontal size={17} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 0KB JS Smooth Kinetic Marquee Ribbon */}
          <div className="magic-marquee" aria-hidden="true">
            <div className="magic-marquee-track">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <span key={`${item}-${idx}`} className="magic-marquee-item">
                  <span className="magic-marquee-dot" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            REAL LIVE WEBSITES — BROWSER FRAMES + MAGIC BORDER BEAM
           ============================================================ */}
        <section ref={proofRef} id="proof" data-zone="proof" className="band-section band-recessed">
          <div className="vs-container">
            <div className="section-title-row" data-reveal>
              <h2 className="section-h2">
                Built &amp; running <em>live.</em>
              </h2>
            </div>

            <div className="live-showcase-grid">
              {LIVE_PROOF.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="browser-showcase-card"
                  data-reveal
                >
                  <div className="border-beam-glow" aria-hidden="true" />
                  <div className="browser-chrome">
                    <div className="browser-dots" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <span className="browser-url">{item.domain}</span>
                    <span className="browser-open-icon">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>

                  <div className="browser-screen">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="eager"
                      decoding="async"
                    />
                  </div>

                  <div className="browser-meta">
                    <div>
                      <div className="browser-title">{item.title}</div>
                      <div className="browser-tag">{item.tag}</div>
                    </div>
                    <span className="browser-pill">
                      Visit live <ArrowUpRight size={13} />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            MAGIC UI BENTO PRICING & HOSTING CARE ($600 / ₹50,000 + $50/yr)
           ============================================================ */}
        <section ref={termsRef} id="terms" data-zone="terms" className="band-section">
          <div className="vs-container">
            <div className="bento-pricing-layout">
              {/* Main Price Vault Card */}
              <div className="price-hero-card" data-reveal>
                <div className="price-hero-top">
                  <div className="price-big num">{curr.total}</div>
                  <span className="price-split-chip num">{curr.splitText}</span>
                </div>

                <div className="price-rails-row">
                  <span className="rail-tag">PayPal</span>
                  <span className="rail-tag">UPI</span>
                  <span className="rail-tag">48h Delivery</span>
                </div>

                <div className="annual-care-box">
                  <div className="annual-care-head">
                    <ShieldCheck size={17} style={{ color: "var(--accent-live)" }} />
                    <strong>Hosting, Domain &amp; Deployment Care</strong>
                  </div>
                  <div className="annual-care-row">
                    <span>Managed global CDN, SSL &amp; updates</span>
                    <strong className="num">{curr.annualCare}</strong>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-primary shimmer-btn"
                  style={{ width: "100%", marginTop: 20 }}
                  onClick={() => jumpTo("commission")}
                >
                  <span>Start with {curr.deposit}</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>

              {/* 4-Card Magic UI Visual Bento Grid (Replaces Boring Paragraphs!) */}
              <div className="magic-bento-grid">
                {/* Tile 1: Live 48h Animated Timeline */}
                <div className="bento-tile" data-reveal>
                  <div className="bento-icon-wrap">
                    <Clock size={18} />
                  </div>
                  <div className="bento-title">Live by {delivery.full}</div>
                  <div className="bento-timeline">
                    <div className="bento-step is-lit">
                      <span className="bento-node" />
                      <span>Brief</span>
                    </div>
                    <div className="bento-line">
                      <span className="bento-line-beam" />
                    </div>
                    <div className="bento-step is-lit">
                      <span className="bento-node" />
                      <span>Preview</span>
                    </div>
                    <div className="bento-line">
                      <span className="bento-line-beam" />
                    </div>
                    <div className="bento-step">
                      <span className="bento-node" />
                      <span>{delivery.shortDate}</span>
                    </div>
                  </div>
                </div>

                {/* Tile 2: Direct WhatsApp Conversion Chip */}
                <div className="bento-tile" data-reveal>
                  <div className="bento-icon-wrap">
                    <MessageCircle size={18} />
                  </div>
                  <div className="bento-title">Direct WhatsApp Desk</div>
                  <div className="bento-wa-demo">
                    <span className="island-live-dot" />
                    <span>Pre-filled booking → Your phone</span>
                  </div>
                </div>

                {/* Tile 3: 99 Mobile Speed + Google Maps */}
                <div className="bento-tile" data-reveal>
                  <div className="bento-icon-wrap">
                    <Zap size={18} />
                  </div>
                  <div className="bento-title">Instant Mobile &amp; SEO</div>
                  <div className="bento-speed-row">
                    <span className="speed-ring num">99</span>
                    <span className="bento-mini-meta">
                      Core Web Vitals + Google Maps Schema
                    </span>
                  </div>
                </div>

                {/* Tile 4: Managed Cloud & Domain */}
                <div className="bento-tile" data-reveal>
                  <div className="bento-icon-wrap">
                    <Globe size={18} />
                  </div>
                  <div className="bento-title">Custom Domain &amp; SSL</div>
                  <div className="bento-wa-demo num">
                    <span>Global edge · {curr.annualCare}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            COMMISSION SHEET — LIVE DYNAMIC DATE + WHATSAPP PREVIEW
           ============================================================ */}
        <section
          ref={commissionRef}
          id="commission"
          data-zone="commission"
          className="band-section band-recessed"
        >
          <div className="vs-container">
            <div className="section-title-row" data-reveal>
              <h2 className="section-h2">
                Live by <em>{delivery.full}.</em>
              </h2>
            </div>

            <div className="commission-grid">
              <div className="commission-card" data-reveal>
                <div className="field-wrap" style={{ marginTop: 0 }}>
                  <span className="field-caption">
                    Currency ({curr.splitText} · +{curr.annualCare})
                  </span>
                  <div className="chip-set">
                    {(["USD", "AED", "INR"] as CurrencyCode[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        className="choice-chip num"
                        aria-pressed={currency === code}
                        onClick={() => setCurrency(code)}
                      >
                        {CURRENCY_MAP[code].label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="field-wrap">
                  <span className="field-caption">Category</span>
                  <div className="chip-set">
                    {SECTORS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        className="choice-chip"
                        aria-pressed={sector === item}
                        onClick={() => setSector(item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="input-pair" style={{ marginTop: 18 }}>
                  <label className="field-wrap" style={{ marginTop: 0 }}>
                    <span className="field-caption">Brand or clinic name</span>
                    <input
                      type="text"
                      className="clean-input"
                      placeholder="e.g. Lumière Dental Clinic"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                    />
                  </label>

                  <label className="field-wrap" style={{ marginTop: 0 }}>
                    <span className="field-caption">City</span>
                    <input
                      type="text"
                      className="clean-input"
                      placeholder="e.g. Dubai / Udaipur"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </label>
                </div>

                <label className="field-wrap">
                  <span className="field-caption">Website or Instagram</span>
                  <input
                    type="text"
                    className="clean-input"
                    placeholder="e.g. @lumieredental.dxb"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                  />
                </label>

                <div className="brief-actions">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary shimmer-btn"
                  >
                    <MessageCircle size={17} />
                    <span>Send on WhatsApp</span>
                  </a>
                  <a href={mailtoUrl} className="btn-quiet">
                    <Mail size={16} />
                    <span>Email</span>
                  </a>
                  <button
                    type="button"
                    className="btn-quiet"
                    onClick={handleCopyBrief}
                  >
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </div>

              <div data-reveal>
                <div className="concierge-phone">
                  <div className="concierge-screen">
                    <div className="concierge-bar">
                      <div>
                        <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>
                          VISION Studios
                        </div>
                        <div className="mono-index" style={{ fontSize: "0.7rem" }}>
                          {STUDIO_INFO.whatsappDisplay}
                        </div>
                      </div>
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          fontSize: "0.74rem",
                          fontWeight: 600,
                          color: "var(--accent-live)"
                        }}
                      >
                        <span className="island-live-dot" />
                        Online
                      </span>
                    </div>

                    <div className="concierge-chat">
                      <div className="chat-out">{executiveBrief}</div>
                      <div className="chat-in">
                        Received for {cleanBrand} ({cleanCity}). Replying within
                        15 minutes with your plan and {curr.deposit} PayPal / UPI
                        kickoff link — live by {delivery.full}.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="vs-footer">
        <div className="vs-container">
          <div className="vs-footer-bottom" style={{ paddingTop: 0 }}>
            <span>© 2026 VISION Studios · {STUDIO_INFO.email}</span>
            <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
              <Link href="/terms">Terms</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/refund-policy">Refunds</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
