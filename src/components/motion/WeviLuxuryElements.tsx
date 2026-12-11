"use client";

import React, { useEffect, useState } from "react";

/**
 * Clean, whisper-quiet 60fps tactile launch primitives for VISION Studios:
 *  1. WeviPlatformRoll  (3D vertical slot-drum channel roller — zero adjacent-row bleed)
 *  2. WeviScrollSelect  (Curved opacity drum architecture selector)
 *  3. WeviDeckFlip      (Interactive 3-card perspective delivery deck)
 *  4. WeviSignatureStrip (Balanced 3-card architectural section on studio.odinsystems.in)
 */

const DEFAULT_PLATFORMS = [
  { name: "Google Maps", tag: "Maps", color: "#1f7a53", note: "Website button → 1-tap inquiry" },
  { name: "WhatsApp Direct", tag: "WA", color: "#15803d", note: "Pre-filled scope & booking payload" },
  { name: "Instagram Bio", tag: "IG", color: "#9a7b4f", note: "0.6s native in-app browser load" },
  { name: "AI Search (GEO)", tag: "AI", color: "#141413", note: "Structured LocalBusiness JSON-LD" }
] as const;

export function WeviPlatformRoll({
  prefix = "Captures high-intent buyers from",
  platforms = DEFAULT_PLATFORMS
}: {
  prefix?: string;
  platforms?: ReadonlyArray<{ name: string; tag: string; color: string; note: string }>;
}) {
  const [idx, setIdx] = useState(0);
  const ROW_H = 42;

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setIdx((i) => (i + 1) % platforms.length);
    }, 2300);
    return () => window.clearInterval(id);
  }, [platforms.length]);

  const current = platforms[idx] ?? platforms[0];

  return (
    <div className="wevi-card wevi-platform-card">
      <div>
        <span className="mono-index" style={{ fontSize: "0.68rem" }}>
          INBOUND CHANNELS
        </span>
        <div className="wevi-platform-roll__prefix">{prefix}</div>

        <div
          className="wevi-platform-roll__window"
          style={{ height: `${ROW_H}px` }}
          aria-live="off"
        >
          <div
            className="wevi-platform-roll__track"
            style={{ transform: `translate3d(0, -${idx * ROW_H}px, 0)` }}
          >
            {platforms.map((p, i) => (
              <div
                key={p.name}
                className="wevi-platform-roll__row"
                style={{
                  height: `${ROW_H}px`,
                  minHeight: `${ROW_H}px`,
                  maxHeight: `${ROW_H}px`,
                  opacity: i === idx ? 1 : 0
                }}
              >
                <span
                  className="wevi-platform-roll__chip"
                  style={{ background: p.color }}
                >
                  {p.tag}
                </span>
                <strong className="wevi-platform-roll__name">{p.name}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="wevi-platform-roll__note">{current.note}</div>
      </div>

      <div className="wevi-platform-dots" role="tablist" aria-label="Select inbound channel">
        {platforms.map((p, i) => (
          <button
            key={p.tag}
            type="button"
            role="tab"
            aria-selected={i === idx}
            className={`wevi-platform-dot-btn ${i === idx ? "is-active" : ""}`}
            onClick={() => setIdx(i)}
          >
            {p.tag}
          </button>
        ))}
      </div>
    </div>
  );
}

const DEFAULT_WHEEL_ITEMS = [
  "0.6s Next.js Mobile Speed",
  "1-Tap WhatsApp RFQ / Booking",
  "Google Maps & AI Schema",
  "60fps Walkthrough Launch Film",
  "100% Direct Code Ownership"
] as const;

export function WeviScrollSelect({
  title = "All-in-one Flagship",
  items = DEFAULT_WHEEL_ITEMS
}: {
  title?: string;
  items?: readonly string[];
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setActive((a) => (a + 1) % items.length);
    }, 2000);
    return () => window.clearInterval(id);
  }, [items.length]);

  return (
    <div className="wevi-card wevi-wheel-card">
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
                opacity: isCurrent ? 1 : d === 1 ? 0.54 : 0.28,
                transform: `scale(${isCurrent ? 1 : d === 1 ? 0.97 : 0.94})`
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
    step: "LAUNCH · LIVE DNS + SSL CUTOVER",
    headline: "Connected to Google Maps & Domain",
    detail: "Global CDN, LocalBusiness JSON-LD schema, and optional 40s 60fps Launch Film."
  }
] as const;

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
      aria-label="Flip through delivery steps"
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
            className="wevi-card wevi-deck__card"
            data-depth={rel}
            style={{
              zIndex: cards.length - rel,
              opacity: rel === 0 ? 1 : rel === 1 ? 0.75 : 0.45,
              transform:
                rel === 0
                  ? "translate3d(0, 0px, 0) scale(1)"
                  : rel === 1
                  ? "translate3d(0, -10px, -20px) scale(0.965)"
                  : "translate3d(0, -19px, -40px) scale(0.93)"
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

export function WeviSignatureStrip() {
  return (
    <div className="wevi-section" data-reveal>
      <div className="section-title-row" style={{ marginBottom: 20 }}>
        <h2 className="section-h2">
          Engineered to <em>convert.</em>
        </h2>
      </div>

      <div className="wevi-strip__grid">
        <WeviPlatformRoll />
        <WeviScrollSelect />
        <WeviDeckFlip />
      </div>
    </div>
  );
}
