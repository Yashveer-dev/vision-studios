"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Clock,
  ExternalLink,
  Film,
  Mail,
  Monitor,
  MoveHorizontal,
  ShieldCheck,
  Smartphone,
  X,
  Zap
} from "lucide-react";
import { DaylightPreloader } from "@/components/DaylightPreloader";
import { WalkthroughShowcase } from "@/components/WalkthroughShowcase";
import {
  CURRENCY_MAP,
  DynamicIsland,
  type CurrencyCode,
  type IslandZone
} from "@/components/DynamicIsland";
import {
  DOMAIN_WORLDS,
  HERO_COMPARE_PRESETS,
  LIVE_PROOF,
  MARQUEE_ITEMS,
  PAYBACK_BENCHMARKS,
  STUDIO_INFO
} from "@/lib/studio-data";

const SECTORS = [
  "Clinic / Med-Spa",
  "Interior Designer / Architect",
  "Boutique / Luxury Salon",
  "Airbnb / Luxury Villa"
] as const;

function computeDeliverySlot(): { weekday: string; shortDate: string; full: string } {
  const target = new Date(Date.now() + 48 * 60 * 60 * 1000);
  const weekday = target.toLocaleDateString("en-US", { weekday: "long" });
  const shortDate = target.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric"
  });
  return { weekday, shortDate, full: `${weekday}, ${shortDate}` };
}

