"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, ChevronDown, Mail, X } from "lucide-react";

export type IslandZone = "hero" | "proof" | "terms" | "commission";
export type CurrencyCode = "USD" | "AED" | "INR";

export interface CurrencySpec {
  code: CurrencyCode;
  short: string;
  total: string;
  deposit: string;
  splitText: string;
  monthlyCare: string;
  walkthroughAddOn: string;
  label: string;
}

export const CURRENCY_MAP: Record<CurrencyCode, CurrencySpec> = {
  USD: {
    code: "USD",
    short: "$1,000",
    total: "$1,000",
    deposit: "$500",
    splitText: "$500 + $500",
    monthlyCare: "$55 / month",
    walkthroughAddOn: "$1,000",
    label: "USD ($1,000)"
  },
  AED: {
    code: "AED",
    short: "AED 3,670",
    total: "AED 3,670",
    deposit: "AED 1,835",
    splitText: "AED 1,835 + 1,835",
    monthlyCare: "AED 200 / month",
    walkthroughAddOn: "AED 3,670",
    label: "AED (3,670)"
  },
  INR: {
    code: "INR",
    short: "₹90,000",
    total: "₹90,000",
    deposit: "₹45,000",
    splitText: "₹45,000 + ₹45,000",
    monthlyCare: "₹5,500 / month",
    walkthroughAddOn: "₹90,000",
    label: "INR (₹90,000)"
  }
};

interface DynamicIslandProps {
  zone: IslandZone;
  expanded: boolean;
  onToggleExpand: () => void;
  onCloseExpand: () => void;
  currency: CurrencyCode;
  onChangeCurrency: (code: CurrencyCode) => void;
  onJump: (target: IslandZone) => void;
  mailtoHref: string;
  deliveryDateLabel: string;
}

export function DynamicIsland({
  zone,
  expanded,
  onToggleExpand,
  onCloseExpand,
  currency,
  onChangeCurrency,
  onJump,
  mailtoHref,
  deliveryDateLabel
}: DynamicIslandProps) {
  const islandRef = useRef<HTMLDivElement | null>(null);
  const curr = CURRENCY_MAP[currency];

  useEffect(() => {
    if (!expanded) return;
    const onDown = (e: MouseEvent) => {
      if (islandRef.current && !islandRef.current.contains(e.target as Node)) {
        onCloseExpand();
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseExpand();
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [expanded, onCloseExpand]);

  const handleNavClick = (target: IslandZone) => {
    onCloseExpand();
    onJump(target);
  };

  return (
    <div className="island-anchor" ref={islandRef}>
      <nav
        className={`dynamic-island zone-${zone} ${expanded ? "is-expanded" : ""}`}
        aria-label="VISION Studios Navigation"
      >
        {expanded ? (
          <div className="island-sheet">
            <div className="island-sheet-head">
              <div className="island-brand-lock">
                <span className="island-live-dot" aria-hidden="true" />
                <span className="island-wordmark">VISION Studios</span>
                <span className="island-slot-pill">Live by {deliveryDateLabel}</span>
              </div>
              <button
                type="button"
                className="island-close-btn"
                aria-label="Close navigation menu"
                onClick={onCloseExpand}
              >
                <X size={15} />
              </button>
            </div>

            <div className="island-sheet-links">
              {(
                [
                  ["hero", "Overview"],
                  ["proof", "4 Domain Worlds"],
                  ["terms", "Pricing & Care"],
                  ["commission", "Commission"]
                ] as Array<[IslandZone, string]>
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={`island-sheet-link ${zone === id ? "is-active" : ""}`}
                  onClick={() => handleNavClick(id)}
                >
                  <span>{label}</span>
                  <ArrowUpRight size={14} />
                </button>
              ))}
            </div>

            <div className="island-sheet-currency">
              <span className="island-sheet-label">Currency</span>
              <div className="island-curr-group">
                {(["USD", "AED", "INR"] as CurrencyCode[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={`island-curr-btn num ${currency === code ? "is-active" : ""}`}
                    onClick={() => onChangeCurrency(code)}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            <a href={mailtoHref} className="island-wa-btn">
              <Mail size={15} />
              <span>Email Studio ({curr.deposit} Start)</span>
            </a>
          </div>
        ) : (
          <div
            className="island-bar"
            onClick={onToggleExpand}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onToggleExpand();
              }
            }}
          >
            {zone === "hero" && (
              <div className="island-content island-swap" key="hero">
                <div className="island-left">
                  <span className="island-live-dot" aria-hidden="true" />
                  <span className="island-wordmark">VISION</span>
                </div>
                <span className="island-divider island-hide-xs" aria-hidden="true" />
                <span className="island-mid-text island-hide-xs">
                  Live by {deliveryDateLabel}
                </span>
                <div className="island-right">
                  <button
                    type="button"
                    className="island-mini-pill num"
                    onClick={(e) => {
                      e.stopPropagation();
                      onJump("commission");
                    }}
                  >
                    {curr.short}
                  </button>
                  <ChevronDown size={14} className="island-chev" />
                </div>
              </div>
            )}

            {zone === "proof" && (
              <div className="island-content island-swap" key="proof">
                <div className="island-left">
                  <span className="island-live-dot" aria-hidden="true" />
                  <span className="island-wordmark">4 Domains</span>
                </div>
                <span className="island-divider island-hide-xs" aria-hidden="true" />
                <span className="island-mid-text island-hide-xs">
                  Clinics · Designers · Stays
                </span>
                <div className="island-right">
                  <button
                    type="button"
                    className="island-mini-pill num"
                    onClick={(e) => {
                      e.stopPropagation();
                      onJump("terms");
                    }}
                  >
                    {curr.short}
                  </button>
                  <ChevronDown size={14} className="island-chev" />
                </div>
              </div>
            )}

            {zone === "terms" && (
              <div className="island-content island-swap" key={`terms-${currency}`}>
                <div className="island-left">
                  <span className="island-wordmark num">{curr.total}</span>
                </div>
                <span className="island-mid-text island-hide-xs num">
                  {curr.splitText} · +{curr.monthlyCare}
                </span>
                <div className="island-right">
                  <button
                    type="button"
                    className="island-mini-pill"
                    onClick={(e) => {
                      e.stopPropagation();
                      onJump("commission");
                    }}
                  >
                    Reserve
                  </button>
                </div>
              </div>
            )}

            {zone === "commission" && (
              <div className="island-content island-swap" key="commission">
                <div className="island-left">
                  <span className="island-live-dot" aria-hidden="true" />
                  <span className="island-mid-text">
                    Live by {deliveryDateLabel}
                  </span>
                </div>
                <div className="island-right">
                  <a
                    href={mailtoHref}
                    className="island-mini-pill island-mini-pill-bright"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>Email Brief</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            )}
          </div>
        )}
      </nav>
    </div>
  );
}
