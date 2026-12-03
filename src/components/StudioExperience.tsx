"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
  Mail,
  MessageCircle,
  Monitor,
  MoveHorizontal,
  Smartphone,
  X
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
  SCOPE_LEDGER,
  STUDIO_INFO,
  WORK_INDEX,
  buildWhatsappHref,
  type WorkItem
} from "@/lib/studio-data";

gsap.registerPlugin(ScrollTrigger);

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
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [deliveryWeekday, setDeliveryWeekday] = useState("Saturday");

  // Full 0% -> 100% Hero Comparison Slider + Niche Switcher
  const [comparePresetIdx, setComparePresetIdx] = useState(0);
  const [comparePct, setComparePct] = useState(32); // Starts showing mostly the stunning After view — zero overlap!
  const compareRef = useRef<HTMLDivElement | null>(null);
  const draggingCompare = useRef(false);

  // Circular Orbital Showcase State (Desktop Scroll + Mobile Native Snap)
  const [orbitPos, setOrbitPos] = useState(0);
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);
  const orbitalTriggerRef = useRef<ScrollTrigger | null>(null);

  // In-Place Live Preview Portal Modal
  const [portalWork, setPortalWork] = useState<WorkItem | null>(null);
  const [portalDevice, setPortalDevice] = useState<"desktop" | "mobile">("desktop");

  // Commission Sheet State
  const [sector, setSector] = useState<string>(SECTORS[0]);
  const [brandName, setBrandName] = useState("");
  const [city, setCity] = useState("");
  const [handle, setHandle] = useState("");
  const [copied, setCopied] = useState(false);

  // Refs
  const lenisRef = useRef<Lenis | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const standardRef = useRef<HTMLElement | null>(null);
  const worksRef = useRef<HTMLElement | null>(null);
  const termsRef = useRef<HTMLElement | null>(null);
  const commissionRef = useRef<HTMLElement | null>(null);
  const lastZoneTime = useRef(0);

  const preloadUrls = useMemo(
    () =>
      Array.from(
        new Set([
          ...HERO_COMPARE_PRESETS.map((p) => p.image),
          ...WORK_INDEX.map((w) => w.image.src)
        ])
      ),
    []
  );

  useEffect(() => {
    setDeliveryWeekday(getDeliveryWeekday());
  }, []);

  const setZoneSmooth = useCallback((next: IslandZone) => {
    const now = performance.now();
    if (now - lastZoneTime.current < 120) return;
    lastZoneTime.current = now;
    setZone(next);
  }, []);

  const handleReveal = useCallback(() => {
    setRevealed(true);
  }, []);

  // Unified 60fps Lenis (Desktop Only) + GSAP MatchMedia Scroll Choreography
  useEffect(() => {
    ScrollTrigger.config({
      ignoreMobileResize: true,
      limitCallbacks: true
    });

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;

    let lenis: Lenis | null = null;
    let tickLenis: ((time: number) => void) | null = null;

    if (!prefersReduced && !isTouch) {
      lenis = new Lenis({
        lerp: 0.09,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.95
      });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tickLenis = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tickLenis);
      gsap.ticker.lagSmoothing(0);
    }

    const onScrollProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(Math.max(0, Math.min(1, window.scrollY / maxScroll)));

      // Deterministic viewport-based zone detection — 100% accurate even on fast flicks & instant jumps!
      const probeY = window.innerHeight * 0.36;
      const ordered: Array<[IslandZone, HTMLElement | null]> = [
        ["commission", commissionRef.current],
        ["terms", termsRef.current],
        ["works", worksRef.current],
        ["standard", standardRef.current],
        ["hero", heroRef.current]
      ];
      for (const [id, el] of ordered) {
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= probeY && r.bottom >= 80) {
          setZone((prev) => (prev === id ? prev : id));
          break;
        }
      }
    };
    window.addEventListener("scroll", onScrollProgress, { passive: true });
    onScrollProgress();

    const mm = gsap.matchMedia();

    // Shared section-zone observers for Dynamic Island morphing
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        ScrollTrigger.create({
          trigger: heroRef.current,
          start: "top 40%",
          end: "bottom 40%",
          onEnter: () => setZoneSmooth("hero"),
          onEnterBack: () => setZoneSmooth("hero")
        });
      }

      if (standardRef.current) {
        ScrollTrigger.create({
          trigger: standardRef.current,
          start: "top 48%",
          end: "bottom 45%",
          onEnter: () => setZoneSmooth("standard"),
          onEnterBack: () => setZoneSmooth("standard")
        });

        const cols = standardRef.current.querySelectorAll(".ledger-col");
        gsap.fromTo(
          cols,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: standardRef.current,
              start: "top 75%",
              once: true
            }
          }
        );
      }

      if (termsRef.current) {
        ScrollTrigger.create({
          trigger: termsRef.current,
          start: "top 48%",
          end: "bottom 45%",
          onEnter: () => setZoneSmooth("terms"),
          onEnterBack: () => setZoneSmooth("terms")
        });
      }

      if (commissionRef.current) {
        ScrollTrigger.create({
          trigger: commissionRef.current,
          start: "top 55%",
          end: "bottom bottom",
          onEnter: () => setZoneSmooth("commission"),
          onEnterBack: () => setZoneSmooth("commission")
        });
      }
    });

    // Desktop (>= 768px): Pinned Circular Orbital Showcase
    mm.add("(min-width: 768px)", () => {
      if (!worksRef.current) return;
      const st = ScrollTrigger.create({
        trigger: worksRef.current,
        start: "top top",
        end: "+=195%",
        pin: true,
        scrub: 0.55,
        anticipatePin: 1,
        onEnter: () => setZoneSmooth("works"),
        onEnterBack: () => setZoneSmooth("works"),
        onUpdate: (self) => {
          setOrbitPos(self.progress * (WORK_INDEX.length - 1));
        }
      });
      orbitalTriggerRef.current = st;
      return () => {
        orbitalTriggerRef.current = null;
        st.kill();
      };
    });

    // Mobile (< 768px): Zero vertical pin fatigue — native horizontal snap deck!
    mm.add("(max-width: 767px)", () => {
      if (!worksRef.current) return;
      const st = ScrollTrigger.create({
        trigger: worksRef.current,
        start: "top 48%",
        end: "bottom 45%",
        onEnter: () => setZoneSmooth("works"),
        onEnterBack: () => setZoneSmooth("works")
      });
      return () => st.kill();
    });

    const refreshId = setTimeout(() => ScrollTrigger.refresh(), 220);

    return () => {
      clearTimeout(refreshId);
      window.removeEventListener("scroll", onScrollProgress);
      mm.revert();
      ctx.revert();
      if (tickLenis) gsap.ticker.remove(tickLenis);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, [setZoneSmooth]);

  // Lock background scroll while preview modal is open
  useEffect(() => {
    if (!portalWork) return;
    lenisRef.current?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPortalWork(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenisRef.current?.start();
    };
  }, [portalWork]);

  // Smooth jump to any section
  const jumpTo = useCallback((target: IslandZone) => {
    const map: Record<IslandZone, HTMLElement | null> = {
      hero: heroRef.current,
      standard: standardRef.current,
      works: worksRef.current,
      terms: termsRef.current,
      commission: commissionRef.current
    };
    const el = map[target];
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.05 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  // Full 0% -> 100% Before/After Drag Sweep (NEVER clamped at 10..90!)
  const updateCompareFromX = (clientX: number) => {
    const rect = compareRef.current?.getBoundingClientRect();
    if (!rect) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setComparePct(Math.max(0, Math.min(100, raw)));
  };

  // Smoothly focus a specific project in Circular Showcase (zero scroll-fight!)
  const focusWorkIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(WORK_INDEX.length - 1, idx));
    const st = orbitalTriggerRef.current;
    if (st && window.innerWidth >= 768) {
      const targetScrollY =
        st.start + (st.end - st.start) * (clamped / (WORK_INDEX.length - 1));
      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetScrollY, { duration: 0.75 });
      } else {
        window.scrollTo({ top: targetScrollY, behavior: "smooth" });
      }
      return;
    }
    // Mobile native snap scroll
    setOrbitPos(clamped);
    const track = mobileTrackRef.current;
    const card = track?.children[clamped] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  };

  const handleMobileTrackScroll = () => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Infinity;
    Array.from(track.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const elCenter = el.offsetLeft + el.clientWidth / 2;
      const dist = Math.abs(center - elCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    setOrbitPos(bestIdx);
  };

  const openWorkItem = (item: WorkItem) => {
    if (item.external) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    } else {
      setPortalDevice("desktop");
      setPortalWork(item);
    }
  };

  const activeWorkIndex = Math.round(
    Math.max(0, Math.min(WORK_INDEX.length - 1, orbitPos))
  );
  const activeWork = WORK_INDEX[activeWorkIndex] ?? WORK_INDEX[0];
  const activePreset = HERO_COMPARE_PRESETS[comparePresetIdx] ?? HERO_COMPARE_PRESETS[0];
  const curr = CURRENCY_MAP[currency];

  const cleanBrand = brandName.trim() || "Lumière Dental Clinic";
  const cleanCity = city.trim() || "Dubai";
  const cleanHandle = handle.trim();

  // Executive-grade WhatsApp brief (zero cringe copy)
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
        scrollProgress={scrollProgress}
        expanded={islandExpanded}
        onToggleExpand={() => setIslandExpanded((v) => !v)}
        onCloseExpand={() => setIslandExpanded(false)}
        activeWork={activeWork}
        activeWorkIndex={activeWorkIndex}
        totalWorks={WORK_INDEX.length}
        currency={currency}
        onChangeCurrency={setCurrency}
        onJump={jumpTo}
        onOpenActiveWork={() => openWorkItem(activeWork)}
        whatsappHref={whatsappUrl}
        deliveryWeekday={deliveryWeekday}
      />

      <main>
        {/* ============================================================
            HERO — WARM DAYLIGHT STONE + 0%->100% INTERACTIVE COMPARISON
           ============================================================ */}
        <section ref={heroRef} className="hero-daylight">
          <div className="daylight-shimmer" aria-hidden="true" />

          <div
            className="vs-container"
            style={{
              opacity: revealed ? 1 : 0.01,
              transform: revealed ? "translate3d(0,0,0)" : "translate3d(0,16px,0)",
              transition:
                "opacity 0.65s var(--ease-cinema), transform 0.65s var(--ease-cinema)"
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
                  Bespoke editorial flagships with direct WhatsApp booking for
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
                    onClick={() => jumpTo("works")}
                  >
                    <span>Explore live builds</span>
                  </button>
                </div>

                <p className="hero-micro-reassure num">
                  {curr.splitText} · PayPal &amp; UPI · Zero monthly retainer
                </p>
              </div>

              {/* Interactive Full-Sweep 0% -> 100% Before/After Niche Preview */}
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
                          setComparePct(28);
                        }}
                      >
                        {preset.tab}
                      </button>
                    ))}
                  </div>
                  <span className="compare-hint">Drag 0%–100% to compare</span>
                </div>

                <div
                  ref={compareRef}
                  className="compare-stage"
                  role="slider"
                  aria-label="Drag from 0 to 100 percent to compare generic template with VISION Studios flagship"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(comparePct)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowLeft") setComparePct((p) => Math.max(0, p - 8));
                    if (e.key === "ArrowRight") setComparePct((p) => Math.min(100, p + 8));
                  }}
                  onPointerDown={(e) => {
                    draggingCompare.current = true;
                    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                    updateCompareFromX(e.clientX);
                  }}
                  onPointerMove={(e) => {
                    if (!draggingCompare.current) return;
                    updateCompareFromX(e.clientX);
                  }}
                  onPointerUp={() => {
                    draggingCompare.current = false;
                  }}
                  onPointerCancel={() => {
                    draggingCompare.current = false;
                  }}
                >
                  {/* AFTER: VISION Studios Bespoke Daylight Build (Right-aligned badges — ZERO collision!) */}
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

                  {/* BEFORE: Generic Template (Full 0% -> 100% clipPath sweep!) */}
                  <div
                    className="compare-layer compare-before"
                    style={{
                      clipPath: `inset(0 ${100 - comparePct}% 0 0)`,
                      visibility: comparePct <= 0.5 ? "hidden" : "visible"
                    }}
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
                    <span className="compare-old-foot">
                      Drag 0%–100%
                    </span>
                  </div>

                  {/* Handle */}
                  <div className="compare-divider" style={{ left: `${comparePct}%` }}>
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
            01 / STANDARD — CALM ARCHITECTURAL LEDGER
           ============================================================ */}
        <section ref={standardRef} id="standard" className="band-section band-recessed">
          <div className="vs-container">
            <div className="section-head-split">
              <div>
                <span className="mono-index">01 / Standard</span>
                <h2 className="section-h2">
                  Built to match the room your clients <em>walk into.</em>
                </h2>
              </div>
              <p className="section-lead">
                You have landed in the right place if your real-world clinic,
                studio, or villa looks ten times better than your current link in
                bio.
              </p>
            </div>

            <div className="ledger-3">
              <div className="ledger-col">
                <div className="ledger-stat num">48h</div>
                <h3 className="ledger-title">From brief to live preview</h3>
                <p className="ledger-copy">
                  One five-minute WhatsApp brief replaces six weeks of agency
                  calls, discovery decks, and stalled revisions.
                </p>
              </div>

              <div className="ledger-col">
                <div className="ledger-stat">1-Tap</div>
                <h3 className="ledger-title">WhatsApp concierge booking</h3>
                <p className="ledger-copy">
                  Every patient, villa guest, or client inquiry arrives in your
                  WhatsApp pre-filled with service, dates, and name — cutting out
                  18% OTA commissions and missed forms.
                </p>
              </div>

              <div className="ledger-col">
                <div className="ledger-stat num">50 / 50</div>
                <h3 className="ledger-title">Approve before final payment</h3>
                <p className="ledger-copy">
                  Reserve your 48-hour build window with {curr.deposit}. Settle
                  the remaining {curr.deposit} only after reviewing and approving
                  your live staging link.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            02 / SELECTED WORK — CIRCULAR ORBITAL (DESKTOP) + SNAP (MOBILE)
           ============================================================ */}
        <section ref={worksRef} id="works" className="orbital-section">
          <div className="vs-container orbital-top">
            <div>
              <span className="mono-index">02 / Selected Work</span>
              <h2 className="section-h2">
                Click through the exact experience your clients <em>use.</em>
              </h2>
            </div>

            <div className="orbital-nav-btns">
              <span className="mono-index num" style={{ marginRight: 6 }}>
                0{activeWorkIndex + 1} / 0{WORK_INDEX.length}
              </span>
              <button
                type="button"
                className="round-btn"
                aria-label="Previous build"
                onClick={() => focusWorkIndex(activeWorkIndex - 1)}
              >
                <ArrowLeft size={17} />
              </button>
              <button
                type="button"
                className="round-btn"
                aria-label="Next build"
                onClick={() => focusWorkIndex(activeWorkIndex + 1)}
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </div>

          {/* DESKTOP: Scroll-scrubbed circular orbital arc (smoothly synced with buttons!) */}
          <div className="orbital-desktop-stage">
            <div className="orbital-horizon" aria-hidden="true" />
            {WORK_INDEX.map((item, idx) => {
              const delta = idx - orbitPos;
              const absD = Math.abs(delta);
              const isCenter = absD < 0.45;
              const angleRad = delta * 0.28;
              const x = Math.sin(angleRad) * 1680;
              const y = (1 - Math.cos(angleRad)) * 680;
              const rot = delta * 5.2;
              const scale = Math.max(0.78, 1 - absD * 0.11);
              const opacity = Math.max(0.24, 1 - absD * 0.3);
              const zIndex = 30 - Math.round(absD * 10);

              return (
                <article
                  key={item.id}
                  className={`orbital-plinth ${isCenter ? "is-center" : ""}`}
                  style={{
                    zIndex,
                    opacity,
                    transform: `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`
                  }}
                  onClick={() => {
                    if (!isCenter) {
                      focusWorkIndex(idx);
                    } else {
                      openWorkItem(item);
                    }
                  }}
                >
                  <div className="plinth-media">
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      decoding="async"
                    />
                    <span className="plinth-badge">
                      {item.number} · {item.outcome}
                    </span>
                  </div>
                  <div className="plinth-body">
                    <h3 className="plinth-title">{item.title}</h3>
                    <p className="plinth-desc">{item.summary}</p>
                    <div className="plinth-foot">
                      <span className="plinth-loc">{item.location}</span>
                      <button
                        type="button"
                        className="plinth-cta"
                        onClick={(e) => {
                          e.stopPropagation();
                          openWorkItem(item);
                        }}
                      >
                        <span>{item.external ? "Visit site" : "Try live build"}</span>
                        <ArrowUpRight size={13} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* MOBILE (< 768px): Native 60fps horizontal swipe snap track (ZERO scroll-jacking!) */}
          <div
            ref={mobileTrackRef}
            className="orbital-mobile-track"
            onScroll={handleMobileTrackScroll}
          >
            {WORK_INDEX.map((item) => (
              <article
                key={item.id}
                className="orbital-mobile-card"
                onClick={() => openWorkItem(item)}
              >
                <div className="plinth-media">
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    decoding="async"
                  />
                  <span className="plinth-badge">
                    {item.number} · {item.outcome}
                  </span>
                </div>
                <div className="plinth-body">
                  <h3 className="plinth-title">{item.title}</h3>
                  <p className="plinth-desc">{item.summary}</p>
                  <div className="plinth-foot">
                    <span className="plinth-loc">{item.location}</span>
                    <button
                      type="button"
                      className="plinth-cta"
                      onClick={(e) => {
                        e.stopPropagation();
                        openWorkItem(item);
                      }}
                    >
                      <span>{item.external ? "Visit site" : "Try live"}</span>
                      <ArrowUpRight size={13} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="orbital-dots">
            {WORK_INDEX.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`View ${item.title}`}
                className={`dot-bar ${activeWorkIndex === idx ? "is-active" : ""}`}
                onClick={() => focusWorkIndex(idx)}
              />
            ))}
          </div>
        </section>

        {/* ============================================================
            03 / TERMS & SCOPE LEDGER — TRANSPARENT $600 ($300 + $300)
           ============================================================ */}
        <section ref={termsRef} id="terms" className="band-section band-recessed">
          <div className="vs-container terms-grid">
            <div>
              <span className="mono-index">03 / Transparent Terms</span>
              <h2 className="section-h2">
                Agency craft. <em>Zero retainer drag.</em>
              </h2>
              <p className="section-lead" style={{ marginTop: 18 }}>
                Traditional agencies quote $4,000+ because you fund account
                managers and six-week meetings. We removed everything except
                senior design, clean mobile engineering, and direct WhatsApp
                execution.
              </p>

              <div className="roi-callout">
                <strong>Fast payback math:</strong> One cosmetic consult in Dubai
                (AED 2,200) or three direct boutique villa nights saved from 18%
                Airbnb fees covers the entire build — and you own the site
                forever with zero monthly lock-in.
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

            <div className="scope-sheet">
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
            04 / COMMISSION — LIVE +48H WEEKDAY & EXECUTIVE WHATSAPP BRIEF
           ============================================================ */}
        <section ref={commissionRef} id="commission" className="band-section">
          <div className="vs-container">
            <div className="section-head-split" style={{ marginBottom: 36 }}>
              <div>
                <span className="mono-index">04 / Commission</span>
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
              <div className="commission-card">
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

              <div>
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
                        your secure {curr.deposit} PayPal / Card / UPI kickoff
                        link when you&apos;re ready.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="founder-note-card">
                  <div>
                    <strong>Led directly by {STUDIO_INFO.founder}</strong>
                    Direct engineering &amp; design — PayPal (Visa / Mastercard /
                    Apple Pay) &amp; UPI accepted.
                  </div>
                  <span className="mono-index">2 slots / wk</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* MINIMAL ARCHITECTURAL FOOTER */}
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
              <h3>Interactive Demos</h3>
              <ul>
                <li>
                  <Link href="/preview/lumiere-derma-dubai">
                    Lumière Derma &amp; Dental (Dubai)
                  </Link>
                </li>
                <li>
                  <Link href="/preview/cedar-house-rishikesh">
                    Cedar House Sanctuary (Villa)
                  </Link>
                </li>
                <li>
                  <Link href="/preview/maison-noor-interiors">
                    Maison Noor Interiors (Dubai)
                  </Link>
                </li>
                <li>
                  <a
                    href="https://aero-pulse-one.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    AeroPulse Observatory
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

      {/* IN-PLACE LIVE INTERACTIVE PREVIEW PORTAL (DESKTOP <-> MOBILE TOGGLE) */}
      {portalWork && (
        <div
          className="portal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Live preview of ${portalWork.title}`}
          onClick={() => setPortalWork(null)}
        >
          <div className="portal-shell" onClick={(e) => e.stopPropagation()}>
            <div className="portal-bar">
              <div>
                <div style={{ fontWeight: 600, fontSize: "0.94rem" }}>
                  {portalWork.title}
                </div>
                <div className="mono-index" style={{ fontSize: "0.72rem" }}>
                  {portalWork.location} · {portalWork.outcome}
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
                      portalDevice === "desktop" ? "var(--ink-primary)" : undefined
                  }}
                  aria-label="Desktop view"
                  onClick={() => setPortalDevice("desktop")}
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
                      portalDevice === "mobile" ? "var(--ink-primary)" : undefined
                  }}
                  aria-label="Mobile phone view"
                  onClick={() => setPortalDevice("mobile")}
                >
                  <Smartphone size={15} />
                </button>
                <a
                  href={portalWork.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="plinth-cta"
                  style={{ textDecoration: "none" }}
                >
                  <span>Full tab</span>
                  <ExternalLink size={13} />
                </a>
                <button
                  type="button"
                  className="round-btn"
                  style={{ width: 36, height: 36 }}
                  aria-label="Close preview"
                  onClick={() => setPortalWork(null)}
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            <div className="portal-viewport-wrap">
              <iframe
                src={portalWork.href}
                title={portalWork.title}
                className={`portal-iframe ${portalDevice === "mobile" ? "is-mobile" : ""}`}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
