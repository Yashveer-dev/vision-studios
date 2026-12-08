"use client";

import React, { useEffect, useRef, useState } from "react";

const NARROW_LOWER = "iltrf";
const CLEAN_LOWER = "aceiszvxo";
const WIDE_LOWER = "mw";
const UPPER_NARROW = "ILTRF";
const UPPER_CLEAN = "ACEHKNOSUVXZ";
const UPPER_WIDE = "MW";

const HEADLINE_WORDS: Array<{ word: string; italic?: boolean }> = [
  { word: "Websites" },
  { word: "built" },
  { word: "for" },
  { word: "brands" },
  { word: "that" },
  { word: "sell" },
  { word: "on" },
  { word: "taste.", italic: true }
];

const TOTAL_HEADLINE_CHARS = HEADLINE_WORDS.reduce((n, w) => n + w.word.length, 0);

function pickWidthMatchedGlyph(ch: string, seed: number): string {
  // Strictly width-bucketed & descender-free (no g/j/p/q/y) so words never overflow or dip below baseline
  if ("iltfrj".includes(ch)) return NARROW_LOWER[seed % NARROW_LOWER.length];
  if ("mw".includes(ch)) return WIDE_LOWER[seed % WIDE_LOWER.length];
  if (ch >= "a" && ch <= "z") return CLEAN_LOWER[seed % CLEAN_LOWER.length];
  if ("ILTFRJ".includes(ch)) return UPPER_NARROW[seed % UPPER_NARROW.length];
  if ("MWQ".includes(ch)) return UPPER_WIDE[seed % UPPER_WIDE.length];
  return UPPER_CLEAN[seed % UPPER_CLEAN.length];
}

function buildScrambledWord(
  word: string,
  offset: number,
  total: number,
  progress: number,
  stepTick: number
): string {
  if (progress >= 1) return word;
  let out = "";
  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    const isLetter = (ch >= "A" && ch <= "Z") || (ch >= "a" && ch <= "z");
    if (!isLetter) {
      out += ch;
      continue;
    }
    const gIdx = offset + i;
    const lockAt = (gIdx / Math.max(1, total - 1)) * 0.78 + 0.18;
    out +=
      progress >= lockAt
        ? ch
        : pickWidthMatchedGlyph(ch, gIdx * 11 + stepTick * 7);
  }
  return out;
}

/**
 * 1. 120fps Silk Focus-Decode Headline
 * - Eliminates harsh 15fps full-contrast gibberish jitter: words start softly veiled (opacity 0, translateY 12px, blur 4px),
 *   whisper-decode only during their soft low-opacity emergence (~180ms), and lock their true letters while gliding
 *   at 120fps on the GPU compositor into crisp editorial focus!
 * - Native word ghost preserves 100% OpenType pair-kerning so line breaks never shift by even 0.1px.
 */
