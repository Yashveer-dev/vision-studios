"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Eye, Search, ShieldAlert, Type, X } from "lucide-react";

const NARROW_LOWER = "iltrf";
const CLEAN_LOWER = "aceiszvxo";
const WIDE_LOWER = "mw";
const UPPER_NARROW = "ILTRF";
const UPPER_CLEAN = "ACEHKNOSUVXZ";
const UPPER_WIDE = "MW";

function pickGlyph(ch: string, seed: number): string {
  if ("iltfrj".includes(ch)) return NARROW_LOWER[seed % NARROW_LOWER.length];
  if ("mw".includes(ch)) return WIDE_LOWER[seed % WIDE_LOWER.length];
  if (ch >= "a" && ch <= "z") return CLEAN_LOWER[seed % CLEAN_LOWER.length];
  if ("ILTFRJ".includes(ch)) return UPPER_NARROW[seed % UPPER_NARROW.length];
  if ("MWQ".includes(ch)) return UPPER_WIDE[seed % UPPER_WIDE.length];
  return UPPER_CLEAN[seed % UPPER_CLEAN.length];
}

function scrambleSlice(word: string, p: number, tick: number): string {
  if (p >= 1) return word;
  let out = "";
  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    const isLetter = (ch >= "A" && ch <= "Z") || (ch >= "a" && ch <= "z");
    if (!isLetter) {
      out += ch;
      continue;
    }
    const lockAt = (i / Math.max(1, word.length - 1)) * 0.72 + 0.2;
    out += p >= lockAt ? ch : pickGlyph(ch, i * 13 + tick * 7);
  }
  return out;
}

/**
 * 1:1 Synchronized Institutional Split-Door Preloader
 */
export function FlagshipPreloader({
  brand,
  subtitle,
  tagline,
  bg = "#F7F6F1",
  ink = "#131715",
  accent = "#1E5C45",
  border = "rgba(19,23,21,0.12)",
  eventName = "flagship:reveal"
}: {
  brand: string;
  subtitle: string;
  tagline: string;
  bg?: string;
  ink?: string;
  accent?: string;
  border?: string;
  eventName?: string;
}) {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const topDoorRef = useRef<HTMLDivElement | null>(null);
  const botDoorRef = useRef<HTMLDivElement | null>(null);
  const coreRef = useRef<HTMLDivElement | null>(null);
  const numRef = useRef<HTMLSpanElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);
  const openedRef = useRef(false);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      window.dispatchEvent(new CustomEvent(eventName));
      setDone(true);
      return;
    }

    let cancelled = false;
    let raf = 0;
    let holdTimer: ReturnType<typeof setTimeout> | null = null;
    let doneTimer: ReturnType<typeof setTimeout> | null = null;

    const triggerOpen = () => {
      if (cancelled || openedRef.current) return;
      openedRef.current = true;
      if (fillRef.current) fillRef.current.style.transform = "scaleX(1)";
      if (numRef.current) numRef.current.textContent = "100";

      holdTimer = setTimeout(() => {
        if (cancelled) return;
        if (coreRef.current) {
          coreRef.current.style.opacity = "0";
          coreRef.current.style.transform = "translate3d(0,-8px,0) scale(0.98)";
        }
        if (topDoorRef.current) {
          topDoorRef.current.style.transform = "translate3d(0,-104%,0)";
        }
        if (botDoorRef.current) {
          botDoorRef.current.style.transform = "translate3d(0,104%,0)";
        }
        if (rootRef.current) {
          rootRef.current.style.pointerEvents = "none";
        }
        window.dispatchEvent(new CustomEvent(eventName));
        doneTimer = setTimeout(() => {
          if (!cancelled) setDone(true);
        }, 820);
      }, 95);
    };

    raf = requestAnimationFrame(() => {
      if (cancelled) return;
      const t0 = performance.now();
      const dur = 1280;
      let lastInt = -1;

      const tick = (now: number) => {
        if (cancelled || openedRef.current) return;
        const raw = Math.min(1, Math.max(0, (now - t0) / dur));
        const p =
          raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
        const pct = Math.round(p * 100);

        if (fillRef.current) {
          fillRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
        }
        if (numRef.current && pct !== lastInt) {
          lastInt = pct;
          numRef.current.textContent = String(pct).padStart(3, "0");
        }

        if (raw < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          triggerOpen();
        }
      };

      raf = requestAnimationFrame(tick);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      if (holdTimer) clearTimeout(holdTimer);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, [eventName]);

  if (done) return null;

  const doorCommon: React.CSSProperties = {
    position: "absolute",
    left: 0,
    right: 0,
    height: "50.5%",
    background: bg,
    willChange: "transform",
    transition: "transform 0.78s cubic-bezier(0.76, 0, 0.24, 1)"
  };

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label={`Loading ${brand}`}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        color: ink
      }}
    >
      <div
        ref={topDoorRef}
        style={{ ...doorCommon, top: 0, borderBottom: `1px solid ${border}` }}
      />
      <div
        ref={botDoorRef}
        style={{ ...doorCommon, bottom: 0, borderTop: `1px solid ${border}` }}
      />

      <div
        ref={coreRef}
        style={{
          position: "relative",
          zIndex: 2,
          width: "min(400px, 84vw)",
          display: "flex",
          flexDirection: "column",
          gap: 14,
          transition: "opacity 0.34s ease, transform 0.44s ease"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            gap: 16
          }}
        >
          <span style={{ fontSize: "0.95rem", fontWeight: 700, letterSpacing: "-0.015em" }}>
            {brand}
          </span>
          <span
            ref={numRef}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "1.75rem",
              fontWeight: 500,
              fontVariantNumeric: "tabular-nums",
              color: accent
            }}
          >
            000
          </span>
        </div>

        <div
          style={{
            position: "relative",
            width: "100%",
            height: 2,
            background: border,
            overflow: "hidden",
            borderRadius: 99
          }}
        >
          <div
            ref={fillRef}
            style={{
              position: "absolute",
              inset: 0,
              background: accent,
              transformOrigin: "left center",
              transform: "scaleX(0)",
              willChange: "transform"
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "var(--font-mono)",
            fontSize: "0.72rem",
            opacity: 0.72
          }}
        >
          <span>{subtitle}</span>
          <span>{tagline}</span>
        </div>
      </div>
    </div>
  );
}

