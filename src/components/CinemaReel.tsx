"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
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
  Sparkles,
  X
} from "lucide-react";
import { CinemaPreloader } from "@/components/CinemaPreloader";
import { LiquidObsidianCanvas } from "@/components/LiquidObsidianCanvas";
import {
  HERO_PHOTO,
  STUDIO_INFO,
  WORK_INDEX,
  buildWhatsappHref,
  type WorkItem
} from "@/lib/studio-data";

gsap.registerPlugin(ScrollTrigger);

const SECTORS = [
  "Aesthetic / Dental Clinic",
  "Interior & Architecture",
  "Boutique Villa / Stay",
  "Private Luxury Brand"
] as const;

const CURRENCIES = [
  { code: "USD", label: "USD ($600)", total: "$600", unit: "USD", split: "$300 + $300" },
  { code: "AED", label: "AED (2,200)", total: "AED 2,200", unit: "AED", split: "AED 1,100 + 1,100" },
  { code: "INR", label: "INR (₹50,500)", total: "₹50,500", unit: "INR", split: "₹25,250 + ₹25,250" }
] as const;

const SCENE_LABELS = ["Opening", "Arrival", "Works", "Challenge", "Commission"];

export function CinemaReel() {
  const [revealed, setRevealed] = useState(false);
  const [activeScene, setActiveScene] = useState(0);
  const [lightChrome, setLightChrome] = useState(false);

  // Interactive Hero Before/After Drag Lens
  const [lensPct, setLensPct] = useState(54);
  const lensRef = useRef<HTMLDivElement | null>(null);
  const draggingLens = useRef(false);

  // Circular Horizontal Orbital Carousel (0 .. WORK_INDEX.length - 1)
  const [orbitPos, setOrbitPos] = useState(0);
  const [manualOverride, setManualOverride] = useState<number | null>(null);
  const swipeStart = useRef<{ x: number; pos: number } | null>(null);

  // In-Place Preview Portal Modal
  const [portalWork, setPortalWork] = useState<WorkItem | null>(null);
  const [portalDevice, setPortalDevice] = useState<"desktop" | "mobile">("desktop");

  // Commission Vault Interactive State
  const [sector, setSector] = useState<string>(SECTORS[0]);
  const [currencyCode, setCurrencyCode] = useState<"USD" | "AED" | "INR">("USD");
  const [brandName, setBrandName] = useState("");
  const [city, setCity] = useState("");
  const [handle, setHandle] = useState("");
  const [copied, setCopied] = useState(false);

  // DOM Refs for GSAP ScrollTrigger Cinema
  const lenisRef = useRef<Lenis | null>(null);
  const openingPinRef = useRef<HTMLElement | null>(null);
  const scene1LayerRef = useRef<HTMLDivElement | null>(null);
  const scene2LayerRef = useRef<HTMLDivElement | null>(null);
  const orbitalPinRef = useRef<HTMLElement | null>(null);
  const alabasterRef = useRef<HTMLDivElement | null>(null);
  const challengeRef = useRef<HTMLElement | null>(null);
  const vaultRef = useRef<HTMLElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  const handleReveal = useCallback(() => {
    setRevealed(true);
  }, []);

  // Desktop Magnetic Reticle Cursor (disabled automatically on touch screens)
  useEffect(() => {
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFinePointer || !cursorRef.current) return;

    const el = cursorRef.current;
    let cx = window.innerWidth / 2;
    let cy = window.innerHeight / 2;
    let tx = cx;
    let ty = cy;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      el.classList.add("is-visible");
      const interactive = (e.target as HTMLElement | null)?.closest(
        "a, button, input, .orbital-card, .lens-card"
      );
      el.classList.toggle("is-hover", Boolean(interactive));
    };

    const onLeave = () => el.classList.remove("is-visible");

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    const loop = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  // Lenis Inertial Scroll (Desktop Smooth Wheel, Native Crisp Touch on Mobile) + GSAP ScrollTrigger Cinema
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReduced,
      syncTouch: false
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const tickLenis = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tickLenis);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // SCENE 1 -> SCENE 2 PINNED PORTAL DIVE
      if (openingPinRef.current && scene1LayerRef.current && scene2LayerRef.current) {
        gsap.set(scene2LayerRef.current, {
          opacity: 0,
          scale: 0.88,
          y: 44,
          pointerEvents: "none"
        });

        const openTl = gsap.timeline({
          scrollTrigger: {
            trigger: openingPinRef.current,
            start: "top top",
            end: isMobile ? "+=115%" : "+=145%",
            pin: true,
            scrub: 0.65,
            anticipatePin: 1,
            onUpdate: (self) => {
              setActiveScene(self.progress < 0.48 ? 0 : 1);
            }
          }
        });

        openTl
          .fromTo(
            scene1LayerRef.current,
            { scale: 1, opacity: 1, y: 0 },
            {
              scale: isMobile ? 1.18 : 1.32,
              opacity: 0,
              y: -36,
              duration: 0.48,
              ease: "power2.inOut"
            },
            0.05
          )
          .set(scene1LayerRef.current, { pointerEvents: "none" }, 0.48)
          .set(scene2LayerRef.current, { pointerEvents: "auto" }, 0.42)
          .to(
            scene2LayerRef.current,
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.52,
              ease: "power2.out"
            },
            0.42
          );
      }

      // SCENE 3: PINNED CIRCULAR HORIZONTAL ORBITAL WORKS CAROUSEL
      if (orbitalPinRef.current) {
        ScrollTrigger.create({
          trigger: orbitalPinRef.current,
          start: "top top",
          end: isMobile ? "+=160%" : "+=210%",
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          onEnter: () => setActiveScene(2),
          onEnterBack: () => setActiveScene(2),
          onUpdate: (self) => {
            setManualOverride(null);
            setOrbitPos(self.progress * (WORK_INDEX.length - 1));
          }
        });
      }

      // SCENE 4: OBSIDIAN -> ALABASTER CURTAIN WIPE & OBJECTION REVEALS
      if (alabasterRef.current) {
        ScrollTrigger.create({
          trigger: alabasterRef.current,
          start: "top 68px",
          end: "bottom bottom",
          onEnter: () => {
            setLightChrome(true);
            setActiveScene(3);
          },
          onLeaveBack: () => {
            setLightChrome(false);
            setActiveScene(2);
          }
        });
      }

      if (challengeRef.current) {
        const cards = challengeRef.current.querySelectorAll(".objection-card");
        gsap.fromTo(
          cards,
          { y: 42, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: challengeRef.current,
              start: "top 72%"
            }
          }
        );
      }

      if (vaultRef.current) {
        ScrollTrigger.create({
          trigger: vaultRef.current,
          start: "top 55%",
          onEnter: () => setActiveScene(4),
          onLeaveBack: () => setActiveScene(3)
        });
      }
    });

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
      gsap.ticker.remove(tickLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock background scroll while preview portal is open
  useEffect(() => {
    if (portalWork) {
      lenisRef.current?.stop();
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setPortalWork(null);
      };
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("keydown", onKey);
        lenisRef.current?.start();
      };
    }
  }, [portalWork]);

  // Smooth jump to scene via nav or rail
  const jumpTo = (target: "opening" | "works" | "challenge" | "commission") => {
    const map = {
      opening: openingPinRef.current,
      works: orbitalPinRef.current,
      challenge: challengeRef.current,
      commission: vaultRef.current
    };
    const el = map[target];
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.15 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Interactive Before/After Lens Pointer Drag
  const updateLensFromClientX = (clientX: number) => {
    const box = lensRef.current?.getBoundingClientRect();
    if (!box) return;
    const raw = ((clientX - box.left) / box.width) * 100;
    setLensPct(Math.max(10, Math.min(90, raw)));
  };

  // Current Orbital Index (scroll-driven or button/swipe-adjusted)
  const effectiveOrbit = manualOverride !== null ? manualOverride : orbitPos;
  const activeWorkIndex = Math.round(
    Math.max(0, Math.min(WORK_INDEX.length - 1, effectiveOrbit))
  );

  const stepOrbit = (delta: number) => {
    const next = Math.max(0, Math.min(WORK_INDEX.length - 1, activeWorkIndex + delta));
    setManualOverride(next);
  };

  const activeCurrency =
    CURRENCIES.find((c) => c.code === currencyCode) ?? CURRENCIES[0];

  const cleanBrand = brandName.trim() || "Aura Aesthetic Clinic";
  const cleanCity = city.trim() || "Dubai Marina";
  const cleanHandle = handle.trim();

  const whatsappBrief = [
    `Hello VISION Studios,`,
    `I want my brand to become hard to ignore — commissioning the 48-hour build (${activeCurrency.total}, divided ${activeCurrency.split} via PayPal or UPI).`,
    `Business: ${cleanBrand}`,
    `Category: ${sector}`,
    `City: ${cleanCity}`,
    cleanHandle ? `Current link: ${cleanHandle}` : null
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = buildWhatsappHref(STUDIO_INFO.whatsappDigits, whatsappBrief);
  const mailtoUrl = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
    `VISION Studios 48h Commission — ${cleanBrand}`
  )}&body=${encodeURIComponent(whatsappBrief)}`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(whatsappBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const uniqueCredits = Array.from(
    new Map(
      [HERO_PHOTO, ...WORK_INDEX.map((w) => w.image)].map((img) => [
        img.creditUrl,
        { name: img.creditName, url: img.creditUrl }
      ])
    ).values()
  );

  return (
    <>
      <CinemaPreloader onReveal={handleReveal} />
      <LiquidObsidianCanvas />
      <div ref={cursorRef} className="reticle-cursor" aria-hidden="true" />

      {/* Floating Glass Cinema Nav */}
      <header className={`cinema-nav ${lightChrome ? "is-light" : ""}`}>
        <button
          type="button"
          className="cinema-brand"
          style={{ background: "none", border: 0, cursor: "pointer" }}
          onClick={() => jumpTo("opening")}
        >
          <span className="cinema-brand-dot" aria-hidden="true" />
          <span>VISION STUDIOS</span>
        </button>

        <nav className="cinema-nav-links" aria-label="Primary scenes">
          <button
            type="button"
            className={`cinema-nav-link ${activeScene <= 1 ? "is-active" : ""}`}
            onClick={() => jumpTo("opening")}
          >
            Opening
          </button>
          <button
            type="button"
            className={`cinema-nav-link ${activeScene === 2 ? "is-active" : ""}`}
            onClick={() => jumpTo("works")}
          >
            Selected works
          </button>
          <button
            type="button"
            className={`cinema-nav-link ${activeScene === 3 ? "is-active" : ""}`}
            onClick={() => jumpTo("challenge")}
          >
            Why $600
          </button>
          <button
            type="button"
            className={`cinema-nav-link ${activeScene === 4 ? "is-active" : ""}`}
            onClick={() => jumpTo("commission")}
          >
            Commission
          </button>
        </nav>

        <button
          type="button"
          className="cinema-cta-pill"
          onClick={() => jumpTo("commission")}
        >
          <span>Start ($300)</span>
          <ArrowUpRight size={15} />
        </button>
      </header>

      {/* Right Scene Progress Rail (Desktop) */}
      <div
        className={`scene-rail ${lightChrome ? "is-light" : ""}`}
        aria-label="Scene indicator"
      >
        {SCENE_LABELS.map((label, idx) => (
          <button
            key={label}
            type="button"
            aria-label={`Jump to ${label}`}
            title={label}
            className={`scene-dot ${activeScene === idx ? "is-active" : ""}`}
            onClick={() =>
              jumpTo(
                idx <= 1
                  ? "opening"
                  : idx === 2
                  ? "works"
                  : idx === 3
                  ? "challenge"
                  : "commission"
              )
            }
          />
        ))}
      </div>

      <main className="cinema-main">
        {/* ============================================================
            SCENE 1 + SCENE 2: PINNED CONTINUOUS OPENING -> Z-ZOOM ARRIVAL
           ============================================================ */}
        <section ref={openingPinRef} className="scene-opening-pin">
          {/* SCENE 1 LAYER (owned exclusively by GSAP ScrollTrigger — never conflicts with React state) */}
          <div ref={scene1LayerRef} className="scene-layer">
            <div
              className="s1-grid"
              style={{
                opacity: revealed ? 1 : 0.01,
                transform: revealed ? "translate3d(0,0,0)" : "translate3d(0,20px,0)",
                transition: "opacity 0.75s var(--ease-cinema), transform 0.75s var(--ease-cinema)"
              }}
            >
              <div>
                <div className="s1-kicker">
                  <Sparkles size={14} />
                  <span>VISION Studios · 48-Hour Digital Architecture</span>
                </div>

                <h1 className="s1-headline">
                  Want an online presence
                  <span className="s1-headline-serif">
                    or become hard to ignore?
                  </span>
                </h1>

                <p className="s1-sub">
                  Forget static 2019 templates. We engineer 60fps flagship websites
                  and direct WhatsApp booking desks for clinics, interior studios,
                  and boutique stays.
                </p>

                <div className="s1-actions">
                  <button
                    type="button"
                    className="btn-champagne"
                    onClick={() => jumpTo("commission")}
                  >
                    <span>Make me hard to ignore</span>
                    <ArrowUpRight size={17} />
                  </button>
                  <button
                    type="button"
                    className="btn-ghost-dark"
                    onClick={() => jumpTo("works")}
                  >
                    <span>Watch live builds</span>
                  </button>
                </div>
              </div>

              {/* Interactive Before/After Drag Lens */}
              <div
                ref={lensRef}
                className="lens-card"
                role="slider"
                aria-label="Drag to compare old template website with VISION Studios build"
                aria-valuemin={10}
                aria-valuemax={90}
                aria-valuenow={Math.round(lensPct)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") setLensPct((p) => Math.max(10, p - 6));
                  if (e.key === "ArrowRight") setLensPct((p) => Math.min(90, p + 6));
                }}
                onPointerDown={(e) => {
                  draggingLens.current = true;
                  (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                  updateLensFromClientX(e.clientX);
                }}
                onPointerMove={(e) => {
                  if (!draggingLens.current) return;
                  updateLensFromClientX(e.clientX);
                }}
                onPointerUp={() => {
                  draggingLens.current = false;
                }}
                onPointerCancel={() => {
                  draggingLens.current = false;
                }}
              >
                {/* AFTER: VISION Studios 60fps Build */}
                <div className="lens-after">
                  <img src={HERO_PHOTO.src} alt={HERO_PHOTO.alt} />
                  <div className="lens-after-ui">
                    <span className="lens-pill lens-pill-after">
                      VISION Studios · 0.4s · 60fps
                    </span>
                    <div className="lens-after-footer">
                      <div className="lens-after-title">
                        Quiet Luxury.<br />Instant Booking.
                      </div>
                      <span className="lens-after-badge">WhatsApp Ready</span>
                    </div>
                  </div>
                </div>

                {/* BEFORE: Generic Static Template */}
                <div
                  className="lens-before"
                  style={{ clipPath: `inset(0 ${100 - lensPct}% 0 0)` }}
                >
                  <span className="lens-pill lens-pill-before">
                    Generic Template · 6.2s Load
                  </span>
                  <div className="lens-old-nav">
                    <span>Welcome to Our Site</span>
                    <span>Home | About | Contact</span>
                  </div>
                  <div className="lens-old-body">
                    <div className="lens-old-bar" style={{ width: "68%" }} />
                    <div className="lens-old-bar" style={{ width: "92%" }} />
                    <div className="lens-old-bar" style={{ width: "54%" }} />
                    <div style={{ fontSize: "0.75rem", color: "#6b7280", marginTop: 4 }}>
                      Static form · Zero mobile polish · Visitors bounce
                    </div>
                  </div>
                  <div style={{ fontSize: "0.74rem", color: "#4b5563" }}>
                    Drag handle to transform →
                  </div>
                </div>

                {/* Handle */}
                <div className="lens-divider" style={{ left: `${lensPct}%` }}>
                  <div className="lens-knob">
                    <MoveHorizontal size={18} />
                  </div>
                </div>
              </div>
            </div>

            <div className="scroll-cue" aria-hidden="true">
              <span className="scroll-cue-line" />
              <span>SCROLL TO ENTER THE REEL</span>
              <span className="scroll-cue-line" />
            </div>
          </div>

          {/* SCENE 2 LAYER: Z-ZOOM ARRIVAL */}
          <div ref={scene2LayerRef} className="scene-layer">
            <div className="s2-wrap">
              <div className="s1-kicker">
                <span>Scene 02 · Arrival</span>
              </div>

              <h2 className="s2-title">
                You have landed in <em>the right place.</em>
              </h2>

              <p className="s2-lead">
                While local agencies quote $4,000 and disappear for six weeks,
                VISION Studios turns your business into an unforgettable, mobile-first
                WhatsApp conversion machine in 48 hours.
              </p>

              <div className="s2-hud-row">
                <div className="s2-hud-card">
                  <div className="s2-hud-val num">48 hrs</div>
                  <div className="s2-hud-label">From brief to live custom domain</div>
                </div>
                <div className="s2-hud-card">
                  <div className="s2-hud-val num">60 fps</div>
                  <div className="s2-hud-label">GPU-light motion on phones &amp; desktop</div>
                </div>
                <div className="s2-hud-card">
                  <div className="s2-hud-val num">1-Tap</div>
                  <div className="s2-hud-label">Direct WhatsApp appointment booking</div>
                </div>
                <div className="s2-hud-card">
                  <div className="s2-hud-val num">$600</div>
                  <div className="s2-hud-label">$300 start + $300 launch · PayPal &amp; UPI</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SCENE 3: PINNED CIRCULAR HORIZONTAL ORBITAL WORKS CAROUSEL
           ============================================================ */}
        <section ref={orbitalPinRef} id="works" className="scene-orbital">
          <div className="vs-container orbital-head">
            <div>
              <div className="s1-kicker">
                <span>Scene 03 · Scroll or Swipe Orbital Showcase</span>
              </div>
              <h2 className="orbital-title">
                Selected works, in motion.
              </h2>
            </div>

            <div className="orbital-controls">
              <span className="num" style={{ fontSize: "0.86rem", color: "var(--champagne)", marginRight: 6 }}>
                0{activeWorkIndex + 1} / 0{WORK_INDEX.length}
              </span>
              <button
                type="button"
                className="orbital-icon-btn"
                aria-label="Previous project"
                onClick={() => stepOrbit(-1)}
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                className="orbital-icon-btn"
                aria-label="Next project"
                onClick={() => stepOrbit(1)}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div
            className="orbital-stage"
            onTouchStart={(e) => {
              swipeStart.current = {
                x: e.touches[0].clientX,
                pos: effectiveOrbit
              };
            }}
            onTouchMove={(e) => {
              if (!swipeStart.current) return;
              const dx = e.touches[0].clientX - swipeStart.current.x;
              if (Math.abs(dx) > 12) {
                const next = Math.max(
                  0,
                  Math.min(WORK_INDEX.length - 1, swipeStart.current.pos - dx / 220)
                );
                setManualOverride(next);
              }
            }}
            onTouchEnd={() => {
              if (!swipeStart.current) return;
              swipeStart.current = null;
              setManualOverride((curr) =>
                curr === null ? null : Math.round(curr)
              );
            }}
          >
            <div className="orbital-arc-ring" aria-hidden="true" />

            {WORK_INDEX.map((item, idx) => {
              const offset = idx - effectiveOrbit;
              const absOffset = Math.abs(offset);
              const isCenter = absOffset < 0.45;
              const isCompact = typeof window !== "undefined" && window.innerWidth < 768;

              // True circular orbital arc math (horizontal sweep + curved drop + 3D banking)
              const xPx = offset * (isCompact ? 310 : 455);
              const yArc = offset * offset * (isCompact ? 26 : 44);
              const rotZ = offset * (isCompact ? 4.2 : 6.2);
              const rotY = offset * (isCompact ? -12 : -20);
              const scale = Math.max(0.72, 1 - absOffset * 0.14);
              const opacity = Math.max(0.18, 1 - absOffset * 0.34);
              const zIndex = 30 - Math.round(absOffset * 10);

              return (
                <article
                  key={item.id}
                  className={`orbital-card ${isCenter ? "is-center" : ""}`}
                  style={{
                    zIndex,
                    opacity,
                    transform: `translate3d(calc(-50% + ${xPx}px), calc(-50% + ${yArc}px), 0) scale(${scale}) rotateZ(${rotZ}deg) rotateY(${rotY}deg)`
                  }}
                  onClick={() => {
                    if (!isCenter) {
                      setManualOverride(idx);
                    } else {
                      setPortalDevice("desktop");
                      setPortalWork(item);
                    }
                  }}
                >
                  <div className="orbital-media">
                    <img src={item.image.src} alt={item.image.alt} loading="eager" />
                    <span className="orbital-tag">
                      {item.number} · {item.category}
                    </span>
                  </div>

                  <div className="orbital-body">
                    <h3 className="orbital-card-title">{item.title}</h3>
                    <p className="orbital-card-desc">{item.summary}</p>
                    <div className="orbital-card-foot">
                      <span className="orbital-loc">{item.location}</span>
                      <button
                        type="button"
                        className="orbital-open-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (item.external) {
                            window.open(item.href, "_blank", "noopener,noreferrer");
                          } else {
                            setPortalDevice("desktop");
                            setPortalWork(item);
                          }
                        }}
                      >
                        <span>{item.external ? "Open live" : "Launch preview"}</span>
                        <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="orbital-dots">
            {WORK_INDEX.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Focus ${item.title}`}
                className={`orbital-dot-pill ${activeWorkIndex === idx ? "is-active" : ""}`}
                onClick={() => setManualOverride(idx)}
              />
            ))}
          </div>
        </section>

        {/* ============================================================
            SCENE 4 + SCENE 5: OBSIDIAN -> ALABASTER CURTAIN WIPE
           ============================================================ */}
        <div ref={alabasterRef} className="alabaster-sheet">
          {/* SCENE 4: "SO... WHAT'S STOPPING YOU?" */}
          <section ref={challengeRef} id="challenge" className="scene-challenge">
            <div className="vs-container">
              <div
                style={{
                  fontSize: "0.84rem",
                  fontWeight: 600,
                  color: "var(--emerald)"
                }}
              >
                Scene 04 · Zero Friction
              </div>

              <h2 className="challenge-headline">
                So… <span>what&apos;s stopping you?</span>
              </h2>

              <div className="objection-grid">
                <div className="objection-card">
                  <span className="objection-strike">
                    &ldquo;Agencies charge $4,000+ upfront&rdquo;
                  </span>
                  <div className="objection-answer num">$600 Flat ($300 + $300)</div>
                  <p className="objection-copy">
                    Start with just $300. Inspect your live staging site first, and
                    settle the remaining $300 only when you love it and go live.
                  </p>
                </div>

                <div className="objection-card">
                  <span className="objection-strike">
                    &ldquo;Web projects drag on for 6 weeks&rdquo;
                  </span>
                  <div className="objection-answer num">Live in 48 Hours</div>
                  <p className="objection-copy">
                    Custom architecture, mobile optimization, Google Maps JSON-LD
                    schema, and your interactive WhatsApp desk deployed in two days.
                  </p>
                </div>

                <div className="objection-card">
                  <span className="objection-strike">
                    &ldquo;International payments are a headache&rdquo;
                  </span>
                  <div className="objection-answer">PayPal &amp; UPI Only</div>
                  <p className="objection-copy">
                    One-tap Visa / Mastercard / PayPal worldwide, or instant UPI for
                    India &amp; NRI founders. Zero wire delays, full source ownership.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SCENE 5: INTERACTIVE $600 COMMISSION VAULT + LIVE WHATSAPP PHONE */}
          <section ref={vaultRef} id="commission" className="scene-vault">
            <div className="vs-container vault-grid">
              <div className="vault-card">
                <div className="vault-price-row">
                  <div>
                    <div style={{ fontSize: "0.82rem", color: "var(--ink-muted)", fontWeight: 600 }}>
                      Complete 48-Hour Studio Build
                    </div>
                    <div className="vault-price num">{activeCurrency.total}</div>
                  </div>
                  <span className="vault-split-badge num">
                    <Check size={15} />
                    <span>{activeCurrency.split} · PayPal &amp; UPI</span>
                  </span>
                </div>

                <div className="vault-field">
                  <span className="vault-label">Display currency</span>
                  <div className="vault-chips">
                    {CURRENCIES.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        className="vault-chip num"
                        aria-pressed={currencyCode === c.code}
                        onClick={() => setCurrencyCode(c.code)}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="vault-field">
                  <span className="vault-label">Your business category</span>
                  <div className="vault-chips">
                    {SECTORS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        className="vault-chip"
                        aria-pressed={sector === item}
                        onClick={() => setSector(item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="vault-input-row" style={{ marginTop: 18 }}>
                  <label className="vault-field" style={{ marginTop: 0 }}>
                    <span className="vault-label">Brand or clinic name</span>
                    <input
                      type="text"
                      className="vault-input"
                      placeholder="e.g. Aura Aesthetic Clinic"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                    />
                  </label>
                  <label className="vault-field" style={{ marginTop: 0 }}>
                    <span className="vault-label">City</span>
                    <input
                      type="text"
                      className="vault-input"
                      placeholder="e.g. Dubai Marina"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </label>
                </div>

                <label className="vault-field">
                  <span className="vault-label">Current website or Instagram (optional)</span>
                  <input
                    type="text"
                    className="vault-input"
                    placeholder="e.g. @auraclinic.dxb"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                  />
                </label>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 10,
                    marginTop: 24,
                    paddingTop: 20,
                    borderTop: "1px solid var(--rule-light)"
                  }}
                >
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-obsidian"
                  >
                    <MessageCircle size={17} />
                    <span>Launch brief on WhatsApp</span>
                  </a>
                  <a href={mailtoUrl} className="btn-outline-light">
                    <Mail size={16} />
                    <span>Email desk@odinsystems.in</span>
                  </a>
                  <button
                    type="button"
                    className="btn-outline-light"
                    onClick={handleCopyBrief}
                  >
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Live Interactive WhatsApp Phone Preview */}
              <div>
                <div className="phone-frame">
                  <div className="phone-screen">
                    <div className="phone-wa-header">
                      <div>
                        <div style={{ fontWeight: 700, fontSize: "0.92rem" }}>
                          VISION Studios Desk
                        </div>
                        <div style={{ fontSize: "0.74rem", color: "#8696a0" }}>
                          {STUDIO_INFO.whatsappDisplay} · Replies in minutes
                        </div>
                      </div>
                      <span
                        style={{
                          padding: "4px 10px",
                          borderRadius: 999,
                          background: "rgba(37, 211, 102, 0.18)",
                          color: "#25d366",
                          fontSize: "0.72rem",
                          fontWeight: 600
                        }}
                      >
                        Online
                      </span>
                    </div>

                    <div className="phone-wa-body">
                      <div className="wa-bubble wa-bubble-out">{whatsappBrief}</div>
                      <div className="wa-bubble wa-bubble-in">
                        Received for {cleanBrand} ({cleanCity}). Your live preview link
                        will be ready within 48 hours — sending your {activeCurrency.split.split(" + ")[0]}{" "}
                        PayPal / UPI kickoff invoice now.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="phone-trust-strip">
                  <div className="trust-mini">
                    <strong>100% Mobile-First</strong>
                    Engineered to feel just as silky on iPhone &amp; Android as desktop.
                  </div>
                  <div className="trust-mini">
                    <strong>PayPal &amp; UPI Verified</strong>
                    Subsidiary of ODIN Systems · Full source &amp; domain ownership.
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* COLOPHON FOOTER */}
          <footer className="vs-footer">
            <div className="vs-container">
              <div className="vs-footer-grid">
                <div>
                  <h3>VISION Studios</h3>
                  <p style={{ margin: 0, fontSize: "0.88rem", maxWidth: "40ch" }}>
                    {STUDIO_INFO.parent}. High-velocity, hyper-responsive websites
                    and direct WhatsApp booking desks built in 48 hours at $600 USD
                    ($300 + $300) via PayPal &amp; UPI.
                  </p>
                </div>

                <div>
                  <h3>Live Prototypes</h3>
                  <ul>
                    <li>
                      <Link href="/preview/lumiere-derma-dubai">
                        Lumière Derma &amp; Dental (Dubai)
                      </Link>
                    </li>
                    <li>
                      <Link href="/preview/maison-noor-interiors">
                        Maison Noor Interiors (Dubai)
                      </Link>
                    </li>
                    <li>
                      <Link href="/preview/cedar-house-rishikesh">
                        Cedar House Sanctuary (Stay)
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
                  <h3>Billing &amp; Legal</h3>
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
                <span>© 2026 VISION Studios (ODIN Systems). All rights reserved.</span>
                <span>
                  Photographs:{" "}
                  {uniqueCredits.map((c, i) => (
                    <span key={c.url}>
                      <a href={c.url} target="_blank" rel="noopener noreferrer">
                        {c.name}
                      </a>
                      {i < uniqueCredits.length - 1 ? ", " : " (Wikimedia Commons)"}
                    </span>
                  ))}
                </span>
              </div>
            </div>
          </footer>
        </div>
      </main>

      {/* IN-PLACE LIVE INTERACTIVE PREVIEW PORTAL (ZERO STATIC PAGE JUMP) */}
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
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.95rem" }}>
                  {portalWork.title}
                </div>
                <div style={{ fontSize: "0.75rem", color: "var(--ivory-soft)" }}>
                  {portalWork.category} · {portalWork.location}
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <button
                  type="button"
                  className="orbital-icon-btn"
                  style={{
                    width: 38,
                    height: 38,
                    borderColor:
                      portalDevice === "desktop" ? "var(--champagne-bright)" : undefined
                  }}
                  aria-label="Desktop preview"
                  onClick={() => setPortalDevice("desktop")}
                >
                  <Monitor size={16} />
                </button>
                <button
                  type="button"
                  className="orbital-icon-btn"
                  style={{
                    width: 38,
                    height: 38,
                    borderColor:
                      portalDevice === "mobile" ? "var(--champagne-bright)" : undefined
                  }}
                  aria-label="Mobile phone preview"
                  onClick={() => setPortalDevice("mobile")}
                >
                  <Smartphone size={16} />
                </button>
                <a
                  href={portalWork.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="orbital-open-btn"
                  style={{ textDecoration: "none" }}
                >
                  <span>Full tab</span>
                  <ExternalLink size={13} />
                </a>
                <button
                  type="button"
                  className="orbital-icon-btn"
                  style={{ width: 38, height: 38 }}
                  aria-label="Close preview"
                  onClick={() => setPortalWork(null)}
                >
                  <X size={16} />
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