export function StudioExperience() {
  const [revealed, setRevealed] = useState(false);
  const [zone, setZone] = useState<IslandZone>("hero");
  const [islandExpanded, setIslandExpanded] = useState(false);
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [vipBrand, setVipBrand] = useState<string | null>(null);
  const [commissionOffer, setCommissionOffer] = useState<"website" | "film" | "bundle">("website");
  const [delivery, setDelivery] = useState(() => ({
    weekday: "Sunday",
    shortDate: "Dec 6",
    full: "Sunday, Dec 6"
  }));

  // Zero-lag 0% -> 100% Hero Comparison Slider (pure DOM refs — zero React re-renders!)
  const [comparePresetIdx, setComparePresetIdx] = useState(0);
  const compareStageRef = useRef<HTMLDivElement | null>(null);
  const beforeLayerRef = useRef<HTMLDivElement | null>(null);
  const dividerRef = useRef<HTMLDivElement | null>(null);
  const comparePctRef = useRef(26);
  const draggingRef = useRef(false);

  // Interactive 1-Client Payback Calculator
  const [paybackIdx, setPaybackIdx] = useState(0);

  // In-Place Interactive Desktop / 390px iPhone Preview Modal
  const [modalDemo, setModalDemo] = useState<{
    title: string;
    subtitle: string;
    href: string;
  } | null>(null);
  const [modalDevice, setModalDevice] = useState<"desktop" | "mobile">("desktop");

  // Commission Sheet State (Email-First International Concierge)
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

  // Dynamic +48h date, Timezone-Smart Currency Auto-Detection (UAE -> AED, India -> INR, US/Global -> USD), & ?for= VIP Banner
  useEffect(() => {
    setDelivery(computeDeliverySlot());

    const params = new URLSearchParams(window.location.search);
    const curParam = params.get("cur")?.toUpperCase();
    if (curParam === "AED" || curParam === "INR" || curParam === "USD") {
      setCurrency(curParam);
    } else {
      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
        if (/Dubai|Muscat|Qatar|Riyadh|Bahrain|Kuwait/i.test(tz)) {
          setCurrency("AED");
        } else if (/Kolkata|Calcutta/i.test(tz)) {
          setCurrency("INR");
        }
      } catch {
        // Default USD
      }
    }

    const forName = params.get("for")?.trim();
    if (forName) {
      setVipBrand(forName);
      setBrandName(forName);
    }
  }, []);

  useEffect(() => {
    if (!modalDemo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalDemo(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalDemo]);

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
  const activePayback = PAYBACK_BENCHMARKS[paybackIdx] ?? PAYBACK_BENCHMARKS[0];
  const curr = CURRENCY_MAP[currency];

  const paybackTicket =
    currency === "AED"
      ? activePayback.avgTicketAed
      : currency === "INR"
      ? activePayback.avgTicketInr
      : activePayback.avgTicketUsd;

  const cleanBrand = brandName.trim() || "Your Brand";
  const cleanCity = city.trim() || "Global / GCC / US";
  const cleanHandle = handle.trim();

  const offerSummary =
    commissionOffer === "film"
      ? `Cinematic Property Walkthrough Film (${curr.walkthroughAddOn} — 50/50 split via PayPal or UPI)`
      : commissionOffer === "bundle"
      ? `Flagship Website (${curr.total} + ${curr.monthlyCare}) + Cinematic Walkthrough Film (${curr.walkthroughAddOn})`
      : `48-hour flagship website (${curr.total} — ${curr.splitText} via PayPal or UPI, plus ${curr.monthlyCare} managed cloud & priority updates)`;

  const executiveBrief = [
    `Hi VISION Studios,`,
    `Commissioning: ${offerSummary}.`,
    `Business: ${cleanBrand}`,
    `Domain: ${sector}`,
    `City: ${cleanCity}`,
    cleanHandle ? `Current Link / IG: ${cleanHandle}` : null
  ]
    .filter(Boolean)
    .join("\n");

  const mailtoUrl = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
    `48-Hour Flagship Brief — ${cleanBrand}`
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
        mailtoHref={mailtoUrl}
        deliveryDateLabel={delivery.full}
      />

      <main>
        {/* ============================================================
            HERO — AIRY DAYLIGHT + 4-DOMAIN 0%->100% COMPARISON
           ============================================================ */}
        <section ref={heroRef} data-zone="hero" className="hero-daylight">
          <div
            className="vs-container"
            style={{
              opacity: revealed ? 1 : 0.01,
              transform: revealed ? "translate3d(0,0,0)" : "translate3d(0,14px,0)",
              transition:
                "opacity 0.5s var(--ease-cinema), transform 0.5s var(--ease-cinema)"
            }}
          >
            <div className="hero-utility-right hero-hide-mobile">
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

            {vipBrand && (
              <div className="vip-welcome-pill">
                <span className="island-live-dot" />
                <span>
                  Prepared for <strong>{vipBrand}</strong> — your live build can be deployed by{" "}
                  <strong>{delivery.full}</strong>.
                </span>
              </div>
            )}

            <div className="hero-split">
              <div>
                <h1 className="hero-h1">
                  Websites built for brands that sell on <em>taste.</em>
                </h1>

                <p className="hero-sub">
                  Bespoke digital flagships for clinics, designers, boutiques &amp;
                  luxury villas — live by{" "}
                  <strong style={{ color: "var(--ink-primary)", fontWeight: 600 }}>
                    {delivery.full}
                  </strong>{" "}
                  at{" "}
                  <strong className="num" style={{ color: "var(--ink-primary)", fontWeight: 600 }}>
                    {curr.total}
                  </strong>{" "}
                  ({curr.splitText}) + {curr.monthlyCare}.
                </p>

                <div className="hero-cta-row">
                  <button
                    type="button"
                    className="btn-primary shimmer-btn"
                    onClick={() => jumpTo("commission")}
                  >
                    <span>Start with {curr.deposit}</span>
                    <ArrowUpRight size={17} />
                  </button>
                  <button
                    type="button"
                    className="btn-quiet"
                    onClick={() => jumpTo("proof")}
                  >
                    <span>Explore 4 domains</span>
                  </button>
                </div>
              </div>

              {/* Zero-Lag 0% -> 100% Domain Comparison */}
              <div className="compare-wrap">
                <div className="compare-niche-bar">
                  <div className="compare-tabs" role="tablist" aria-label="Domain preview">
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
                  <button
                    type="button"
                    className="compare-live-btn"
                    onClick={() => {
                      setModalDevice("desktop");
                      setModalDemo({
                        title: activePreset.brand,
                        subtitle: activePreset.subtitle,
                        href: activePreset.demoHref
                      });
                    }}
                  >
                    Open world <ArrowUpRight size={12} />
                  </button>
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
                    <span className="compare-badge-before">{activePreset.oldTitle}</span>
                    <div className="compare-old-mock">
                      <div
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.7rem",
                          color: "#6b7280",
                          borderBottom: "1px solid #d1d5db",
                          paddingBottom: 6
                        }}
                      >
                        {activePreset.oldUrl}
                      </div>
                      {activePreset.oldIssues.map((issue) => (
                        <div
                          key={issue}
                          style={{
                            fontSize: "0.75rem",
                            color: "#7f1d1d",
                            fontWeight: 500
                          }}
                        >
                          ✕ {issue}
                        </div>
                      ))}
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
            4 PURE DOMAIN WORLDS + 2 LIVE PRODUCTION SYSTEMS
           ============================================================ */}
        <section ref={proofRef} id="proof" data-zone="proof" className="band-section band-recessed">
          <div className="vs-container">
            <div className="section-title-row" data-reveal>
              <h2 className="section-h2">
                Four dedicated domains. <em>Zero templates.</em>
              </h2>
            </div>

            <div className="worlds-4-grid">
              {DOMAIN_WORLDS.map((w) => (
                <article
                  key={w.id}
                  className="world-card"
                  data-reveal
                  onClick={() => {
                    setModalDevice("desktop");
                    setModalDemo({
                      title: w.title,
                      subtitle: w.label,
                      href: w.href
                    });
                  }}
                >
                  <div className="world-media">
                    <img src={w.image} alt={w.title} loading="eager" decoding="async" />
                    <span className="world-pill">{w.label}</span>
                  </div>
                  <div className="world-body">
                    <div className="world-title">{w.title}</div>
                    <div className="world-sig">{w.signature}</div>
                    <div className="world-foot">
                      <button
                        type="button"
                        className="browser-pill"
                        onClick={(e) => {
                          e.stopPropagation();
                          setModalDevice("desktop");
                          setModalDemo({
                            title: w.title,
                            subtitle: w.label,
                            href: w.href
                          });
                        }}
                      >
                        Desktop / Mobile <ArrowUpRight size={13} />
                      </button>
                      <Link
                        href={w.href}
                        className="world-direct-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Open {w.href}
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div
              style={{ marginTop: "clamp(52px, 6.5vw, 84px)" }}
              data-reveal
            >
              <WalkthroughShowcase
                priceLabel={curr.walkthroughAddOn}
                onCommissionFilm={() => {
                  setCommissionOffer("film");
                  setSector("Airbnb / Luxury Villa");
                  jumpTo("commission");
                }}
              />
            </div>

            <div
              className="section-title-row"
              style={{ marginTop: "clamp(48px, 6vw, 76px)" }}
              data-reveal
            >
              <h2 className="section-h2">
                Live in <em>production.</em>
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
            PRICING & MONTHLY PASSIVE CARE ($1,000 + $50/mo + $500 VIDEO)
           ============================================================ */}
        <section ref={termsRef} id="terms" data-zone="terms" className="band-section">
          <div className="vs-container">
            <div className="bento-pricing-layout">
              <div className="price-hero-card" data-reveal>
                <div>
                  <div className="price-hero-top">
                    <div className="price-big num">{curr.total}</div>
                    <span className="price-split-chip num">{curr.splitText}</span>
                  </div>

                  <div className="price-rails-row">
                    <span className="rail-tag">PayPal (Card / Apple Pay)</span>
                    <span className="rail-tag">UPI</span>
                    <span className="rail-tag">Approve Staging First</span>
                  </div>

                  <div className="annual-care-box">
                    <div className="annual-care-head">
                      <ShieldCheck size={17} style={{ color: "var(--accent-live)" }} />
                      <strong>Managed Cloud, SSL &amp; Priority Updates</strong>
                    </div>
                    <div className="annual-care-row">
                      <span>Global CDN, SSL, domain care &amp; monthly tweaks</span>
                      <strong className="num">{curr.monthlyCare}</strong>
                    </div>
                  </div>

                  <div
                    className="annual-care-box"
                    style={{ marginTop: 12, background: "var(--bg-surface)" }}
                  >
                    <div className="annual-care-head">
                      <Film size={17} style={{ color: "var(--accent-live)" }} />
                      <strong>Cinematic Walkthrough Film (Standalone or Bundled)</strong>
                    </div>
                    <div className="annual-care-row">
                      <span>For Homestays, Villas &amp; Interior Designers</span>
                      <strong className="num">{curr.walkthroughAddOn}</strong>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-primary shimmer-btn"
                  style={{ width: "100%", marginTop: 20 }}
                  onClick={() => jumpTo("commission")}
                >
                  <span>Reserve slot with {curr.deposit}</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>

              <div className="magic-bento-grid">
                <div className="bento-tile" data-reveal>
                  <div className="bento-icon-wrap">
                    <Clock size={18} />
                  </div>
                  <div className="bento-title">Live by {delivery.full}</div>
                  <div className="bento-timeline">
                    <div className="bento-step is-lit">
                      <span className="bento-node" />
                      <span>Today</span>
                    </div>
                    <div className="bento-line">
                      <span className="bento-line-beam" />
                    </div>
                    <div className="bento-step is-lit">
                      <span className="bento-node" />
                      <span>Approve</span>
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

                <div className="bento-tile" data-reveal>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {PAYBACK_BENCHMARKS.map((pb, idx) => (
                      <button
                        key={pb.id}
                        type="button"
                        className={`mini-tab-chip ${paybackIdx === idx ? "is-active" : ""}`}
                        onClick={() => setPaybackIdx(idx)}
                      >
                        {pb.label}
                      </button>
                    ))}
                  </div>
                  <div className="bento-title num">
                    1 client ({paybackTicket}) ={" "}
                    <span style={{ color: "var(--accent-live)" }}>
                      {activePayback.paybackMultiple} ROI
                    </span>
                  </div>
                  <div className="bento-mini-meta">{activePayback.note}</div>
                </div>

                <div className="bento-tile" data-reveal>
                  <div className="bento-icon-wrap">
                    <Zap size={18} />
                  </div>
                  <div className="bento-title">Instant Mobile &amp; Maps SEO</div>
                  <div className="bento-speed-row">
                    <span className="speed-ring num">99</span>
                    <span className="bento-mini-meta">
                      Sub-second iPhone speed + LocalBusiness Schema
                    </span>
                  </div>
                </div>

                <div className="bento-tile" data-reveal>
                  <div className="bento-icon-wrap">
                    <Film size={18} />
                  </div>
                  <div className="bento-title">Cinematic Walkthrough Film</div>
                  <div className="bento-wa-demo num">
                    <span>Standalone or bundled · {curr.walkthroughAddOn}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            EMAIL-FIRST INTERNATIONAL COMMISSION SHEET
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
                    Currency ({curr.splitText} · +{curr.monthlyCare})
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
                  <span className="field-caption">Domain</span>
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
                    <span className="field-caption">Brand or studio name</span>
                    <input
                      type="text"
                      className="clean-input"
                      placeholder="e.g. Your Brand"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                    />
                  </label>

                  <label className="field-wrap" style={{ marginTop: 0 }}>
                    <span className="field-caption">City</span>
                    <input
                      type="text"
                      className="clean-input"
                      placeholder="e.g. Dubai / Miami / London"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </label>
                </div>

                <label className="field-wrap">
                  <span className="field-caption">Current website or Instagram</span>
                  <input
                    type="text"
                    className="clean-input"
                    placeholder="e.g. yourbrand.com or @handle"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                  />
                </label>

                <div className="field-wrap">
                  <span className="field-caption">What would you like to commission?</span>
                  <div className="chip-set">
                    <button
                      type="button"
                      className="choice-chip num"
                      aria-pressed={commissionOffer === "website"}
                      onClick={() => setCommissionOffer("website")}
                    >
                      Flagship Website ({curr.total})
                    </button>
                    <button
                      type="button"
                      className="choice-chip num"
                      aria-pressed={commissionOffer === "film"}
                      onClick={() => setCommissionOffer("film")}
                    >
                      Walkthrough Film ({curr.walkthroughAddOn})
                    </button>
                    <button
                      type="button"
                      className="choice-chip num"
                      aria-pressed={commissionOffer === "bundle"}
                      onClick={() => setCommissionOffer("bundle")}
                    >
                      Website + Film Bundle
                    </button>
                  </div>
                </div>

                <div className="brief-actions">
                  <a href={mailtoUrl} className="btn-primary shimmer-btn">
                    <Mail size={17} />
                    <span>Email Brief to {STUDIO_INFO.email}</span>
                  </a>
                  <button
                    type="button"
                    className="btn-quiet"
                    onClick={handleCopyBrief}
                  >
                    <span>{copied ? "Copied" : "Copy Brief"}</span>
                  </button>
                </div>
              </div>

              <div data-reveal>
                <div className="concierge-phone">
                  <div className="concierge-screen">
                    <div className="concierge-bar">
                      <div>
                        <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>
                          VISION Studios Desk
                        </div>
                        <div className="mono-index" style={{ fontSize: "0.7rem" }}>
                          {STUDIO_INFO.email} · Direct WhatsApp shared on kickoff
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
                        Active
                      </span>
                    </div>

                    <div className="concierge-chat">
                      <div className="chat-out">{executiveBrief}</div>
                      <div className="chat-in">
                        Received for {cleanBrand} ({cleanCity}). We&apos;ll reply
                        from {STUDIO_INFO.email} with your structure outline,
                        direct WhatsApp line, and {curr.deposit} PayPal / Card /
                        UPI kickoff link — live by {delivery.full}.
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
              <Link href="/clinics">Clinics</Link>
              <Link href="/designers">Designers</Link>
              <Link href="/boutique">Boutique</Link>
              <Link href="/villas">Villas</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/refund-policy">Refunds</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* IN-PLACE DESKTOP <-> 390px iPHONE LIVE PREVIEW MODAL */}
      {modalDemo && (
        <div
          className="portal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Live preview of ${modalDemo.title}`}
          onClick={() => setModalDemo(null)}
        >
          <div className="portal-shell" onClick={(e) => e.stopPropagation()}>
            <div className="portal-bar">
              <div>
                <div style={{ fontWeight: 600, fontSize: "0.94rem" }}>
                  {modalDemo.title}
                </div>
                <div className="mono-index" style={{ fontSize: "0.72rem" }}>
                  {modalDemo.subtitle}
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <button
                  type="button"
                  className="round-btn"
                  style={{
                    width: 36,
                    height: 36,
                    borderColor:
                      modalDevice === "desktop" ? "var(--ink-primary)" : undefined
                  }}
                  aria-label="Desktop view"
                  onClick={() => setModalDevice("desktop")}
                >
                  <Monitor size={15} />
                </button>
                <button
                  type="button"
                  className="round-btn"
                  style={{
                    width: 36,
                    height: 36,
                    borderColor:
                      modalDevice === "mobile" ? "var(--ink-primary)" : undefined
                  }}
                  aria-label="Mobile 390px view"
                  onClick={() => setModalDevice("mobile")}
                >
                  <Smartphone size={15} />
                </button>
                <Link
                  href={modalDemo.href}
                  className="browser-pill"
                  style={{ textDecoration: "none" }}
                >
                  <span>Full page</span>
                  <ExternalLink size={13} />
                </Link>
                <button
                  type="button"
                  className="round-btn"
                  style={{ width: 36, height: 36 }}
                  aria-label="Close preview"
                  onClick={() => setModalDemo(null)}
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            <div className="portal-viewport-wrap">
              <iframe
                src={modalDemo.href}
                title={modalDemo.title}
                className={`portal-iframe ${modalDevice === "mobile" ? "is-mobile" : ""}`}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
