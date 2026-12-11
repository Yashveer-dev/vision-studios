"use client";

import React, { useEffect, useState } from "react";

/**
 * Luxury Launch & UI Motion Primitives reverse-engineered at 60fps from @wevimotion (Dgych9EIzJB):
 *  1. WeviAuraPill          (#12 Aura Pill — dark obsidian hardware pill with rotating luminous rim)
 *  2. WeviSwitchOn          (#1  Switch On — tactile illuminated Focus/Direct-Booking toggle)
 *  3. WeviPlatformRoll      (#2  Platform Roll — 3D vertical slot-drum channel roller)
 *  4. WeviLogoGlint         (#9  Logo Glint — specular diagonal light sweep across typography)
 *  5. WeviFocusSweepTagline (#4 & #13 Tagline Build + Focus Sweep — progressive optical blur-to-sharp sweep)
 *  6. WeviScrollSelect      (#8  Scroll Select — curved opacity drum module wheel)
 *  7. WeviScreenStackDeck   (#3, #11 & #15 Screen Bloom + Screen Stack + Deck Flip — 3D perspective card deck)
 *  8. WeviSignatureStrip    (Interactive gallery-grade showcase strip for VISION Studios)
 */

/* ============================================================================
 * 1. AURA PILL (#12 — "Now live" luminous hardware pill)
 * ========================================================================== */
export function WeviAuraPill({
  label = "48h Build Engine · Now Live",
  dotColor = "#2fd08a"
}: {
  label?: string;
  dotColor?: string;
}) {
  return (
    <span className="wevi-aura-pill">
      <span className="wevi-aura-pill__glow" aria-hidden="true" />
      <span className="wevi-aura-pill__core">
        <span
          className="wevi-aura-pill__dot"
          style={{ background: dotColor, boxShadow: `0 0 10px ${dotColor}` }}
          aria-hidden="true"
        />
        <span>{label}</span>
      </span>
    </span>
  );
}

/* ============================================================================
 * 2. SWITCH ON (#1 — "Focus Mode" illuminated tactile hardware toggle)
 * ========================================================================== */
export function WeviSwitchOn({
  labelOn = "Direct-Booking Mode: ON",
  labelOff = "Legacy Aggregator Mode",
  defaultChecked = true,
  onToggle
}: {
  labelOn?: string;
  labelOff?: string;
  defaultChecked?: boolean;
  onToggle?: (next: boolean) => void;
}) {
  const [on, setOn] = useState(defaultChecked);

  const toggle = () => {
    const next = !on;
    setOn(next);
    onToggle?.(next);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={toggle}
      className={`wevi-switch-card ${on ? "is-on" : ""}`}
    >
      <span className="wevi-switch-card__badge" aria-hidden="true">
        {on ? "0% OTA" : "22% FEE"}
      </span>
      <span className="wevi-switch-card__label">{on ? labelOn : labelOff}</span>
      <span className="wevi-switch-track" aria-hidden="true">
        <span className="wevi-switch-thumb" />
      </span>
    </button>
  );
}

/* ============================================================================
 * 3. PLATFORM ROLL (#2 — Vertical 3D slot-drum channel ticker)
 * ========================================================================== */
const DEFAULT_PLATFORMS = [
  { name: "Google Maps", tag: "Maps", color: "#1f7a53" },
  { name: "WhatsApp Direct", tag: "WA", color: "#15803d" },
  { name: "Instagram Bio", tag: "IG", color: "#9a7b4f" },
  { name: "AI Search (GEO)", tag: "AI", color: "#141413" }
];

export function WeviPlatformRoll({
  prefix = "Captures high-intent buyers from",
  platforms = DEFAULT_PLATFORMS
}: {
  prefix?: string;
  platforms?: ReadonlyArray<{ name: string; tag: string; color: string }>;
}) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setIdx((i) => (i + 1) % platforms.length);
    }, 2100);
    return () => window.clearInterval(id);
  }, [platforms.length]);

  return (
    <div className="wevi-platform-roll">
      <span className="wevi-platform-roll__prefix">{prefix}</span>
      <span className="wevi-platform-roll__window" aria-live="off">
        <span
          className="wevi-platform-roll__track"
          style={{ transform: `translate3d(0, -${idx * 32}px, 0)` }}
        >
          {platforms.map((p) => (
            <span key={p.name} className="wevi-platform-roll__row">
              <span
                className="wevi-platform-roll__chip"
                style={{ background: p.color }}
              >
                {p.tag}
              </span>
              <strong>{p.name}</strong>
            </span>
          ))}
        </span>
      </span>
    </div>
  );
}

/* ============================================================================
 * 4. LOGO GLINT (#9 — Specular diagonal metallic light sweep across wordmark)
 * ========================================================================== */
export function WeviLogoGlint({ text }: { text: string }) {
  return (
    <span className="wevi-logo-glint" data-text={text}>
      {text}
    </span>
  );
}

/* ============================================================================
 * 5. FOCUS SWEEP TAGLINE (#4 & #13 — Progressive optical blur-to-crisp sweep)
 * ========================================================================== */
export function WeviFocusSweepTagline({
  words = ["Your", "flagship", "is", "staged", "in", "48h —", "now", "close", "on", "taste."]
}: {
  words?: readonly string[];
}) {
  const [focusIdx, setFocusIdx] = useState(words.length - 1);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setFocusIdx((prev) => (prev + 1) % words.length);
    }, 620);
    return () => window.clearInterval(id);
  }, [words.length]);

  return (
    <p className="wevi-focus-sweep" aria-label={words.join(" ")}>
      {words.map((w, i) => {
        const dist = Math.abs(i - focusIdx);
        const isSharp = dist <= 2;
        return (
          <span
            key={`${w}-${i}`}
            className={`wevi-focus-sweep__word ${isSharp ? "is-sharp" : ""}`}
            style={{
              opacity: isSharp ? 1 : 0.42,
              filter: isSharp ? "blur(0px)" : "blur(1.35px)"
            }}
          >
            {w}{" "}
          </span>
        );
      })}
    </p>
  );
}

