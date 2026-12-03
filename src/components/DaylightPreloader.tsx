"use client";

import { useEffect, useState } from "react";

interface DaylightPreloaderProps {
  preloadUrls: string[];
  onReveal: () => void;
}

export function DaylightPreloader({
  preloadUrls,
  onReveal
}: DaylightPreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<"loading" | "opening" | "done">("loading");

  useEffect(() => {
    // Skip curtain instantly for VIP prospect redirects (?for=) or repeat visits in the same session
    try {
      const hasFor = new URLSearchParams(window.location.search).has("for");
      if (hasFor || sessionStorage.getItem("vs_seen_intro") === "1") {
        setProgress(100);
        setStage("done");
        onReveal();
        return;
      }
      sessionStorage.setItem("vs_seen_intro", "1");
    } catch {
      // ignore storage errors
    }

    const start = performance.now();
    const minDuration = 1550; // Crisp 1.55s first-visit daylight aperture while preloading images & fonts
    let assetsReady = false;
    let raf = 0;

    const preloadImages = Promise.all(
      preloadUrls.map(
        (src) =>
          new Promise<void>((resolve) => {
            const img = new Image();
            img.onload = () => resolve();
            img.onerror = () => resolve();
            img.src = src;
          })
      )
    );

    const fontsReady =
      typeof document !== "undefined" && "fonts" in document
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    const safetyCap = new Promise<void>((resolve) => setTimeout(resolve, 2000));

    Promise.race([Promise.all([preloadImages, fontsReady]), safetyCap]).then(() => {
      assetsReady = true;
    });

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / minDuration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      const val = assetsReady
        ? Math.round(eased * 100)
        : Math.min(94, Math.round(eased * 94));
      setProgress(val);

      if (ratio >= 1 && assetsReady) {
        setProgress(100);
        setStage("opening");
        onReveal();
        setTimeout(() => setStage("done"), 760);
        return;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [preloadUrls, onReveal]);

  if (stage === "done") return null;

  return (
    <div
      className={`day-preloader ${stage === "opening" ? "is-opening" : ""}`}
      role="status"
      aria-label="Loading VISION Studios"
    >
      <div className="day-curtain day-curtain-top" />
      <div className="day-curtain day-curtain-bottom" />

      <div className="day-preloader-core">
        <div className="day-preloader-row">
          <span className="day-preloader-brand">VISION Studios</span>
          <span className="day-preloader-num num">
            {String(progress).padStart(3, "0")}
          </span>
        </div>
        <div className="day-preloader-track">
          <div
            className="day-preloader-fill"
            style={{ transform: `scaleX(${progress / 100})` }}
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
