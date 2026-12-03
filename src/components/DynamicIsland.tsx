"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, ChevronDown, MessageCircle, X } from "lucide-react";

export type IslandZone = "hero" | "proof" | "terms" | "commission";
export type CurrencyCode = "USD" | "AED" | "INR";

export interface CurrencySpec {
  code: CurrencyCode;
  short: string;
  total: string;
  deposit: string;
  splitText: string;
  annualCare: string;
  label: string;
}

export const CURRENCY_MAP: Record<CurrencyCode, CurrencySpec> = {
  USD: {
    code: "USD",
    short: "$600",
    total: "$600",
    deposit: "$300",
    splitText: "$300 + $300",
    annualCare: "$50 / year",
    label: "USD ($600)"
  },
  AED: {
    code: "AED",
    short: "AED 2,200",
    total: "AED 2,200",
    deposit: "AED 1,100",
    splitText: "AED 1,100 + 1,100",
    annualCare: "AED 180 / year",
    label: "AED (2,200)"
  },
  INR: {
    code: "INR",
    short: "₹50,000",
    total: "₹50,000",
    deposit: "₹25,000",
    splitText: "₹25,000 + ₹25,000",
    annualCare: "₹4,500 / year",
    label: "INR (₹50,000)"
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
  whatsappHref: string;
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
  whatsappHref,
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
                  ["proof", "Live Builds"],
                  ["terms", "Pricing & Hosting"],
                  ["commission", "Start Build"]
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

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="island-wa-btn"
            >
              <MessageCircle size={15} />
              <span>Start on WhatsApp ({curr.deposit})</span>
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
                  <span className="island-wordmark">Live Builds</span>
                </div>
                <span className="island-mid-text island-hide-xs">
                  AeroPulse &amp; ODIN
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
                </div>
              </div>
            )}

            {zone === "terms" && (
              <div className="island-content island-swap" key={`terms-${currency}`}>
                <div className="island-left">
                  <span className="island-wordmark num">{curr.total}</span>
                </div>
                <span className="island-mid-text island-hide-xs num">
                  {curr.splitText} · +{curr.annualCare}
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
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="island-mini-pill island-mini-pill-bright"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>WhatsApp</span>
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
