"use client";

import { useEffect } from "react";

const TWELVE_HOURS_MS = 12 * 60 * 60 * 1000;

export function PreviewRadar() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const forParam = params.get("for")?.trim();
    const path = window.location.pathname;

    let brand = forParam || "";
    if (!brand && path.startsWith("/preview/")) {
      const slug = path.replace(/^\/preview\//, "").replace(/\/.*$/, "").trim();
      if (slug) {
        brand = slug
          .split("-")
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(" ");
      }
    }
    if (!brand) return;

    const dedupeKey = `vision_radar_${path}_${brand.toLowerCase()}`;
    try {
      const prev = Number(window.localStorage.getItem(dedupeKey) || "0");
      if (prev && Date.now() - prev < TWELVE_HOURS_MS) return;
      window.localStorage.setItem(dedupeKey, String(Date.now()));
    } catch {
      // storage may be blocked in private contexts
    }

    const timer = window.setTimeout(() => {
      const payload = JSON.stringify({
        brand,
        path: window.location.pathname + window.location.search,
        city: params.get("city") || "",
        referrer: document.referrer || "",
        viewport: `${window.innerWidth}x${window.innerHeight}`
      });

      try {
        if (navigator.sendBeacon) {
          const blob = new Blob([payload], { type: "application/json" });
          navigator.sendBeacon("/api/radar", blob);
        } else {
          fetch("/api/radar", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: payload,
            keepalive: true
          }).catch(() => undefined);
        }
      } catch {
        // never impact UX
      }
    }, 1500);

    return () => window.clearTimeout(timer);
  }, []);

  return null;
}
