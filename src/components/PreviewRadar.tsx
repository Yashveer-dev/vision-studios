"use client";

import { useEffect } from "react";

export function PreviewRadar() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const brand = params.get("for")?.trim();
    if (!brand) return;

    const dedupeKey = `vision_radar_${window.location.pathname}_${brand.toLowerCase()}`;
    try {
      if (window.sessionStorage.getItem(dedupeKey)) return;
      window.sessionStorage.setItem(dedupeKey, "1");
    } catch {
      // sessionStorage may be blocked in private contexts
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