/* ============================================================================
 * 6. SCROLL SELECT (#8 — Curved vertical opacity drum module wheel)
 * ========================================================================== */
const DEFAULT_WHEEL_ITEMS = [
  "0.6s Next.js Mobile Speed",
  "1-Tap WhatsApp RFQ / Booking",
  "Google Maps & AI Schema",
  "60fps Walkthrough Launch Film",
  "100% Direct Code Ownership"
];

export function WeviScrollSelect({
  title = "All-in-one Flagship",
  items = DEFAULT_WHEEL_ITEMS
}: {
  title?: string;
  items?: readonly string[];
}) {
  const [active, setActive] = useState(1);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setActive((a) => (a + 1) % items.length);
    }, 1900);
    return () => window.clearInterval(id);
  }, [items.length]);

  return (
    <div className="wevi-wheel-card">
      <div className="wevi-wheel-card__left">
        <span className="mono-index" style={{ fontSize: "0.68rem" }}>
          INCLUDED ARCHITECTURE
        </span>
        <div className="wevi-wheel-card__title">{title}</div>
      </div>

      <div className="wevi-wheel-list" role="listbox" aria-label={title}>
        {items.map((item, i) => {
          const d = Math.abs(i - active);
          const isCurrent = i === active;
          return (
            <button
              key={item}
              type="button"
              role="option"
              aria-selected={isCurrent}
              onClick={() => setActive(i)}
              className={`wevi-wheel-item ${isCurrent ? "is-active" : ""}`}
              style={{
                opacity: isCurrent ? 1 : d === 1 ? 0.54 : 0.26,
                transform: `scale(${isCurrent ? 1 : d === 1 ? 0.965 : 0.93})`
              }}
            >
              <span className="wevi-wheel-dot" aria-hidden="true" />
              <span>{item}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
 * 7. SCREEN STACK + DECK FLIP (#3, #11 & #15 — 3D perspective card deck flip)
 * ========================================================================== */
const DEFAULT_DECK = [
  {
    step: "DAY 01 · AUDIT & ARCHITECTURE",
    headline: "Real Photos + Zero-Template Layout",
    detail: "Scraped & WebP-compressed (<120KB) with bespoke typography and zero generic stock."
  },
  {
    step: "DAY 02 · STAGING PREVIEW",
    headline: "Test Live on Your iPhone First",
    detail: "Interactive staging URL with 1-tap WhatsApp payload approved before final balance."
  },
  {
    step: "HOUR 48 · LIVE DNS + SSL CUTOVER",
    headline: "Connected to Google Maps & Domain",
    detail: "Global CDN, LocalBusiness JSON-LD schema, and optional 40s 60fps Launch Film."
  }
];

export function WeviDeckFlip({
  cards = DEFAULT_DECK
}: {
  cards?: ReadonlyArray<{ step: string; headline: string; detail: string }>;
}) {
  const [frontIdx, setFrontIdx] = useState(0);

  const cycleDeck = () => {
    setFrontIdx((i) => (i + 1) % cards.length);
  };

  return (
    <div
      className="wevi-deck"
      onClick={cycleDeck}
      role="button"
      tabIndex={0}
      aria-label="Flip through 48-hour delivery deck"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          cycleDeck();
        }
      }}
    >
      {cards.map((card, i) => {
        const rel = (i - frontIdx + cards.length) % cards.length;
        return (
          <div
            key={card.step}
            className="wevi-deck__card"
            data-depth={rel}
            style={{
              zIndex: cards.length - rel,
              opacity: rel === 0 ? 1 : rel === 1 ? 0.72 : 0.42,
              transform:
                rel === 0
                  ? "translate3d(0, 0px, 0) rotateX(0deg) scale(1)"
                  : rel === 1
                  ? "translate3d(0, -11px, -24px) rotateX(4deg) scale(0.955)"
                  : "translate3d(0, -21px, -48px) rotateX(8deg) scale(0.91)"
            }}
          >
            <div className="wevi-deck__top">
              <span className="mono-index" style={{ fontSize: "0.68rem" }}>
                {card.step}
              </span>
              <span className="wevi-deck__hint">Tap to flip ↻</span>
            </div>
            <div className="wevi-deck__headline">{card.headline}</div>
            <p className="wevi-deck__detail">{card.detail}</p>
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * 8. COMPOSITE SIGNATURE STRIP FOR VISION STUDIOS HOMEPAGE
 * ========================================================================== */
export function WeviSignatureStrip() {
  return (
    <div className="wevi-strip" data-reveal>
      <div className="wevi-strip__header">
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <WeviAuraPill label="Tactile Launch Craft · 60fps" />
          <span className="mono-index" style={{ fontSize: "0.74rem" }}>
            <WeviLogoGlint text="BUILT INTO EVERY 48-HOUR FLAGSHIP" />
          </span>
        </div>
        <WeviFocusSweepTagline />
      </div>

      <div className="wevi-strip__grid">
        <div className="wevi-strip__col">
          <WeviSwitchOn />
          <WeviPlatformRoll />
        </div>

        <WeviScrollSelect />

        <WeviDeckFlip />
      </div>
    </div>
  );
}
