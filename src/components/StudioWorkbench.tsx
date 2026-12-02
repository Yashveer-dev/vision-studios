"use client";

import Link from "next/link";
import { useState } from "react";
import {
  STUDIO_INFO,
  WORK_INDEX,
  buildWhatsappHref,
  type WorkItem
} from "@/lib/studio-data";

const SECTORS = [
  "Aesthetic or dental clinic",
  "Interior or architecture studio",
  "Boutique villa or hotel",
  "Private studio or consultancy"
] as const;

const CURRENCIES = [
  { code: "USD", label: "USD ($600)", total: "$600 USD", deposit: "$300 USD" },
  { code: "AED", label: "AED (2,200)", total: "AED 2,200", deposit: "AED 1,100" },
  { code: "INR", label: "INR (₹50,500)", total: "₹50,500", deposit: "₹25,250" }
] as const;

export function WorkIndexInteractive() {
  const [selectedId, setSelectedId] = useState<string>(WORK_INDEX[0].id);
  const active: WorkItem =
    WORK_INDEX.find((item) => item.id === selectedId) ?? WORK_INDEX[0];

  return (
    <div className="work-layout">
      <div className="ruled" role="tablist" aria-label="Selected studio builds">
        {WORK_INDEX.map((item) => {
          const isSelected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className="work-row"
              onClick={() => setSelectedId(item.id)}
            >
              <span className="work-num num">{item.number}</span>
              <div>
                <div className="work-title">{item.title}</div>
                <div className="work-meta">{item.category}</div>
              </div>
              <span className="work-loc">{item.location}</span>
            </button>
          );
        })}
      </div>

      <div className="case-stage" role="tabpanel" aria-label={active.title}>
        <div className="mat-print">
          <div className="mat-frame" data-slot={`work-${active.id}`}>
            <img
              src={active.image.src}
              alt={active.image.alt}
              sizes="(max-width: 960px) 100vw, 45vw"
              loading="eager"
            />
          </div>
          <div className="mat-caption">
            <span className="mat-caption-title">{active.title}</span>
            <span className="num">No. {active.number}</span>
          </div>
        </div>

        <div>
          <h3>{active.title}</h3>
          <p className="case-meta-line" style={{ marginTop: "var(--space-2xs)" }}>
            {active.deliverable}
          </p>
          <p className="case-summary" style={{ marginTop: "var(--space-sm)" }}>
            {active.summary}
          </p>
        </div>

        <div className="case-actions">
          {active.external ? (
            <a
              href={active.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-compact"
            >
              Open live site
            </a>
          ) : (
            <Link href={active.href} className="btn btn-compact">
              Open interactive preview
            </Link>
          )}
          <a href="#enquiry" className="link-slate">
            Commission a similar build
          </a>
        </div>
      </div>
    </div>
  );
}

export function EnquiryCard() {
  const [sector, setSector] = useState<string>(SECTORS[0]);
  const [currencyCode, setCurrencyCode] = useState<"USD" | "AED" | "INR">("USD");
  const [brandName, setBrandName] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [website, setWebsite] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  const activeCurrency =
    CURRENCIES.find((c) => c.code === currencyCode) ?? CURRENCIES[0];

  const cleanBrand = brandName.trim() || "my business";
  const cleanCity = city.trim() || "Dubai";
  const cleanSite = website.trim();

  const briefText = [
    `Hello VISION Studios,`,
    `I would like to commission a 48-hour bespoke website build (${activeCurrency.total}, split ${activeCurrency.deposit} + ${activeCurrency.deposit} via PayPal or UPI).`,
    `Business: ${cleanBrand}`,
    `Sector: ${sector}`,
    `City: ${cleanCity}`,
    cleanSite ? `Current site or Instagram: ${cleanSite}` : null
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = buildWhatsappHref(STUDIO_INFO.whatsappDigits, briefText);
  const mailtoUrl = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
    `VISION Studios Build Brief — ${cleanBrand}`
  )}&body=${encodeURIComponent(briefText)}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="stock">
      <div className="stock-inner">
        <h3>Commission card</h3>
        <p className="price-sub" style={{ marginTop: "var(--space-2xs)" }}>
          Fixed fee {activeCurrency.total}, divided {activeCurrency.deposit} to start and {activeCurrency.deposit} on live domain handoff via PayPal or UPI.
        </p>

        <div className="field-group">
          <span className="field-label">Business category</span>
          <div className="chip-row">
            {SECTORS.map((item) => (
              <button
                key={item}
                type="button"
                className="chip"
                aria-pressed={sector === item}
                onClick={() => setSector(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="field-group">
          <span className="field-label">Display currency</span>
          <div className="chip-row">
            {CURRENCIES.map((c) => (
              <button
                key={c.code}
                type="button"
                className="chip num"
                aria-pressed={currencyCode === c.code}
                onClick={() => setCurrencyCode(c.code)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="form-grid-2">
          <label className="field-group">
            <span className="field-label">Brand or clinic name</span>
            <input
              type="text"
              className="field-input"
              placeholder="e.g. Aura Dental Clinic"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
            />
          </label>

          <label className="field-group">
            <span className="field-label">City</span>
            <input
              type="text"
              className="field-input"
              placeholder="e.g. Dubai Marina"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </label>
        </div>

        <label className="field-group">
          <span className="field-label">Current website or Instagram handle (optional)</span>
          <input
            type="text"
            className="field-input"
            placeholder="e.g. @auradental.dxb or current URL"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>

        <div className="enquiry-footer">
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-md)", alignItems: "center" }}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Send brief on WhatsApp
            </a>
            <a href={mailtoUrl} className="link-slate">
              Email brief
            </a>
          </div>

          <button
            type="button"
            className="chip"
            onClick={handleCopy}
          >
            {copied ? "Brief copied" : "Copy brief"}
          </button>
        </div>
      </div>
    </div>
  );
}
