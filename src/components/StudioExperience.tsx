"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Mail,
  MessageCircle,
  MoveHorizontal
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
  SCOPE_LEDGER,
  STUDIO_INFO,
  buildWhatsappHref
} from "@/lib/studio-data";

const SECTORS = [
  "Aesthetic / Dental Clinic",
  "Boutique Villa / Stay",
  "Interior & Architecture",
  "Private Luxury Brand"
] as const;

function getDeliveryWeekday(): string {
  const target = new Date(Date.now() + 48 * 60 * 60 * 1000);
  return target.toLocaleDateString("en-US", { weekday: "long" });
}

export function StudioExperience() {
  const [revealed, setRevealed] = useState(false);
  const [zone, setZone] = useState<IslandZone>("hero");
  const [islandExpanded, setIslandExpanded] = useState(false);
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [deliveryWeekday, setDeliveryWeekday] = useState("Saturday");

  // Full 0% -> 100% Hero Comparison Slider driven directly by DOM refs (ZERO React re-renders while dragging!)
  const [comparePresetIdx, setComparePresetIdx] = useState(0);
  const compareStageRef = useRef<HTMLDivElement | null>(null);
  const beforeLayerRef = useRef<HTMLDivElement | null>(null);
  const dividerRef = useRef<HTMLDivElement | null>(null);
  const comparePctRef = useRef(28);
  const draggingRef = useRef(false);

  // Commission Sheet State
  const [sector, setSector] = useState<string>(SECTORS[0]);
  const [brandName, setBrandName] = useState("");
  const [city, setCity] = useState("");
  const [handle, setHandle] = useState("");
  const [copied, setCopied] = useState(false);

  // Section refs for zero-lag IntersectionObserver (fires only 4 times total — NEVER on every pixel!)
  const heroRef = useRef<HTMLElement | null>(null);
  const proofRef = useRef<HTMLElement | null>(null);
  const termsRef = useRef<HTMLElement | null>(null);
  const commissionRef = useRef<HTMLElement | null>(null);

  const preloadUrls = useMemo(
    () => Array.from(new Set(HERO_COMPARE_PRESETS.map((p) => p.image))),
    []
  );

  useEffect(() => {
    setDeliveryWeekday(getDeliveryWeekday());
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

  // Zero-lag IntersectionObserver for Dynamic Island morphing + 1-shot calm CSS reveals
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
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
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
    `I'd like to book a 48-hour website build (${curr.total} — ${curr.deposit} to start / ${curr.deposit} on approval via PayPal or UPI).`,
    `Business: ${cleanBrand}`,
    `Type: ${sector}`,
    `City: ${cleanCity}`,
    cleanHandle ? `Current link / IG: ${cleanHandle}` : null
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = buildWhatsappHref(STUDIO_INFO.whatsappDigits, executiveBrief);
  const mailtoUrl = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
    `48-Hour Build Enquiry — ${cleanBrand}`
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
        deliveryWeekday={deliveryWeekday}
      />

      <main>
        {/* ============================================================
            HERO — WARM DAYLIGHT STONE + 120FPS 0%->100% COMPARISON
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
            <div className="hero-top-utility">
              <span className="mono-index">
                VISION Studios · 48-Hour Digital Flagships
              </span>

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
                  Bespoke editorial websites with direct WhatsApp booking for
                  aesthetic clinics, boutique villas, and interior studios. Fixed{" "}
                  <strong style={{ color: "var(--ink-primary)", fontWeight: 600 }} className="num">
                    {curr.total}
                  </strong>{" "}
                  — delivered live in 48 hours.
                </p>

                <div className="hero-cta-row">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => jumpTo("commission")}
                  >
                    <span>Book a 48h build</span>
                    <ArrowUpRight size={17} />
                  </button>
                  <button
                    type="button"
                    className="btn-quiet"
                    onClick={() => jumpTo("proof")}
                  >
                    <span>See live builds</span>
                  </button>
                </div>

                <p className="hero-micro-reassure num">
                  {curr.splitText} · PayPal &amp; UPI · Zero monthly retainer
                </p>
              </div>

              {/* Zero-Lag 0% -> 100% Before/After Comparison */}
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
                          applyComparePct(28);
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
                  aria-label="Drag from 0 to 100 percent to compare generic template with VISION Studios build"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={28}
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
                    style={{ clipPath: "inset(0 72% 0 0)" }}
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

                  <div ref={dividerRef} className="compare-divider" style={{ left: "28%" }}>
                    <div className="compare-knob">
                      <MoveHorizontal size={17} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="vs-container">
            <div className="hero-proof-strip">
              <span className="proof-item">
                <strong className="num">48h</strong> live staging turnaround
              </span>
              <span className="proof-item">
                <strong className="num">{curr.deposit} + {curr.deposit}</strong> zero-risk 50/50 split
              </span>
              <span className="proof-item">
                <strong>PayPal &amp; UPI</strong> accepted worldwide
              </span>
              <span className="proof-item">
                <strong>100% ownership</strong> on your custom domain
              </span>
            </div>
          </div>
        </section>

        {/* ============================================================
            LIVE PRODUCTION PROOF (ONLY YOUR 2 REAL DEPLOYED SYSTEMS!)
           ============================================================ */}
        <section ref={proofRef} id="proof" data-zone="proof" className="band-section band-recessed">
          <div className="vs-container">
            <div className="section-head-split" data-reveal>
              <div>
                <span className="mono-index">Live Production Proof</span>
                <h2 className="section-h2">
                  Two live systems. <em>Zero mockups.</em>
                </h2>
              </div>
              <p className="section-lead">
                Inspect our two live production deployments directly — one proves
                visual &amp; interactive engineering craft, the other proves
                real-world WhatsApp conversion architecture.
              </p>
            </div>

            <div className="proof-duo-grid">
              {LIVE_PROOF.map((item) => (
                <article key={item.id} className="proof-card" data-reveal>
                  <div className="proof-card-media">
                    <img src={item.image} alt={item.alt} loading="eager" decoding="async" />
                    <span className="proof-card-pill">
                      {item.number} · {item.role}
                    </span>
                  </div>

                  <div className="proof-card-body">
                    <div className="mono-index" style={{ color: "var(--accent-live)" }}>
                      {item.objective}
                    </div>
                    <h3 className="proof-card-title">{item.title}</h3>
                    <p className="proof-card-copy">{item.summary}</p>

                    <div className="proof-card-foot">
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                        style={{ minHeight: 44, padding: "0 20px", fontSize: "0.86rem" }}
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            TERMS & DELIVERABLE SCOPE LEDGER ($600 = $300 + $300)
           ============================================================ */}
        <section ref={termsRef} id="terms" data-zone="terms" className="band-section">
          <div className="vs-container terms-grid">
            <div data-reveal>
              <span className="mono-index">Transparent Terms</span>
              <h2 className="section-h2">
                Agency craft. <em>Zero retainer drag.</em>
              </h2>
              <p className="section-lead" style={{ marginTop: 16 }}>
                Traditional agencies quote $4,000+ because you fund account
                managers and six-week meetings. We removed everything except
                senior design, lightweight mobile engineering, and direct
                WhatsApp conversion.
              </p>

              <div className="roi-callout">
                <strong>Fast payback math:</strong> One cosmetic consult in Dubai
                (AED 2,200) or three direct boutique villa nights saved from 18%
                Airbnb fees covers the entire build — and you own the site
                forever with zero monthly retainer.
              </div>

              <div style={{ marginTop: 24 }}>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => jumpTo("commission")}
                >
                  <span>Reserve a 48h slot ({curr.deposit})</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </div>

            <div className="scope-sheet" data-reveal>
              <div className="scope-head">
                <div>
                  <span className="mono-index">Complete 48-hour flagship</span>
                  <div className="scope-price num" style={{ marginTop: 4 }}>
                    {curr.total}
                  </div>
                </div>
                <span className="scope-split-pill num">
                  {curr.deposit} start · {curr.deposit} on approval
                </span>
              </div>

              <div className="scope-list" style={{ marginTop: 10 }}>
                {SCOPE_LEDGER.map((row) => (
                  <div key={row.item} className="scope-item">
                    <Check size={16} className="scope-check" />
                    <div>
                      <div className="scope-item-title">{row.item}</div>
                      <div className="scope-item-desc">{row.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            COMMISSION SHEET + CALM CONCIERGE PREVIEW
           ============================================================ */}
        <section
          ref={commissionRef}
          id="commission"
          data-zone="commission"
          className="band-section band-recessed"
        >
          <div className="vs-container">
            <div className="section-head-split" style={{ marginBottom: 34 }} data-reveal>
              <div>
                <span className="mono-index">Commission</span>
                <h2 className="section-h2">
                  Your new flagship can be live by <em>{deliveryWeekday}.</em>
                </h2>
              </div>
              <p className="section-lead">
                Send a 30-second brief on WhatsApp or email. We review your
                current Instagram or site and reply within 15 minutes with a
                clear structure plan and your {curr.deposit} PayPal or UPI link.
              </p>
            </div>

            <div className="commission-grid">
              <div className="commission-card" data-reveal>
                <div className="field-wrap" style={{ marginTop: 0 }}>
                  <span className="field-caption">Currency ({curr.splitText})</span>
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
                  <span className="field-caption">Business category</span>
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
                    <span className="field-caption">Brand, clinic, or villa name</span>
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
                  <span className="field-caption">
                    Current website or Instagram handle (optional)
                  </span>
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
                    className="btn-primary"
                  >
                    <MessageCircle size={17} />
                    <span>Send brief on WhatsApp</span>
                  </a>
                  <a href={mailtoUrl} className="btn-quiet">
                    <Mail size={16} />
                    <span>Email brief</span>
                  </a>
                  <button
                    type="button"
                    className="btn-quiet"
                    onClick={handleCopyBrief}
                  >
                    <span>{copied ? "Copied" : "Copy text"}</span>
                  </button>
                </div>
              </div>

              <div data-reveal>
                <div className="concierge-phone">
                  <div className="concierge-screen">
                    <div className="concierge-bar">
                      <div>
                        <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>
                          VISION Studios Concierge
                        </div>
                        <div className="mono-index" style={{ fontSize: "0.7rem" }}>
                          {STUDIO_INFO.whatsappDisplay} · GST &amp; IST hours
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
                        Thanks — received your note for {cleanBrand} ({cleanCity}).
                        We&apos;ll review your current Instagram/site and reply
                        here within 15 minutes with a quick structure plan and
                        your secure {curr.deposit} PayPal / Card / UPI link when
                        you&apos;re ready.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="founder-note-card">
                  <div>
                    <strong>Led directly by {STUDIO_INFO.founder}</strong>
                    Direct design &amp; engineering — PayPal (Card / Apple Pay) &amp;
                    UPI accepted.
                  </div>
                  <span className="mono-index">2 slots / wk</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="vs-footer">
        <div className="vs-container">
          <div className="vs-footer-grid">
            <div>
              <h3>VISION Studios</h3>
              <p style={{ margin: 0, fontSize: "0.86rem", maxWidth: "40ch" }}>
                {STUDIO_INFO.parent}. Bespoke 48-hour digital flagships and direct
                WhatsApp booking architecture. Fixed {curr.total} ({curr.deposit} +{" "}
                {curr.deposit}) via PayPal &amp; UPI.
              </p>
            </div>

            <div>
              <h3>Live Systems</h3>
              <ul>
                <li>
                  <a
                    href="https://aero-pulse-one.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    AeroPulse Observatory
                  </a>
                </li>
                <li>
                  <a
                    href="https://odinsystems.in"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ODIN Systems Platform
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3>Billing &amp; Policies</h3>
              <ul>
                <li>
                  <Link href="/terms">Terms of Service</Link>
                </li>
                <li>
                  <Link href="/privacy">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="/refund-policy">Refund &amp; Delivery Policy</Link>
                </li>
                <li>
                  <a href={`mailto:${STUDIO_INFO.email}`}>{STUDIO_INFO.email}</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="vs-footer-bottom">
            <span>© 2026 VISION Studios · studio.odinsystems.in</span>
            <span>Dubai · Mumbai · Worldwide · PayPal &amp; UPI</span>
          </div>
        </div>
      </footer>
    </>
  );
}
