"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, ChevronDown, MessageCircle, X } from "lucide-react";
import type { WorkItem } from "@/lib/studio-data";

export type IslandZone = "hero" | "standard" | "works" | "terms" | "commission";
export type CurrencyCode = "USD" | "AED" | "INR";

export interface CurrencySpec {
  code: CurrencyCode;
  short: string;
  total: string;
  deposit: string;
  splitText: string;
  label: string;
}

export const CURRENCY_MAP: Record<CurrencyCode, CurrencySpec> = {
  USD: {
    code: "USD",
    short: "$600",
    total: "$600",
    deposit: "$300",
    splitText: "$300 to start · $300 on approval",
    label: "USD ($600)"
  },
  AED: {
    code: "AED",
    short: "AED 2,200",
    total: "AED 2,200",
    deposit: "AED 1,100",
    splitText: "AED 1,100 to start · AED 1,100 on approval",
    label: "AED (2,200)"
  },
  INR: {
    code: "INR",
    short: "₹49,000",
    total: "₹49,000",
    deposit: "₹24,500",
    splitText: "₹24,500 to start · ₹24,500 on approval",
    label: "INR (₹49,000)"
  }
};

interface DynamicIslandProps {
  zone: IslandZone;
  scrollProgress: number;
  expanded: boolean;
  onToggleExpand: () => void;
  onCloseExpand: () => void;
  activeWork: WorkItem;
  activeWorkIndex: number;
  totalWorks: number;
  currency: CurrencyCode;
  onChangeCurrency: (code: CurrencyCode) => void;
  onJump: (target: IslandZone) => void;
  onOpenActiveWork: () => void;
  whatsappHref: string;
  deliveryWeekday: string;
}

export function DynamicIsland({
  zone,
  scrollProgress,
  expanded,
  onToggleExpand,
  onCloseExpand,
  activeWork,
  activeWorkIndex,
  totalWorks,
  currency,
  onChangeCurrency,
  onJump,
  onOpenActiveWork,
  whatsappHref,
  deliveryWeekday
}: DynamicIslandProps) {
  const islandRef = useRef<HTMLDivElement | null>(null);
  const curr = CURRENCY_MAP[currency];

  // Close command sheet on outside click or Escape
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

  const radius = 7.5;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - Math.max(0, Math.min(1, scrollProgress)));

  const handleNavClick = (target: IslandZone) => {
    onCloseExpand();
    onJump(target);
  };

  return (
    <div className="island-anchor" ref={islandRef}>
      <nav
        className={`dynamic-island zone-${zone} ${expanded ? "is-expanded" : ""}`}
        aria-label="VISION Studios Dynamic Navigation"
      >
        {expanded ? (
          <div className="island-sheet">
            <div className="island-sheet-head">
              <div className="island-brand-lock">
                <span className="island-live-dot" aria-hidden="true" />
                <span className="island-wordmark">VISION Studios</span>
                <span className="island-slot-pill">2 slots open</span>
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
                  ["standard", "Standard"],
                  ["works", "Selected Work"],
                  ["terms", "Terms & Scope"],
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

            <div className="island-sheet-foot">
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
          </div>
        ) : (
          <div className="island-bar" onClick={onToggleExpand} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onToggleExpand(); } }}>
            {/* STATE 1: HERO */}
            {zone === "hero" && (
              <div className="island-content island-swap" key="hero">
                <div className="island-left">
                  <span className="island-live-dot" aria-hidden="true" />
                  <span className="island-wordmark">VISION</span>
                </div>
                <span className="island-divider island-hide-xs" aria-hidden="true" />
                <span className="island-mid-text island-hide-xs">
                  48h Digital Flagships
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

            {/* STATE 2: STANDARD / PROOF */}
            {zone === "standard" && (
              <div className="island-content island-swap" key="standard">
                <div className="island-left">
                  <span className="island-wordmark">V.</span>
                </div>
                <span className="island-mid-text num">
                  48h turnaround · WhatsApp native
                </span>
                <div className="island-right">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    className="island-ring"
                    aria-hidden="true"
                  >
                    <circle
                      cx="10"
                      cy="10"
                      r={radius}
                      fill="none"
                      stroke="rgba(255,255,255,0.18)"
                      strokeWidth="1.6"
                    />
                    <circle
                      cx="10"
                      cy="10"
                      r={radius}
                      fill="none"
                      stroke="#F7F6F2"
                      strokeWidth="1.6"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                      strokeLinecap="round"
                      transform="rotate(-90 10 10)"
                    />
                  </svg>
                </div>
              </div>
            )}

            {/* STATE 3: CIRCULAR ORBITAL SHOWCASE — LIVE PROJECT THUMB + TITLE */}
            {zone === "works" && (
              <div
                className="island-content island-swap"
                key={`work-${activeWork.id}`}
              >
                <div className="island-left">
                  <img
                    src={activeWork.image.src}
                    alt=""
                    className="island-thumb"
                  />
                  <div className="island-work-meta">
                    <span className="island-work-title">{activeWork.title}</span>
                    <span className="island-work-sub">{activeWork.location}</span>
                  </div>
                </div>
                <div className="island-right">
                  <span className="island-counter num">
                    0{activeWorkIndex + 1}/0{totalWorks}
                  </span>
                  <button
                    type="button"
                    className="island-mini-pill"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenActiveWork();
                    }}
                  >
                    <span>Open</span>
                    <ArrowUpRight size={13} />
                  </button>
                </div>
              </div>
            )}

            {/* STATE 4: TERMS & PRICING */}
            {zone === "terms" && (
              <div className="island-content island-swap" key={`terms-${currency}`}>
                <div className="island-left">
                  <span className="island-wordmark num">{curr.total} fixed</span>
                </div>
                <span className="island-mid-text island-hide-xs num">
                  {curr.deposit} start · {curr.deposit} approval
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

            {/* STATE 5: COMMISSION CLOSING */}
            {zone === "commission" && (
              <div className="island-content island-swap" key="commission">
                <div className="island-left">
                  <span className="island-live-dot" aria-hidden="true" />
                  <span className="island-mid-text">
                    Live by {deliveryWeekday}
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
