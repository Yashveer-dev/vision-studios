import { NextRequest, NextResponse } from "next/server";

const BOT_RE =
  /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|telegram|linkedin|preview|headless|curl|wget|python|postman|uptime|monitor|checkly|lighthouse/i;

export async function POST(req: NextRequest) {
  try {
    const ua = req.headers.get("user-agent") || "";
    if (!ua || BOT_RE.test(ua)) {
      return NextResponse.json({ ok: true, ignored: "bot" });
    }

    const body = (await req.json().catch(() => null)) as {
      brand?: string;
      path?: string;
      city?: string;
      referrer?: string;
      viewport?: string;
    } | null;

    const brand = (body?.brand || "").trim().slice(0, 120);
    if (!brand) {
      return NextResponse.json({ ok: true, ignored: "no-brand" });
    }

    const pagePath = (body?.path || "/").slice(0, 120);
    const visitorCity = req.headers.get("x-vercel-ip-city") || "";
    const visitorCountry = req.headers.get("x-vercel-ip-country") || "";
    const location = [
      visitorCity ? decodeURIComponent(visitorCity) : "",
      visitorCountry
    ]
      .filter(Boolean)
      .join(", ");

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
        `HOT PROSPECT OPENED THEIR PERSONALIZED PREVIEW!`,
        ``,
        `Business: ${brand}`,
        `Page Opened: https://studio.odinsystems.in${pagePath}`,
        `Device: ${device} (${body?.viewport || "unknown"})`,
        location ? `Visitor Location: ${location}` : null,
        body?.referrer ? `Referrer: ${body.referrer}` : null,
        `Time (IST): ${istTime}`,
        ``,
        `Tip: Wait 10–15 minutes, and if they haven't replied yet, send a short warm check-in!`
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
          subject: `🔥 PREVIEW OPENED: ${brand} (${device}${location ? " · " + location : ""})`,
          text
        })
      }).catch(() => null);
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true });
  }
}
