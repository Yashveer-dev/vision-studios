"use client";

import { useEffect, useRef, useState } from "react";

interface DaylightPreloaderProps {
  preloadUrls?: string[];
  onReveal?: () => void;
}

export function DaylightPreloader({ onReveal }: DaylightPreloaderProps) {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const numRef = useRef<HTMLSpanElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);
  const openedRef = useRef(false);
  const onRevealRef = useRef(onReveal);
  onRevealRef.current = onReveal;

  useEffect(() => {
    try {
      if (new URLSearchParams(window.location.search).has("for")) {
        openedRef.current = true;
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("vs:reveal"));
        }
        onRevealRef.current?.();
        setDone(true);
        return;
      }
    } catch {
      // ignore URL errors
    }

    let cancelled = false;
    let raf = 0;
    let holdTimer: ReturnType<typeof setTimeout> | null = null;
    let doneTimer: ReturnType<typeof setTimeout> | null = null;

    const triggerDoorOpen = () => {
      if (cancelled || openedRef.current) return;
      openedRef.current = true;
      if (fillRef.current) fillRef.current.style.transform = "scaleX(1)";
      if (numRef.current) numRef.current.textContent = "100";

      holdTimer = setTimeout(() => {
        if (cancelled) return;
        rootRef.current?.classList.add("is-opening");
        window.dispatchEvent(new CustomEvent("vs:reveal"));
        onRevealRef.current?.();
        doneTimer = setTimeout(() => {
          if (!cancelled) setDone(true);
        }, 820);
      }, 100);
    };

    // Wait 1 paint frame after hydration before stamping t0 so bar & counter start together at 000 / 0%
    raf = requestAnimationFrame(() => {
      if (cancelled) return;
      const t0 = performance.now();
      const durationMs = 1380;
      let lastInt = -1;

      const tick = (now: number) => {
        if (cancelled || openedRef.current) return;
        const raw = Math.min(1, Math.max(0, (now - t0) / durationMs));
        // Smooth cubic ease-in-out so bar & counter accelerate together and glide gently into 100
        const p =
          raw < 0.5
            ? 4 * raw * raw * raw
            : 1 - Math.pow(-2 * raw + 2, 3) / 2;

        const pctInt = Math.round(p * 100);

        // Single source of truth `p` drives BOTH bar scaleX and 3-digit counter on the exact same frame
        if (fillRef.current) {
          fillRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
        }
        if (numRef.current && pctInt !== lastInt) {
          lastInt = pctInt;
          numRef.current.textContent = String(pctInt).padStart(3, "0");
        }

        if (raw < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          triggerDoorOpen();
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
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="day-preloader"
      role="status"
      aria-label="Loading VISION Studios"
    >
      <div className="day-curtain day-curtain-top" />
      <div className="day-curtain day-curtain-bottom" />

      <div className="day-preloader-core">
        <div className="day-preloader-row">
          <span className="day-preloader-brand">VISION Studios</span>
          <span ref={numRef} className="day-preloader-num num">
            000
          </span>
        </div>
        <div className="day-preloader-track">
          <div
            ref={fillRef}
            className="day-preloader-fill"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
        <div className="day-preloader-meta">
          <span>Preparing studio builds</span>
          <span>48h Digital Flagships</span>
        </div>
      </div>
    </div>
  );
}