/**
 * 120fps Silk Focus-Decode Institutional Display Headline
 */
export function SilkFocusHeading({
  words,
  style,
  className,
  eventName = "flagship:reveal"
}: {
  words: Array<{ word: string; italic?: boolean; color?: string }>;
  style?: React.CSSProperties;
  className?: string;
  eventName?: string;
}) {
  const wrapRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const textRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const playedRef = useRef(false);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let cancelled = false;
    let raf = 0;

    words.forEach((item, wi) => {
      const w = wrapRefs.current[wi];
      const t = textRefs.current[wi];
      if (w) {
        w.style.opacity = "0";
        w.style.transform = "translate3d(0, 14px, 0)";
        w.style.filter = "blur(4px)";
        w.style.transition = "none";
      }
      if (t) {
        t.textContent = scrambleSlice(item.word, 0, wi + 1);
      }
    });

    const startWave = () => {
      if (cancelled || playedRef.current) return;
      playedRef.current = true;

      const t0 = performance.now();
      const baseDelay = 140;
      const stagger = 82;
      const decodeWin = 220;
      const triggered = words.map(() => false);
      const locked = words.map(() => false);
      let lastSwap = 0;
      let tick = 2;

      const loop = (now: number) => {
        if (cancelled) return;
        const elapsed = now - t0 - baseDelay;
        const doSwap = now - lastSwap > 44;
        if (doSwap) {
          lastSwap = now;
          tick++;
        }

        let allLocked = true;
        words.forEach((item, wi) => {
          const we = elapsed - wi * stagger;
          if (we < 0) {
            allLocked = false;
            return;
          }
          if (!triggered[wi]) {
            triggered[wi] = true;
            const w = wrapRefs.current[wi];
            if (w) {
              w.style.transition =
                "opacity 0.54s cubic-bezier(0.22, 1, 0.36, 1), transform 0.62s cubic-bezier(0.16, 1, 0.3, 1), filter 0.5s cubic-bezier(0.22, 1, 0.36, 1)";
              w.style.opacity = "1";
              w.style.transform = "translate3d(0, 0, 0)";
              w.style.filter = "blur(0px)";
            }
          }
          if (!locked[wi]) {
            const p = Math.min(1, we / decodeWin);
            const t = textRefs.current[wi];
            if (p >= 1) {
              locked[wi] = true;
              if (t) t.textContent = item.word;
            } else {
              allLocked = false;
              if (doSwap && t) {
                t.textContent = scrambleSlice(item.word, p, tick + wi);
              }
            }
          }
        });

        if (!allLocked) raf = requestAnimationFrame(loop);
      };

      raf = requestAnimationFrame(loop);
    };

    window.addEventListener(eventName, startWave, { once: true });
    const fallback = setTimeout(startWave, 1750);
    return () => {
      cancelled = true;
      window.removeEventListener(eventName, startWave);
      clearTimeout(fallback);
      cancelAnimationFrame(raf);
    };
  }, [eventName, words]);

  const fullText = words.map((w) => w.word).join(" ");

  return (
    <h1 className={className} style={style} aria-label={fullText}>
      {words.map((item, idx) => {
        const isLast = idx === words.length - 1;
        const box = (
          <span
            ref={(el) => {
              wrapRefs.current[idx] = el;
            }}
            style={{
              position: "relative",
              display: "inline-block",
              verticalAlign: "baseline",
              color: item.color,
              willChange: "transform, opacity, filter"
            }}
          >
            <span
              aria-hidden="true"
              style={{ visibility: "hidden", pointerEvents: "none", userSelect: "none" }}
            >
              {item.word}
            </span>
            <span
              ref={(el) => {
                textRefs.current[idx] = el;
              }}
              aria-hidden="true"
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                whiteSpace: "nowrap",
                pointerEvents: "none"
              }}
            >
              {item.word}
            </span>
          </span>
        );

        return (
          <React.Fragment key={`${item.word}-${idx}`}>
            {item.italic ? (
              <em
                style={{
                  fontFamily: "var(--font-serif)",
                  fontStyle: "italic",
                  fontWeight: 400,
                  display: "inline-block"
                }}
              >
                {box}
              </em>
            ) : (
              box
            )}
            {!isLast ? " " : null}
          </React.Fragment>
        );
      })}
    </h1>
  );
}

