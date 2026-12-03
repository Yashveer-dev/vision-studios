"use client";

import { useEffect, useState } from "react";
import { HERO_PHOTO, WORK_INDEX } from "@/lib/studio-data";

interface CinemaPreloaderProps {
  onReveal: () => void;
}

export function CinemaPreloader({ onReveal }: CinemaPreloaderProps) {
  const [progress, setProgress] = useState<number>(0);
  const [stage, setStage] = useState<"loading" | "opening" | "done">("loading");

  useEffect(() => {
    const start = performance.now();
    const minDuration = 1750; // Crisp 1.75s cinema gate while preloading real assets
    let assetsReady = false;
    let raf = 0;

    const urls = Array.from(
      new Set([HERO_PHOTO.src, ...WORK_INDEX.map((w) => w.image.src)])
    );

    const preloadImages = Promise.all(
      urls.map(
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

    // Never block past 2.2s even on slow mobile 4G
    const safetyCap = new Promise<void>((resolve) => setTimeout(resolve, 2100));

    Promise.race([Promise.all([preloadImages, fontsReady]), safetyCap]).then(() => {
      assetsReady = true;
    });

    const tick = (now: number) => {
      const elapsed = now - start;
      const rawRatio = Math.min(1, elapsed / minDuration);
      // Smooth ease-out curve that holds at 94 until assetsReady flips true
      const eased = 1 - Math.pow(1 - rawRatio, 3);
      const target = assetsReady ? Math.round(eased * 100) : Math.min(94, Math.round(eased * 94));
      setProgress(target);

      if (rawRatio >= 1 && assetsReady) {
        setProgress(100);
        setStage("opening");
        onReveal();
        setTimeout(() => setStage("done"), 920);
        return;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onReveal]);

  if (stage === "done") return null;

  return (
    <div
      className={`preloader-root ${stage === "opening" ? "is-opening" : ""}`}
      aria-label="Loading VISION Studios"
      role="status"
    >
      <div className="preloader-blade preloader-blade-top" />
      <div className="preloader-blade preloader-blade-bottom" />

      <div className="preloader-core">
        <div className="preloader-top-row">
          <span className="preloader-brand">VISION STUDIOS</span>
          <span className="preloader-count num">
            {String(progress).padStart(3, "0")}
          </span>
        </div>

        <div className="preloader-track">
          <div
            className="preloader-fill"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>

        <div className="preloader-sub">
          <span>Staging 60fps shader &amp; live prototypes</span>
          <span className="num">{progress < 100 ? "Preparing" : "Open"}</span>
        </div>
      </div>
    </div>
  );
}