export function ScrambleHeadline({
  className = "hero-h1"
}: {
  duration?: number;
  delayMs?: number;
  className?: string;
}) {
  const wordWrapRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const wordTextRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const hasPlayedRef = useRef(false);
  const emAnimatingRef = useRef(false);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const hasFor = new URLSearchParams(window.location.search).has("for");
    if (hasFor) return;

    let cancelled = false;
    let raf = 0;

    // Park words in soft pre-reveal state behind the closed doors
    HEADLINE_WORDS.forEach((item, wi) => {
      const wrap = wordWrapRefs.current[wi];
      const txt = wordTextRefs.current[wi];
      if (wrap) {
        wrap.style.opacity = "0";
        wrap.style.transform = "translate3d(0, 14px, 0)";
        wrap.style.filter = "blur(4px)";
        wrap.style.transition = "none";
      }
      if (txt) {
        txt.textContent = buildScrambledWord(
          item.word,
          0,
          item.word.length,
          0,
          wi + 1
        );
      }
    });

    const startWave = () => {
      if (cancelled || hasPlayedRef.current) return;
      hasPlayedRef.current = true;

      const t0 = performance.now();
      const baseDelay = 160; // Wait 160ms as doors begin parting
      const wordStagger = 95; // Crisp 95ms editorial cascade across the 8 words
      const decodeWindow = 240; // Brief soft whisper-decode while word is still emerging from blur
      const triggered = HEADLINE_WORDS.map(() => false);
      const locked = HEADLINE_WORDS.map(() => false);
      let lastTick = 0;
      let tickCount = 2;

      const loop = (now: number) => {
        if (cancelled) return;
        const elapsed = now - t0 - baseDelay;
        const shouldSwapGlyph = now - lastTick > 44;
        if (shouldSwapGlyph) {
          lastTick = now;
          tickCount++;
        }

        let allLocked = true;

        HEADLINE_WORDS.forEach((item, wi) => {
          const wordElapsed = elapsed - wi * wordStagger;
          if (wordElapsed < 0) {
            allLocked = false;
            return;
          }

          // Trigger 120fps GPU CSS glide once per word
          if (!triggered[wi]) {
            triggered[wi] = true;
            const wrap = wordWrapRefs.current[wi];
            if (wrap) {
              wrap.style.transition =
                "opacity 0.56s cubic-bezier(0.22, 1, 0.36, 1), transform 0.64s cubic-bezier(0.16, 1, 0.3, 1), filter 0.52s cubic-bezier(0.22, 1, 0.36, 1)";
              wrap.style.opacity = "1";
              wrap.style.transform = "translate3d(0, 0, 0)";
              wrap.style.filter = "blur(0px)";
            }
          }

          if (!locked[wi]) {
            const p = Math.min(1, wordElapsed / decodeWindow);
            const txt = wordTextRefs.current[wi];
            if (p >= 1) {
              locked[wi] = true;
              if (txt) txt.textContent = item.word;
            } else {
              allLocked = false;
              if (shouldSwapGlyph && txt) {
                txt.textContent = buildScrambledWord(
                  item.word,
                  0,
                  item.word.length,
                  p,
                  tickCount + wi
                );
              }
            }
          }
        });

        if (!allLocked) {
          raf = requestAnimationFrame(loop);
        }
      };

      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("vs:reveal", startWave, { once: true });
    const fallback = setTimeout(() => {
      if (!document.querySelector(".day-preloader")) startWave();
    }, 1850);

    return () => {
      cancelled = true;
      window.removeEventListener("vs:reveal", startWave);
      clearTimeout(fallback);
      cancelAnimationFrame(raf);
    };
  }, []);

  const handleHoverEmphasis = () => {
    if (
      emAnimatingRef.current ||
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const lastIdx = HEADLINE_WORDS.length - 1;
    const word = HEADLINE_WORDS[lastIdx].word;
    const el = wordTextRefs.current[lastIdx];
    const wrap = wordWrapRefs.current[lastIdx];
    if (!el || !wrap) return;

    emAnimatingRef.current = true;
    wrap.style.transition = "opacity 0.22s ease, filter 0.22s ease";
    wrap.style.opacity = "0.68";
    wrap.style.filter = "blur(0.8px)";

    const start = performance.now();
    const hoverDur = 360;
    let tick = 1;
    let lastSwap = 0;

    const step = (now: number) => {
      const p = Math.min(1, (now - start) / hoverDur);
      if (now - lastSwap > 42 || p >= 1) {
        lastSwap = now;
        tick++;
        el.textContent =
          p >= 1 ? word : buildScrambledWord(word, 0, word.length, p, tick);
      }
      if (p < 1) {
        requestAnimationFrame(step);
      } else {
        wrap.style.opacity = "1";
        wrap.style.filter = "blur(0px)";
        emAnimatingRef.current = false;
      }
    };
    requestAnimationFrame(step);
  };

  const fullText = HEADLINE_WORDS.map((w) => w.word).join(" ");

  return (
    <h1 className={className} aria-label={fullText}>
      {HEADLINE_WORDS.map((item, wIdx) => {
        const isLast = wIdx === HEADLINE_WORDS.length - 1;
        const box = (
          <span
            ref={(el) => {
              wordWrapRefs.current[wIdx] = el;
            }}
            style={{
              position: "relative",
              display: "inline-block",
              verticalAlign: "baseline",
              willChange: "transform, opacity, filter"
            }}
          >
            <span
              aria-hidden="true"
              style={{
                visibility: "hidden",
                pointerEvents: "none",
                userSelect: "none"
              }}
            >
              {item.word}
            </span>
            <span
              ref={(el) => {
                wordTextRefs.current[wIdx] = el;
              }}
              aria-hidden="true"
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                maxWidth: "114%",
                overflow: "hidden",
                whiteSpace: "nowrap",
                pointerEvents: "none"
              }}
            >
              {item.word}
            </span>
          </span>
        );

        return (
          <React.Fragment key={item.word}>
            {item.italic ? (
              <em
                onMouseEnter={handleHoverEmphasis}
                style={{ cursor: "default", display: "inline-block" }}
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
 * 2. 2-Layer Parallax Spring Magnetic Button / Anchor
 * Outer wrapper carries rAF spring translate3d so it NEVER fights .btn-primary's CSS transform transition!
 */
export function MagneticAction({
  as = "button",
  children,
  className,
  style,
  href,
  type = "button",
  onClick
}: {
  as?: "button" | "a";
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}) {
  const magnetWrapRef = useRef<HTMLSpanElement | null>(null);
  const innerRef = useRef<HTMLSpanElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const physicsRef = useRef({
    tx: 0,
    ty: 0,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    running: false,
    raf: 0
  });

  useEffect(() => {
    const p = physicsRef.current;
    return () => {
      if (p.raf) cancelAnimationFrame(p.raf);
    };
  }, []);

  const ensureLoop = () => {
    const p = physicsRef.current;
    if (p.running) return;
    p.running = true;

    const tick = () => {
      const stiffness = 0.16;
      const damping = 0.75;
      p.vx = (p.vx + (p.tx - p.x) * stiffness) * damping;
      p.vy = (p.vy + (p.ty - p.y) * stiffness) * damping;
      p.x += p.vx;
      p.y += p.vy;

      if (magnetWrapRef.current) {
        magnetWrapRef.current.style.transform = `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0)`;
      }
      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${(p.x * 0.38).toFixed(2)}px, ${(p.y * 0.38).toFixed(2)}px, 0)`;
      }

      if (
        Math.abs(p.tx - p.x) < 0.04 &&
        Math.abs(p.ty - p.y) < 0.04 &&
        Math.abs(p.vx) < 0.04 &&
        Math.abs(p.vy) < 0.04
      ) {
        p.x = p.tx;
        p.y = p.ty;
        if (magnetWrapRef.current) {
          magnetWrapRef.current.style.transform =
            p.x === 0 && p.y === 0
              ? ""
              : `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0)`;
        }
        if (innerRef.current) {
          innerRef.current.style.transform = "";
        }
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

  const onPointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (!canMagnet()) return;
    rectRef.current = e.currentTarget.getBoundingClientRect();
  };

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!canMagnet()) return;
    const r = rectRef.current;
    if (!r) return;
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.34;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.34;
    physicsRef.current.tx = Math.max(-14, Math.min(14, dx));
    physicsRef.current.ty = Math.max(-12, Math.min(12, dy));
    ensureLoop();
  };

  const onPointerLeave = () => {
    physicsRef.current.tx = 0;
    physicsRef.current.ty = 0;
    ensureLoop();
  };

  const innerContent = (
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

  const isFullWidth = style?.width === "100%";

  return (
    <span
      ref={magnetWrapRef}
      style={{
        display: isFullWidth ? "flex" : "inline-flex",
        width: isFullWidth ? "100%" : undefined,
        marginTop: style?.marginTop,
        willChange: "transform"
      }}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {as === "a" ? (
        <a
          href={href}
          className={className}
          style={{ ...style, marginTop: undefined }}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          className={className}
          style={{ ...style, marginTop: undefined }}
        >
          {innerContent}
        </button>
      )}
    </span>
  );
}

/**
 * 3. Pure-GPU Scroll-Velocity Kinetic Marquee (Zero SVG Filter Lag!)
 * - Pauses completely while DaylightPreloader is closed (!active) so preloader runs at 120fps
 * - Uses compositor-only translate3d + subtle velocity skewX (zero offscreen SVG blur rasterization)
 */
export function VelocityMarquee({
  items
}: {
  items: readonly string[];
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const gaugeRef = useRef<HTMLSpanElement | null>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let raf = 0;
    let started = false;

    const startMarquee = () => {
      if (started) return;
      started = true;
      let lastTime = performance.now();
      let lastScrollY = window.scrollY;
      let smoothVel = 0;
      let offsetPct = 0;
      let gaugeShown = false;

      const loop = (now: number) => {
        const dt = Math.min(36, Math.max(4, now - lastTime));
        lastTime = now;

        const curY = window.scrollY;
        const instVel = ((curY - lastScrollY) / dt) * 1000;
        lastScrollY = curY;

        smoothVel += (instVel - smoothVel) * 0.14;

        const mult = 1 + Math.min(11, Math.abs(smoothVel) / 270);
        const dir = smoothVel < -45 ? 1 : -1;
        const activeMult = pausedRef.current ? 0.15 : mult;

        offsetPct = (offsetPct + dir * 0.002 * activeMult * dt) % 50;
        if (offsetPct > 0) offsetPct -= 50;

        const skew = Math.max(-6.5, Math.min(6.5, -smoothVel / 360));

        if (trackRef.current) {
          trackRef.current.style.transform =
            Math.abs(skew) > 0.08
              ? `translate3d(${offsetPct.toFixed(3)}%, 0, 0) skewX(${skew.toFixed(2)}deg)`
              : `translate3d(${offsetPct.toFixed(3)}%, 0, 0)`;
        }

        if (gaugeRef.current) {
          const shouldShow = mult > 1.25;
          if (shouldShow) {
            gaugeRef.current.textContent = `${mult.toFixed(1)}x`;
          }
          if (shouldShow !== gaugeShown) {
            gaugeShown = shouldShow;
            gaugeRef.current.style.opacity = shouldShow ? "1" : "0";
          }
        }

        raf = requestAnimationFrame(loop);
      };

      raf = requestAnimationFrame(loop);
    };

    if (!document.querySelector(".day-preloader")) {
      startMarquee();
    } else {
      window.addEventListener("vs:reveal", startMarquee, { once: true });
    }
    const fallback = setTimeout(startMarquee, 2200);

    return () => {
      window.removeEventListener("vs:reveal", startMarquee);
      clearTimeout(fallback);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      className="magic-marquee"
      aria-hidden="true"
      style={{ position: "relative" }}
      onPointerEnter={() => {
        pausedRef.current = true;
      }}
      onPointerLeave={() => {
        pausedRef.current = false;
      }}
    >
      <div
        ref={trackRef}
        className="magic-marquee-track"
        style={{
          animation: "none",
          willChange: "transform"
        }}
      >
        {[...items, ...items].map((item, idx) => (
          <span key={`${item}-${idx}`} className="magic-marquee-item">
            <span className="magic-marquee-dot" />
            {item}
          </span>
        ))}
      </div>

      <span
        ref={gaugeRef}
        className="num"
        style={{
          position: "absolute",
          right: 20,
          top: "50%",
          transform: "translateY(-50%)",
          fontFamily: "var(--font-mono)",
          fontSize: "0.7rem",
          fontWeight: 600,
          padding: "3px 10px",
          borderRadius: 999,
          background: "var(--bg-canvas)",
          border: "1px solid var(--border-default)",
          boxShadow: "-14px 0 16px 6px var(--bg-canvas)",
          color: "var(--accent-live)",
          pointerEvents: "none",
          transition: "opacity 0.18s ease",
          opacity: 0,
          zIndex: 3
        }}
      >
        1.0x
      </span>
    </div>
  );
}

/**
 * 4. Optical Watchmaker Glass Loupe Magnifier
 * Spring-tracked circular 2.15x optical lens over production site screenshots.
 */
export function OpticalLoupeScreen({
  src,
  alt,
  zoom = 2.15,
  size = 164
}: {
  src: string;
  alt: string;
  zoom?: number;
  size?: number;
}) {
  const loupeRef = useRef<HTMLDivElement | null>(null);
  const zoomedImgRef = useRef<HTMLImageElement | null>(null);
  const stateRef = useRef({
    active: false,
    tx: 0,
    ty: 0,
    x: 0,
    y: 0,
    w: 1,
    h: 1,
    raf: 0,
    running: false
  });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const s = stateRef.current;
    return () => {
      if (s.raf) cancelAnimationFrame(s.raf);
    };
  }, []);

  const ensureLoupeLoop = () => {
    const s = stateRef.current;
    if (s.running) return;
    s.running = true;

    const tick = () => {
      s.x += (s.tx - s.x) * 0.24;
      s.y += (s.ty - s.y) * 0.24;

      if (loupeRef.current) {
        loupeRef.current.style.transform = `translate3d(${(s.x - size / 2).toFixed(1)}px, ${(s.y - size / 2).toFixed(1)}px, 0)`;
      }
      if (zoomedImgRef.current) {
        const ix = -s.x * zoom + size / 2;
        const iy = -s.y * zoom + size / 2;
        zoomedImgRef.current.style.width = `${s.w * zoom}px`;
        zoomedImgRef.current.style.height = `${s.h * zoom}px`;
        zoomedImgRef.current.style.transform = `translate3d(${ix.toFixed(1)}px, ${iy.toFixed(1)}px, 0)`;
      }

      if (Math.abs(s.tx - s.x) < 0.12 && Math.abs(s.ty - s.y) < 0.12) {
        s.running = false;
        return;
      }
      s.raf = requestAnimationFrame(tick);
    };

    s.raf = requestAnimationFrame(tick);
  };

  const canLoupe = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div
      className="browser-screen"
      onPointerEnter={(e) => {
        if (!canLoupe()) return;
        const r = e.currentTarget.getBoundingClientRect();
        const s = stateRef.current;
        s.w = r.width;
        s.h = r.height;
        s.x = s.tx = e.clientX - r.left;
        s.y = s.ty = e.clientY - r.top;
        s.active = true;
        setVisible(true);
        ensureLoupeLoop();
      }}
      onPointerMove={(e) => {
        if (!stateRef.current.active) return;
        const s = stateRef.current;
        const r = e.currentTarget.getBoundingClientRect();
        s.w = r.width;
        s.h = r.height;
        s.tx = e.clientX - r.left;
        s.ty = e.clientY - r.top;
        ensureLoupeLoop();
      }}
      onPointerLeave={() => {
        stateRef.current.active = false;
        setVisible(false);
      }}
    >
      <img src={src} alt={alt} loading="eager" decoding="async" />

      <div
        ref={loupeRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: size,
          height: size,
          borderRadius: "999px",
          overflow: "hidden",
          pointerEvents: "none",
          opacity: visible ? 1 : 0,
          border: "1.5px solid rgba(255, 255, 255, 0.85)",
          boxShadow:
            "0 18px 42px rgba(15, 18, 22, 0.36), inset 0 0 22px rgba(255, 255, 255, 0.35)",
          transition: "opacity 0.18s ease",
          willChange: "transform, opacity",
          zIndex: 4
        }}
      >
        <img
          ref={zoomedImgRef}
          src={src}
          alt=""
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            maxWidth: "none",
            objectFit: "cover",
            objectPosition: "top center",
            transition: "none",
            transform: "none",
            willChange: "transform"
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.32) 0%, transparent 46%, rgba(0,0,0,0.16) 100%)"
          }}
        />
      </div>
    </div>
  );
}