/**
 * 2-Layer Spring Magnetic Action Button / Link
 */
export function MagneticCta({
  as = "button",
  href,
  target,
  rel,
  onClick,
  style,
  className,
  ariaLabel,
  children
}: {
  as?: "button" | "a";
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
  className?: string;
  ariaLabel?: string;
  children: React.ReactNode;
}) {
  const wrapRef = useRef<HTMLSpanElement | null>(null);
  const innerRef = useRef<HTMLSpanElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const phys = useRef({ tx: 0, ty: 0, x: 0, y: 0, vx: 0, vy: 0, running: false, raf: 0 });

  useEffect(() => {
    const p = phys.current;
    return () => {
      if (p.raf) cancelAnimationFrame(p.raf);
    };
  }, []);

  const ensureLoop = () => {
    const p = phys.current;
    if (p.running) return;
    p.running = true;

    const tick = () => {
      p.vx = (p.vx + (p.tx - p.x) * 0.16) * 0.75;
      p.vy = (p.vy + (p.ty - p.y) * 0.16) * 0.75;
      p.x += p.vx;
      p.y += p.vy;

      if (wrapRef.current) {
        wrapRef.current.style.transform = `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0)`;
      }
      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${(p.x * 0.36).toFixed(2)}px, ${(p.y * 0.36).toFixed(2)}px, 0)`;
      }

      if (
        Math.abs(p.tx - p.x) < 0.04 &&
        Math.abs(p.ty - p.y) < 0.04 &&
        Math.abs(p.vx) < 0.04 &&
        Math.abs(p.vy) < 0.04
      ) {
        p.x = p.tx;
        p.y = p.ty;
        if (wrapRef.current) {
          wrapRef.current.style.transform =
            p.x === 0 && p.y === 0 ? "" : `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0)`;
        }
        if (innerRef.current) innerRef.current.style.transform = "";
        p.running = false;
        return;
      }
      p.raf = requestAnimationFrame(tick);
    };
    p.raf = requestAnimationFrame(tick);
  };

  const canMagnet = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const inner = (
    <span
      ref={innerRef}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        willChange: "transform"
      }}
    >
      {children}
    </span>
  );

  return (
    <span
      ref={wrapRef}
      style={{ display: "inline-flex", willChange: "transform" }}
      onPointerEnter={(e) => {
        if (!canMagnet()) return;
        rectRef.current = e.currentTarget.getBoundingClientRect();
      }}
      onPointerMove={(e) => {
        if (!canMagnet() || !rectRef.current) return;
        const r = rectRef.current;
        phys.current.tx = Math.max(-13, Math.min(13, (e.clientX - (r.left + r.width / 2)) * 0.32));
        phys.current.ty = Math.max(-11, Math.min(11, (e.clientY - (r.top + r.height / 2)) * 0.32));
        ensureLoop();
      }}
      onPointerLeave={() => {
        phys.current.tx = 0;
        phys.current.ty = 0;
        ensureLoop();
      }}
    >
      {as === "a" ? (
        <a href={href} target={target} rel={rel} className={className} style={style} aria-label={ariaLabel}>
          {inner}
        </a>
      ) : (
        <button type="button" onClick={onClick} className={className} style={style} aria-label={ariaLabel}>
          {inner}
        </button>
      )}
    </span>
  );
}

/**
 * WCAG 2.1/2.2 Level AA Accessibility & Safe-Exit Top Utility Bar
 */
export function WcagUtilityBar({
  orgLabel,
  bg = "#131715",
  text = "#F5F4EE",
  accent = "#7EE0B5",
  showSafeExit = false,
  onOpenSearch
}: {
  orgLabel: string;
  bg?: string;
  text?: string;
  accent?: string;
  showSafeExit?: boolean;
  onOpenSearch?: () => void;
}) {
  const [largeText, setLargeText] = useState(false);
  const [highContrast, setHighContrast] = useState(false);

  useEffect(() => {
    document.documentElement.style.fontSize = largeText ? "112.5%" : "";
    document.documentElement.style.filter = highContrast ? "contrast(1.14)" : "";
    return () => {
      document.documentElement.style.fontSize = "";
      document.documentElement.style.filter = "";
    };
  }, [largeText, highContrast]);

  return (
    <div
      role="region"
      aria-label="Accessibility and quick utility bar"
      style={{
        background: bg,
        color: text,
        fontSize: "0.78rem",
        borderBottom: "1px solid rgba(255,255,255,0.1)"
      }}
    >
      <a
        href="#main-content"
        style={{
          position: "absolute",
          left: -9999,
          top: 8,
          zIndex: 10000,
          background: accent,
          color: "#111",
          padding: "8px 16px",
          borderRadius: 99,
          fontWeight: 700
        }}
        onFocus={(e) => {
          e.currentTarget.style.left = "16px";
        }}
        onBlur={(e) => {
          e.currentTarget.style.left = "-9999px";
        }}
      >
        Skip to main content
      </a>

      <div
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "8px clamp(16px, 4vw, 36px)",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10
        }}
      >
        <span style={{ opacity: 0.86 }}>{orgLabel}</span>

        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
          {onOpenSearch && (
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Open instant site search"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "4px 11px",
                borderRadius: 99,
                border: "1px solid rgba(255,255,255,0.22)",
                background: "rgba(255,255,255,0.06)",
                color: text,
                cursor: "pointer"
              }}
            >
              <Search size={13} />
              <span>Search (⌘K)</span>
            </button>
          )}

          <button
            type="button"
            aria-pressed={largeText}
            onClick={() => setLargeText((v) => !v)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              padding: "4px 10px",
              borderRadius: 99,
              border: `1px solid ${largeText ? accent : "rgba(255,255,255,0.22)"}`,
              background: largeText ? "rgba(255,255,255,0.16)" : "transparent",
              color: text,
              cursor: "pointer"
            }}
          >
            <Type size={13} />
            <span>{largeText ? "Text 112%" : "Larger Text"}</span>
          </button>

          <button
            type="button"
            aria-pressed={highContrast}
            onClick={() => setHighContrast((v) => !v)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              padding: "4px 10px",
              borderRadius: 99,
              border: `1px solid ${highContrast ? accent : "rgba(255,255,255,0.22)"}`,
              background: highContrast ? "rgba(255,255,255,0.16)" : "transparent",
              color: text,
              cursor: "pointer"
            }}
          >
            <Eye size={13} />
            <span>WCAG Contrast</span>
          </button>

          {showSafeExit && (
            <a
              href="https://weather.com"
              rel="noopener noreferrer"
              title="Immediately leave this page for safety and privacy"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                padding: "4px 12px",
                borderRadius: 99,
                background: "#D94E34",
                color: "#FFFFFF",
                fontWeight: 700,
                textDecoration: "none"
              }}
            >
              <ShieldAlert size={13} />
              <span>Quick Exit</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export interface SearchableEntry {
  title: string;
  category: string;
  summary: string;
  href: string;
}

/**
 * Instant Zero-Latency Site Search Modal (⌘K / Keyboard Accessible)
 */
export function InstantSearchModal({
  open,
  onClose,
  orgName,
  entries,
  accent = "#1E5C45"
}: {
  open: boolean;
  onClose: () => void;
  orgName: string;
  entries: SearchableEntry[];
  accent?: string;
}) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery("");
      setCat("All");
    }
  }, [open]);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(entries.map((e) => e.category)))],
    [entries]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((item) => {
      if (cat !== "All" && item.category !== cat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [cat, entries, query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Search ${orgName}`}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9950,
        background: "rgba(15, 19, 18, 0.62)",
        backdropFilter: "blur(8px)",
        display: "grid",
        placeItems: "start center",
        padding: "clamp(40px, 8vh, 96px) 16px 24px"
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(680px, 100%)",
          background: "#FFFFFF",
          color: "#141817",
          borderRadius: 22,
          border: "1px solid rgba(20,24,23,0.12)",
          boxShadow: "0 28px 70px rgba(0,0,0,0.28)",
          overflow: "hidden"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "16px 20px",
            borderBottom: "1px solid rgba(20,24,23,0.09)"
          }}
        >
          <Search size={19} style={{ color: accent, flexShrink: 0 }} />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${orgName} programs, resources, contacts & FAQs...`}
            aria-label={`Search ${orgName}`}
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              fontSize: "1rem",
              background: "transparent",
              color: "#141817"
            }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            style={{
              width: 34,
              height: 34,
              borderRadius: 99,
              border: "1px solid rgba(20,24,23,0.14)",
              background: "#F6F6F3",
              display: "grid",
              placeItems: "center",
              cursor: "pointer"
            }}
          >
            <X size={16} />
          </button>
        </div>

        <div
          style={{
            display: "flex",
            gap: 6,
            flexWrap: "wrap",
            padding: "10px 20px",
            background: "#F9F9F6",
            borderBottom: "1px solid rgba(20,24,23,0.07)"
          }}
        >
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              style={{
                padding: "4px 12px",
                borderRadius: 99,
                fontSize: "0.78rem",
                fontWeight: 600,
                border: `1px solid ${cat === c ? accent : "rgba(20,24,23,0.14)"}`,
                background: cat === c ? accent : "#FFFFFF",
                color: cat === c ? "#FFFFFF" : "#37413E",
                cursor: "pointer"
              }}
            >
              {c}
            </button>
          ))}
        </div>

        <div
          style={{
            maxHeight: "52vh",
            overflowY: "auto",
            padding: "10px 12px"
          }}
        >
          {filtered.length === 0 ? (
            <div style={{ padding: "28px 16px", textAlign: "center", color: "#5C6663" }}>
              No matching resources found for &ldquo;{query}&rdquo;. Try searching by program name, audience, or topic.
            </div>
          ) : (
            filtered.map((item) => (
              <a
                key={`${item.category}-${item.title}`}
                href={item.href}
                onClick={onClose}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  gap: 14,
                  padding: "12px 14px",
                  borderRadius: 14,
                  textDecoration: "none",
                  color: "inherit"
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      color: accent,
                      marginBottom: 2
                    }}
                  >
                    {item.category}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: "0.95rem" }}>{item.title}</div>
                  <div style={{ fontSize: "0.84rem", color: "#55605D", marginTop: 2 }}>
                    {item.summary}
                  </div>
                </div>
                <ArrowUpRight size={16} style={{ color: accent, flexShrink: 0, marginTop: 4 }} />
              </a>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
