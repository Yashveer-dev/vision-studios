# VISION Studios — Legal Client Handover Pack & Delivery Protocol

> Copy this template for every completed client build (`HANDOVER-<client-slug>.md`), fill in the bracketed fields, export to PDF if desired, and deliver within 30 minutes of final balance confirmation.
>
> **SECURITY RULE (NEVER VIOLATE):** NEVER ask for a client's Gmail password and NEVER put raw passwords, database secret keys, or API private tokens inside this document. Share any secret token separately via a one-time self-destructing link (e.g., `onetimesecret.com`) or enter it directly inside the hosting dashboard.

---

## 1. Project & Legal Ownership Certificate

- **Client Business Name:** `[Client Brand Name]`
- **City / Jurisdiction:** `[City, Country]`
- **Client Legal Contact:** `[Client Name · Client Email · Client Phone]`
- **Studio Provider:** `VISION Studios (by ODIN Systems) · desk@odinsystems.in · +91 73982 01362`
- **Production URL:** `https://[client-domain.com]`
- **Launch Date:** `[YYYY-MM-DD]`
- **Build Fee Settled:** `[e.g., $600 USD ($300 + $300) / AED 2,200 / ₹50,000]` via `[PayPal / UPI]` — **PAID IN FULL**
- **Source Code Ownership:** 100% ownership of the custom frontend source code and project configuration transfers to `[Client Brand Name]` upon final settlement, per `https://studio.odinsystems.in/terms`.

---

## 2. Live Infrastructure & Hosting Manifest

| Component | Provider / Details | Status |
|---|---|---|
| **Custom Domain** | `[client-domain.com]` (Legal Registrant: Client) | Active |
| **Global Edge Hosting** | Cloudflare Pages (`$0` commercial CDN, unlimited bandwidth) | Deployed |
| **SSL / TLS Certificate** | Universal Auto-Renewing HTTPS (Cloudflare Edge) | Active |
| **Source Code Delivery** | GitHub Repo (`[repo-url]`) OR Tagged Release Archive (`[client-slug-v1.0.zip]`) | Handed Over |
| **WhatsApp Booking Desk** | Connected directly to `[+971 / +91 Client Reception Number]` (`wa.me` zero-fee protocol) | Verified |
| **SEO & Discovery** | `sitemap.xml`, `robots.txt`, OpenGraph metadata, and JSON-LD Schema (`MedicalClinic` / `LodgingBusiness` / `LocalBusiness`) | Verified |

---

## 3. DNS Records Snapshot (For Client IT Records)

| Type | Name | Target / Content | Proxy / TTL |
|---|---|---|---|
| `CNAME` | `@` (or `www`) | `[client-slug.pages.dev]` | Proxied / Auto |
| `TXT` | `_verification` | `[Google Search Console / Email verification if applicable]` | DNS only / Auto |

---

## 4. Environment Variables Manifest (Names Only — Zero Plaintext Secrets)

| Variable Name | Purpose | Where Configured |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (`https://[client-domain.com]`) | Cloudflare Pages → Settings → Environment Variables |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Reception / Concierge WhatsApp digits | Cloudflare Pages → Settings → Environment Variables |
| *(Optional)* `[SECRET_KEY_NAME]` | `[Purpose — e.g. Resend / CRM Webhook]` | Configured in dashboard (never stored in Git or PDF) |

---

## 5. Managed Hosting, Domain & Deployment Care (Annual Plan)

- **Annual Care Plan:** **`$50 USD / year`** *(or `AED 180 / year` · `₹4,500 / year`)*
- **Next Renewal Date:** `[Launch Date + 365 Days]`
- **Included Every Year:**
  - Managed global CDN hosting, automatic SSL renewal, & uptime monitoring
  - Domain DNS / registrar renewal coordination (when domain is managed under VISION Studios)
  - Minor quarterly text, price, or photograph updates via WhatsApp (`desk@odinsystems.in`)
- **Portability Guarantee:** Client may migrate hosting or transfer domain registrar management at any time with 7 days' notice and zero hostage fees, provided all active invoices are settled.

---

## 6. Copy-Paste Operational Scripts (Kickoff → Launch → Day-7 Referral)

### A. Kickoff Confirmation (Send Before Taking First `$300` / `₹25,000`)
> Hi [Name], confirming our 48-hour build scope for **[Brand Name]**:
> • Custom mobile-first website + direct WhatsApp booking desk + Google Maps/SEO setup
> • Live staging preview ready by **[Day + 48h]**, with 2 revision rounds included
> • Fixed build fee: **$600** (`$300` to start · `$300` only after you approve the staging preview) via PayPal / UPI
> • Annual Hosting, SSL & Deployment Care: **$50/year** (Year 1 setup included; renews next year)
> • Full source code & domain ownership belong to you upon completion.
>
> Here is the $300 kickoff PayPal / UPI link: `[link]` — reply with your logo & best 4–6 photos once sent and I'll begin immediately.

### B. Approval & Balance Request (Send With Live Staging Link)
> Hi [Name], your live staging build for **[Brand Name]** is ready to test on your phone: `[preview-url]`
>
> Please click through the WhatsApp booking flow and share any text or photo tweaks you'd like (up to 2 rounds included). Once you approve, settle the final **$300** (`[link]`) and I'll connect your custom domain + send over your Handover Certificate & source files within 30 minutes.

### C. Day-2 / Day-7 Referral Engine (Turns 1 Client Into 3!)
> Hi [Name], thrilled seeing **[client-domain.com]** live and booking smoothly! Quick note — VISION Studios grows almost entirely through founder introductions.
>
> If you know another clinic, interior studio, or boutique stay owner who needs a fast website upgrade, introduce us on WhatsApp: for every referral who books a build, we'll either credit **2 full years of your Hosting & Domain Care ($100 value) free** OR send **$100 (AED 365 / ₹8,000)** directly to you as a thank-you.
