import { NextRequest, NextResponse } from "next/server";

const BOT_RE =
  /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|telegram|linkedin|preview|headless|phantom|electron|puppeteer|playwright|curl|wget|python|postman|uptime|monitor|checkly|lighthouse|defender|safelinks|proofpoint|mimecast|barracuda/i;

// Known Microsoft Azure / AWS / GCP automated email link-detonation datacenter towns
const SCANNER_DATACENTER_CITIES = new Set([
  "boydton",
  "quincy",
  "boardman",
  "the dalles",
  "council bluffs",
  "cheyenne"
]);

// Owner 10-15 km exclusion zones (Amaravati/Tulluru campus + Kalyan mobile ISP gateway)
const OWNER_COORDS: Array<{ label: string; lat: number; lon: number; radiusKm: number }> = [
  { label: "Amaravati", lat: 16.514, lon: 80.516, radiusKm: 15 },
  { label: "Tulluru", lat: 16.5008, lon: 80.3969, radiusKm: 15 },
  { label: "Kalyan-Gateway", lat: 19.2403, lon: 73.1305, radiusKm: 12 }
];

const OWNER_CITY_NAMES = new Set(["amaravati", "tulluru", "kalyan", "kalyān"]);

// Server-side 4-hour memory deduplication per brand + IP
const RECENT_ALERTS = new Map<string, number>();
const DEDUPE_MS = 4 * 60 * 60 * 1000;

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export async function POST(req: NextRequest) {
  try {
    const ua = req.headers.get("user-agent") || "";
    if (!ua || BOT_RE.test(ua)) {
      return NextResponse.json({ ok: true, ignored: "bot-ua" });
    }

    const body = (await req.json().catch(() => null)) as {
      brand?: string;
      path?: string;
      city?: string;
      referrer?: string;
      viewport?: string;
      humanGesture?: string;
    } | null;

    const brand = (body?.brand || "").trim().slice(0, 120);
    if (!brand) {
      return NextResponse.json({ ok: true, ignored: "no-brand" });
    }

    // Require verified client-side human gesture (scroll / wheel / touch / pointermove)
    if (!body?.humanGesture) {
      return NextResponse.json({ ok: true, ignored: "no-human-gesture" });
    }

    const rawCity = req.headers.get("x-vercel-ip-city") || "";
    const decodedCity = rawCity ? decodeURIComponent(rawCity).trim() : "";
    const cityLower = decodedCity.toLowerCase();
    const visitorCountry = (req.headers.get("x-vercel-ip-country") || "").trim();

    // 1. Block known email-security sandbox datacenter towns (e.g. Boydton, VA Microsoft Safe Links)
    if (SCANNER_DATACENTER_CITIES.has(cityLower)) {
      return NextResponse.json({ ok: true, ignored: "scanner-datacenter" });
    }

    // 2. Skip Owner visits within 10-15 km Haversine radius (or matching owner city)
    if (visitorCountry === "IN" && OWNER_CITY_NAMES.has(cityLower)) {
      return NextResponse.json({ ok: true, ignored: "owner-city" });
    }

    const latStr = req.headers.get("x-vercel-ip-latitude");
    const lonStr = req.headers.get("x-vercel-ip-longitude");
    if (latStr && lonStr) {
      const vLat = Number(latStr);
      const vLon = Number(lonStr);
      if (Number.isFinite(vLat) && Number.isFinite(vLon)) {
        for (const zone of OWNER_COORDS) {
          if (haversineKm(vLat, vLon, zone.lat, zone.lon) <= zone.radiusKm) {
            return NextResponse.json({ ok: true, ignored: `owner-10km-${zone.label}` });
          }
        }
      }
    }

    // 3. Server-side deduplication so rapid reloads from the same IP never burn Resend quota
    const clientIp =
      (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
    const dedupeKey = `${brand.toLowerCase()}|${clientIp}`;
    const prevTs = RECENT_ALERTS.get(dedupeKey) || 0;
    if (prevTs && Date.now() - prevTs < DEDUPE_MS) {
      return NextResponse.json({ ok: true, ignored: "duplicate-cooldown" });
    }
    RECENT_ALERTS.set(dedupeKey, Date.now());

    const pagePath = (body?.path || "/").slice(0, 120);
    const location = [decodedCity, visitorCountry].filter(Boolean).join(", ");

    const device = /iPhone|iPad/i.test(ua)
      ? "iPhone / iPad"
      : /Android/i.test(ua)
      ? "Android"
      : /Mac OS X/i.test(ua)
      ? "Mac Desktop"
      : /Windows/i.test(ua)
      ? "Windows Desktop"
      : "Browser";

    const resendKey = (process.env.RESEND_API_KEY || "").trim();
    const alertTo = (process.env.RADAR_ALERT_EMAIL || "desk@odinsystems.in").trim();

    if (resendKey) {
      const istTime = new Date().toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
        timeStyle: "short"
      });

      const text = [
        `VERIFIED HUMAN PROSPECT OPENED & INTERACTED WITH THEIR PREVIEW!`,
        ``,
        `Business: ${brand}`,
        `Page Opened: https://studio.odinsystems.in${pagePath}`,
        `Device: ${device} (${body?.viewport || "unknown"} · gesture: ${body.humanGesture})`,
        location ? `Visitor Location: ${location}` : null,
        body?.referrer ? `Referrer: ${body.referrer}` : null,
        `Time (IST): ${istTime}`
      ]
        .filter(Boolean)
        .join("\n");

      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: "VISION Radar <desk@odinsystems.in>",
          to: [alertTo],
          subject: `🔥 HUMAN OPENED: ${brand} (${device}${location ? " · " + location : ""})`,
          text
        })
      }).catch(() => null);
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true });
  }
}
