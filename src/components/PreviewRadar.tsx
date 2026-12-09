"use client";

import { useEffect } from "react";

const TWELVE_HOURS_MS = 12 * 60 * 60 * 1000;
const OWNER_KEY = "vision_radar_owner_device";

export function PreviewRadar() {
  useEffect(() => {
    const host = window.location.hostname;
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host.startsWith("192.168.") ||
      host.startsWith("172.")
    ) {
      return;
    }

    const params = new URLSearchParams(window.location.search);
    try {
      if (params.get("radar_me") === "1") {
        window.localStorage.setItem(OWNER_KEY, "1");
        return;
      }
      if (window.localStorage.getItem(OWNER_KEY) === "1") {
        return;
      }
    } catch {
      // ignore private-mode storage errors
    }

    if (navigator.webdriver) return;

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
    } catch {
      // ignore storage errors
    }

    let fired = false;
    let startX: number | null = null;
    let startY: number | null = null;

    const sendAlert = (gesture: string) => {
      if (fired) return;
      fired = true;
      cleanup();

      try {
        window.localStorage.setItem(dedupeKey, String(Date.now()));
      } catch {
        // ignore storage errors
      }

      const payload = JSON.stringify({
        brand,
        path: window.location.pathname + window.location.search,
        city: params.get("city") || "",
        referrer: document.referrer || "",
        viewport: `${window.innerWidth}x${window.innerHeight}`,
        humanGesture: gesture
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
    };

    const onScroll = () => {
      if (window.scrollY > 12) sendAlert("scroll");
    };
    const onWheel = () => sendAlert("wheel");
    const onTouch = () => sendAlert("touch");
    const onPointerMove = (e: PointerEvent) => {
      if (startX === null || startY === null) {
        startX = e.clientX;
        startY = e.clientY;
        return;
      }
      if (Math.hypot(e.clientX - startX, e.clientY - startY) >= 20) {
        sendAlert("pointer");
      }
    };

    const cleanup = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("pointermove", onPointerMove);
    };

    // Require at least 1 real human gesture so Microsoft Safe Links / Proofpoint VMs never trigger alerts
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return cleanup;
  }, []);

  return null;
}
