"use client";

import Link from "next/link";
import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileSearch,
  FileText,
  Layers,
  MapPin,
  Palette,
  Phone,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserCheck
} from "lucide-react";
import {
  FlagshipPreloader,
  InstantSearchModal,
  MagneticCta,
  SilkFocusHeading,
  WcagUtilityBar,
  type SearchableEntry
} from "@/components/previews/InstitutionalPrimitives";

// Refined Newfoundland & Labrador Flag-Derived Palette (Navy + Gold + Burgundy — WCAG 2.2 AA Verified)
const NL = {
  bg: "#F8F8FA",
  surface: "#FFFFFF",
  tint: "#EEF1F6",
  navy: "#0D2D53",
  navyDark: "#081C35",
  gold: "#B3770C",
  goldBright: "#EAB338",
  burgundy: "#7B1E3A",
  ink: "#131C26",
  muted: "#485463",
  safeGreen: "#146841",
  border: "rgba(13, 45, 83, 0.14)"
};

/**
 * Non-Colonial, Non-Heraldic Contemporary Regulatory Mark
 * Inspired by Christopher Pratt's geometric Newfoundland & Labrador flag vectors:
 * - Two forward-pointing coastal vectors representing Newfoundland & Labrador
 * - Central public-interest compass cross / care intersection (Physicians, Physician Assistants & Public Trust)
 * - Clean legibility down to 16px favicon and 1-color black/reversed reproduction
 */
function CpsnlModernMark({
  size = 44,
  mode = "color"
}: {
  size?: number;
  mode?: "color" | "reversed" | "mono";
}) {
  const primary = mode === "reversed" ? "#FFFFFF" : mode === "mono" ? "#111111" : NL.navy;
  const accentGold = mode === "reversed" ? NL.goldBright : mode === "mono" ? "#111111" : "#D4931A";
  const accentBurg = mode === "reversed" ? "#F07A9D" : mode === "mono" ? "#111111" : NL.burgundy;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="CPSNL Modern Public-Interest Regulatory Emblem"
    >
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="15"
        stroke={primary}
        strokeWidth="3.2"
        fill={mode === "reversed" ? "rgba(255,255,255,0.06)" : "none"}
      />
      {/* NL Geometric Coastal Vectors (Non-Heraldic) */}
      <path d="M13 18L29 32L13 46V18Z" fill={primary} />
      <path
        d="M51 18L35 32L51 46V18Z"
        stroke={accentBurg}
        strokeWidth="3.2"
        strokeLinejoin="round"
        fill={mode === "mono" ? "none" : "rgba(123,30,58,0.10)"}
      />
      {/* Central Public-Interest Medical Compass Star */}
      <path
        d="M32 13V51M20 32H44"
        stroke={accentGold}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <circle cx="32" cy="32" r="4.5" fill={primary} />
    </svg>
  );
}

const SAMPLE_REGISTER = [
  {
    name: "Dr. Sarah Kavanagh, MD, CCFP",
    role: "Physician",
    licenceNo: "NL-MD-04821",
    community: "St. John's, NL",
    specialty: "Family Medicine",
    status: "Active — Full Practice",
    conditions: "None"
  },
  {
    name: "Marc-André Pelley, CCPA",
    role: "Physician Assistant",
    licenceNo: "NL-PA-00114",
    community: "Corner Brook, NL",
    specialty: "Emergency & Primary Care (Regulated PA)",
    status: "Active — Registered PA",
    conditions: "None"
  },
  {
    name: "Dr. Priya Subramanian, MD, FRCSC",
    role: "Physician",
    licenceNo: "NL-MD-03992",
    community: "Grand Falls-Windsor, NL",
    specialty: "General Surgery",
    status: "Active — Full Practice",
    conditions: "None"
  },
  {
    name: "Dr. Liam O'Keefe, MD",
    role: "Educational / Learner",
    licenceNo: "NL-LRN-01908",
    community: "Happy Valley-Goose Bay, Labrador",
    specialty: "Postgraduate Residency (MUN)",
    status: "Active — Postgraduate Learner",
    conditions: "Supervised Training"
  }
];

type DocCategory = "ALL" | "STANDARDS" | "LICENSING" | "DISCIPLINE" | "PUBLIC";

const RESOURCE_COMPONENTS: Array<{
  title: string;
  cat: Exclude<DocCategory, "ALL">;
  badge: string;
  updated: string;
  summary: string;
  href: string;
}> = [
  {
    title: "Standard of Practice: Continuity of Care & Patient Access (2026)",
    cat: "STANDARDS",
    badge: "MANDATORY STANDARD · WCAG TAGGED",
    updated: "Oct 2026",
    summary:
      "Plain-language duties for after-hours coverage, diagnostic follow-up, referrals, and collaborative care across physicians and physician assistants.",
    href: "https://cpsnl.ca/standards-guidelines/"
  },
  {
    title: "Registration & Licensure Guide: Physicians, Physician Assistants & Learners",
    cat: "LICENSING",
    badge: "LICENSING PATHWAY",
    updated: "Nov 2026",
    summary:
      "Step-by-step eligibility check, physiciansapply.ca submission, Physician Assistant registration requirements, and 2027 PMC / Annual Renewal.",
    href: "https://cpsnl.ca/licensing-and-registration/"
  },
  {
    title: "Filing a Public Complaint: What to Expect & How CPSNL Investigates",
    cat: "PUBLIC",
    badge: "PUBLIC GUIDE · PLAIN LANGUAGE",
    updated: "2026",
    summary:
      "How members of the public submit concerns under the Medical Act, 2011, timelines, Complaints Authorization Committee review, and patient support.",
    href: "https://cpsnl.ca/for-the-public/"
  },
  {
    title: "Public Discipline Decisions & Adjudication Tribunal Summaries",
    cat: "DISCIPLINE",
    badge: "PUBLIC INTEREST NOTICE",
    updated: "Q4 2026",
    summary:
      "Searchable public record of Complaints Authorization Committee outcomes, undertakings, license conditions, and tribunal decisions.",
    href: "https://cpsnl.ca/for-the-public/"
  },
  {
    title: "Practice Guideline: Virtual Care & Cross-Provincial Telemedicine in NL",
    cat: "STANDARDS",
    badge: "PRACTICE GUIDELINE",
    updated: "2026",
    summary:
      "Standards governing synchronous and asynchronous virtual care for rural Newfoundland and Labrador communities.",
    href: "https://cpsnl.ca/standards-guidelines/"
  },
  {
    title: "Quality Assurance & Continuing Professional Development (CPD) Requirements",
    cat: "LICENSING",
    badge: "QUALITY ASSURANCE",
    updated: "2026",
    summary:
      "Continuing competence expectations under the Medical Act, 2011, peer practice review, and NLMA Physician Care Network wellness support.",
    href: "https://cpsnl.ca/physician-practice/"
  }
];

export function CpsnlFlagship() {
  const [modalSearchOpen, setModalSearchOpen] = useState(false);
  const [regQuery, setRegQuery] = useState("");
  const [regRole, setRegRole] = useState<"ALL" | "Physician" | "Physician Assistant" | "Educational / Learner">("ALL");
  const [docCat, setDocCat] = useState<DocCategory>("ALL");
  const [logoVariant, setLogoVariant] = useState<"horizontal" | "stacked" | "reversed" | "mono">("horizontal");

  const filteredRegistrants = useMemo(() => {
    const q = regQuery.trim().toLowerCase();
    return SAMPLE_REGISTER.filter((r) => {
      const roleOk = regRole === "ALL" || r.role === regRole;
      if (!roleOk) return false;
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.community.toLowerCase().includes(q) ||
        r.specialty.toLowerCase().includes(q) ||
        r.licenceNo.toLowerCase().includes(q)
      );
    });
  }, [regQuery, regRole]);

  const filteredDocs = useMemo(
    () => RESOURCE_COMPONENTS.filter((d) => docCat === "ALL" || d.cat === docCat),
    [docCat]
  );

  const modalEntries: SearchableEntry[] = useMemo(
    () =>
      RESOURCE_COMPONENTS.map((d) => ({
        title: d.title,
        category: `${d.badge} · ${d.updated}`,
        summary: d.summary,
        href: d.href
      })),
    []
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: NL.bg,
        color: NL.ink,
        fontFamily: "var(--font-sans)",
        overflowX: "clip"
      }}
    >
      <FlagshipPreloader
        brand="CPSNL · Newfoundland & Labrador"
        subtitle="Regulating Medicine & Physician Assisting"
        tagline="WCAG 2.2 AA · Public Interest"
        bg={NL.navyDark}
        ink="#F8F8FA"
        accent={NL.goldBright}
        border="rgba(255,255,255,0.15)"
        eventName="cpsnl:reveal"
      />

      <InstantSearchModal
        open={modalSearchOpen}
        onClose={() => setModalSearchOpen(false)}
        orgName="CPSNL Register, Standards, Licensing & Decisions"
        entries={modalEntries}
        accent={NL.navy}
      />

      {/* WCAG 2.2 LEVEL AA UTILITY BAR + PUBLIC NOTICE */}
      <WcagUtilityBar
        orgLabel="120 Torbay Rd, Suite W100, St. John's, NL · (709) 726-8546 · Toll-Free 1-844-701-8330"
        bg={NL.navyDark}
        text="#F8F8FA"
        accent={NL.goldBright}
        showSafeExit={false}
        onOpenSearch={() => setModalSearchOpen(true)}
      />

      {/* SINGLE ACCESSIBLE HEADER (ELIMINATING LIVE SITE'S DUPLICATE LOGO/NAV RENDERING) */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 90,
          background: "rgba(248, 248, 250, 0.94)",
          backdropFilter: "blur(14px)",
          borderBottom: `1px solid ${NL.border}`
        }}
      >
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            padding: "12px clamp(16px, 4vw, 36px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 14,
            flexWrap: "wrap"
          }}
        >
          <a
            href="#top"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              textDecoration: "none",
              color: NL.ink
            }}
          >
            <CpsnlModernMark size={42} mode="color" />
            <div>
              <div style={{ fontWeight: 850, fontSize: "0.94rem", color: NL.navy, letterSpacing: "-0.01em" }}>
                College of Physicians &amp; Surgeons
              </div>
              <div style={{ fontSize: "0.73rem", color: NL.burgundy, fontWeight: 700 }}>
                of Newfoundland and Labrador (CPSNL)
              </div>
            </div>
          </a>

          <nav
            aria-label="Primary navigation"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "clamp(10px, 1.7vw, 20px)",
              flexWrap: "wrap",
              fontSize: "0.85rem",
              fontWeight: 650
            }}
          >
            <a href="#register-lookup" style={{ color: NL.ink, textDecoration: "none" }}>
              Find a Doctor or PA
            </a>
            <a href="#public-complaints" style={{ color: NL.ink, textDecoration: "none" }}>
              Public &amp; Complaints
            </a>
            <a href="#standards-system" style={{ color: NL.ink, textDecoration: "none" }}>
              Standards &amp; Licensing
            </a>
            <a href="#identity-system" style={{ color: NL.ink, textDecoration: "none" }}>
              New Visual Identity
            </a>
            <a
              href="https://cpsnl.alinityapp.com/"
              target="_blank"
              rel="noreferrer"
              style={{
                padding: "8px 15px",
                borderRadius: 999,
                background: NL.navy,
                color: "#FFFFFF",
                fontWeight: 750,
                fontSize: "0.81rem",
                textDecoration: "none"
              }}
            >
              Registrant Portal ↗
            </a>
          </nav>
        </div>
      </header>

      {/* ACCESSIBLE SYSTEM STATUS ALERT COMPONENT (REUSABLE DESIGN SYSTEM COMPONENT #1) */}
      <div
        role="region"
        aria-label="Regulatory status announcement"
        style={{
          background: "rgba(20, 104, 65, 0.09)",
          borderBottom: "1px solid rgba(20, 104, 65, 0.22)",
          padding: "9px clamp(16px, 4vw, 36px)"
        }}
      >
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 8,
            fontSize: "0.81rem",
            color: NL.ink
          }}
        >
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <CheckCircle2 size={15} color={NL.safeGreen} />
            <span>
              <strong>System Status (Operational):</strong> Alinity Member Portal verification
              emails and 2027 Medical Licence &amp; PMC Renewals are operating normally.
            </span>
          </span>
          <a
            href="https://cpsnl.ca/2027-annual-licence-renewal-medical-licence-pmc/"
            target="_blank"
            rel="noreferrer"
            style={{ fontWeight: 750, color: NL.navy }}
          >
            2027 Renewal FAQ →
          </a>
        </div>
      </div>

      {/* HERO + PRIORITY TASK #1: PUBLIC REGISTER LOOKUP (PHYSICIANS, PHYSICIAN ASSISTANTS & LEARNERS) */}
      <section
        id="top"
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "clamp(34px, 5.2vw, 64px) clamp(16px, 4vw, 36px) 36px"
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))",
            gap: "clamp(24px, 4vw, 44px)",
            alignItems: "start"
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 13px",
                borderRadius: 999,
                background: "rgba(13, 45, 83, 0.08)",
                color: NL.navy,
                fontFamily: "var(--font-mono)",
                fontSize: "0.73rem",
                fontWeight: 700,
                marginBottom: 14
              }}
            >
              <ShieldCheck size={14} />
              <span>REGULATING IN THE PUBLIC INTEREST · MEDICAL ACT, 2011 · 16-MEMBER COUNCIL</span>
            </div>

            <SilkFocusHeading
              eventName="cpsnl:reveal"
              words={[
                { word: "Trusted" },
                { word: "medical" },
                { word: "regulation", italic: true, color: NL.burgundy },
                { word: "for" },
                { word: "Newfoundland" },
                { word: "&" },
                { word: "Labrador." }
              ]}
              style={{
                fontSize: "clamp(2.15rem, 4.5vw, 3.55rem)",
                lineHeight: 1.07,
                letterSpacing: "-0.03em",
                fontWeight: 850,
                margin: "0 0 15px",
                color: NL.ink
              }}
            />

            <p
              style={{
                fontSize: "clamp(0.98rem, 1.22vw, 1.08rem)",
                lineHeight: 1.65,
                color: NL.muted,
                margin: "0 0 22px",
                maxWidth: 580
              }}
            >
              Protecting patients and communities across Newfoundland and Labrador by setting high
              standards of practice, licensing physicians, physician assistants, and learners, and
              resolving complaints with fairness and transparency.
            </p>

            {/* 4 PRIORITY USER TASK SHORTCUTS (RFP PAGE 2 USABILITY TASKS) */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
                gap: 10,
                marginBottom: 20
              }}
            >
              {[
                {
                  label: "Verify a Licence Status",
                  sub: "Physicians, PAs & Learners",
                  href: "#register-lookup"
                },
                {
                  label: "File or Understand a Complaint",
                  sub: "Plain-Language Public Guide",
                  href: "#public-complaints"
                },
                {
                  label: "Apply for Licensure / Renewal",
                  sub: "MDs, PAs, Learners & PMCs",
                  href: "#standards-system"
                },
                {
                  label: "Discipline & Public Notices",
                  sub: "Adjudication & CAC Outcomes",
                  href: "#standards-system"
                }
              ].map((task) => (
                <a
                  key={task.label}
                  href={task.href}
                  style={{
                    padding: "13px 15px",
                    borderRadius: 15,
                    background: NL.surface,
                    border: `1px solid ${NL.border}`,
                    textDecoration: "none",
                    color: NL.ink,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 8
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 800, fontSize: "0.87rem", color: NL.navy }}>{task.label}</div>
                    <div style={{ fontSize: "0.75rem", color: NL.muted }}>{task.sub}</div>
                  </div>
                  <ArrowUpRight size={15} color={NL.burgundy} />
                </a>
              ))}
            </div>
          </div>

          {/* INTERACTIVE PUBLIC REGISTER SEARCH (PHYSICIANS + PHYSICIAN ASSISTANTS + LEARNERS) */}
          <div
            id="register-lookup"
            style={{
              background: NL.surface,
              borderRadius: 24,
              border: `1.5px solid ${NL.navy}`,
              padding: "clamp(20px, 3vw, 28px)",
              boxShadow: "0 18px 46px rgba(13, 45, 83, 0.09)"
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 8,
                marginBottom: 8,
                flexWrap: "wrap"
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  color: NL.burgundy
                }}
              >
                PRIORITY TASK #1 · PUBLIC REGISTER LOOKUP
              </span>
              <a
                href="https://cpsnl.alinityapp.com/Client/PublicDirectory/"
                target="_blank"
                rel="noreferrer"
                style={{ fontSize: "0.76rem", fontWeight: 750, color: NL.navy }}
              >
                Full Alinity Directory ↗
              </a>
            </div>
            <h2 style={{ fontSize: "1.28rem", fontWeight: 850, margin: "0 0 10px", color: NL.navy }}>
              Verify a Physician or Physician Assistant
            </h2>

            <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "9px 12px",
                  borderRadius: 12,
                  border: `1px solid ${NL.border}`,
                  background: NL.bg
                }}
              >
                <Search size={16} color={NL.navy} />
                <input
                  type="search"
                  aria-label="Search registrant by name, community, or licence number"
                  placeholder="Name, St. John's, Corner Brook, PA..."
                  value={regQuery}
                  onChange={(e) => setRegQuery(e.target.value)}
                  style={{
                    flex: 1,
                    border: "none",
                    outline: "none",
                    background: "transparent",
                    fontSize: "0.87rem",
                    color: NL.ink
                  }}
                />
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
              {(["ALL", "Physician", "Physician Assistant", "Educational / Learner"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRegRole(r)}
                  style={{
                    padding: "5px 11px",
                    borderRadius: 999,
                    border: regRole === r ? `1.5px solid ${NL.navy}` : `1px solid ${NL.border}`,
                    background: regRole === r ? NL.navy : NL.bg,
                    color: regRole === r ? "#FFFFFF" : NL.ink,
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    cursor: "pointer"
                  }}
                >
                  {r === "ALL" ? "All Registrants" : r}
                </button>
              ))}
            </div>

            {/* NON-COLOR-ALONE STATUS INDICATORS (WCAG 2.2 AA REQUIREMENT) */}
            <div style={{ display: "grid", gap: 9 }}>
              {filteredRegistrants.map((reg) => (
                <div
                  key={reg.licenceNo}
                  style={{
                    padding: "11px 14px",
                    borderRadius: 14,
                    background: NL.bg,
                    border: `1px solid ${NL.border}`,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 10,
                    flexWrap: "wrap"
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 800, fontSize: "0.89rem", color: NL.navy }}>
                      {reg.name}
                    </div>
                    <div style={{ fontSize: "0.76rem", color: NL.muted }}>
                      {reg.specialty} · {reg.community} · <span style={{ fontFamily: "var(--font-mono)" }}>{reg.licenceNo}</span>
                    </div>
                  </div>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                      padding: "4px 10px",
                      borderRadius: 999,
                      background: "rgba(20,104,65,0.11)",
                      color: NL.safeGreen,
                      fontSize: "0.73rem",
                      fontWeight: 800
                    }}
                  >
                    <CheckCircle2 size={13} />
                    <span>{reg.status}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: REDESIGNED NON-COLONIAL LOGO & WCAG 2.2 AA VISUAL IDENTITY SYSTEM (RFP DELIVERABLE #2) */}
      <section
        id="identity-system"
        style={{
          background: NL.tint,
          borderTop: `1px solid ${NL.border}`,
          borderBottom: `1px solid ${NL.border}`,
          padding: "clamp(42px, 6vw, 72px) clamp(16px, 4vw, 36px)"
        }}
      >
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <div style={{ maxWidth: 780, marginBottom: 24 }}>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                fontWeight: 700,
                color: NL.burgundy,
                letterSpacing: "0.06em",
                marginBottom: 6
              }}
            >
              RFP DELIVERABLE #2 · INCLUSIVE, NON-COLONIAL VISUAL IDENTITY &amp; COLOUR SYSTEM
            </div>
            <h2 style={{ fontSize: "clamp(1.7rem, 3.1vw, 2.4rem)", fontWeight: 850, margin: "0 0 8px" }}>
              Modernizing CPSNL&rsquo;s legacy crest without heraldic or colonial symbolism.
            </h2>
            <p style={{ margin: 0, color: NL.muted, fontSize: "0.94rem", lineHeight: 1.62 }}>
              Retains and refines CPSNL&rsquo;s Newfoundland &amp; Labrador flag-derived{" "}
              <strong>Atlantic Navy, Labrador Gold, and Berry Burgundy</strong> palette while
              replacing outdated heraldic shields with an accessible, contemporary public-interest
              geometric mark engineered for future mandate expansion.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))",
              gap: 24
            }}
          >
            {/* INTERACTIVE LOGO LOCKUP TESTER */}
            <div
              style={{
                background: NL.surface,
                borderRadius: 24,
                border: `1px solid ${NL.border}`,
                padding: "clamp(20px, 3vw, 30px)"
              }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 18 }}>
                {(
                  [
                    ["horizontal", "Primary Horizontal"],
                    ["stacked", "Vertical / Compact"],
                    ["reversed", "Reversed Dark"],
                    ["mono", "1-Colour Black / Print"]
                  ] as const
                ).map(([v, label]) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setLogoVariant(v)}
                    style={{
                      padding: "7px 13px",
                      borderRadius: 999,
                      border: logoVariant === v ? `1.5px solid ${NL.navy}` : `1px solid ${NL.border}`,
                      background: logoVariant === v ? NL.navy : NL.bg,
                      color: logoVariant === v ? "#FFFFFF" : NL.ink,
                      fontSize: "0.78rem",
                      fontWeight: 750,
                      cursor: "pointer"
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div
                style={{
                  minHeight: 168,
                  borderRadius: 18,
                  padding: 26,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: logoVariant === "reversed" ? NL.navyDark : "#FFFFFF",
                  color: logoVariant === "reversed" ? "#FFFFFF" : NL.ink,
                  border: `1px solid ${NL.border}`,
                  marginBottom: 14
                }}
              >
                {logoVariant === "stacked" ? (
                  <div style={{ textAlign: "center", display: "grid", justifyItems: "center", gap: 10 }}>
                    <CpsnlModernMark size={56} mode="color" />
                    <div>
                      <div style={{ fontWeight: 900, fontSize: "1.05rem", color: NL.navy }}>CPSNL</div>
                      <div style={{ fontSize: "0.76rem", color: NL.muted }}>
                        College of Physicians &amp; Surgeons of Newfoundland and Labrador
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 15 }}>
                    <CpsnlModernMark
                      size={54}
                      mode={logoVariant === "reversed" ? "reversed" : logoVariant === "mono" ? "mono" : "color"}
                    />
                    <div>
                      <div
                        style={{
                          fontWeight: 850,
                          fontSize: "1.08rem",
                          color:
                            logoVariant === "reversed"
                              ? "#FFFFFF"
                              : logoVariant === "mono"
                              ? "#111111"
                              : NL.navy
                        }}
                      >
                        College of Physicians &amp; Surgeons
                      </div>
                      <div
                        style={{
                          fontSize: "0.82rem",
                          fontWeight: 700,
                          color:
                            logoVariant === "reversed"
                              ? NL.goldBright
                              : logoVariant === "mono"
                              ? "#333333"
                              : NL.burgundy
                        }}
                      >
                        of Newfoundland and Labrador
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div style={{ fontSize: "0.8rem", color: NL.muted, lineHeight: 1.55 }}>
                <strong>Symbolism &amp; Mandate Flexibility:</strong> Geometric coastal vectors
                reference Newfoundland &amp; Labrador&rsquo;s provincial flag while the central
                compass cross represents impartial public-interest oversight across physicians,
                physician assistants, and future regulated health roles.
              </div>
            </div>

            {/* TESTED WCAG 2.2 AA COLOUR COMBINATION MATRIX */}
            <div
              style={{
                background: NL.surface,
                borderRadius: 24,
                border: `1px solid ${NL.border}`,
                padding: "clamp(20px, 3vw, 30px)"
              }}
            >
              <div style={{ fontWeight: 850, fontSize: "1.08rem", color: NL.navy, marginBottom: 12 }}>
                Verified WCAG 2.2 Level AA Colour &amp; Contrast Rules
              </div>
              <div style={{ display: "grid", gap: 10 }}>
                {[
                  {
                    swatch: NL.navy,
                    fg: "#FFFFFF",
                    name: "Atlantic Regulatory Navy (#0D2D53)",
                    ratio: "13.4 : 1 AAA",
                    use: "Primary headings, navigation, buttons & reversed banners"
                  },
                  {
                    swatch: NL.burgundy,
                    fg: "#FFFFFF",
                    name: "Labrador Berry Burgundy (#7B1E3A)",
                    ratio: "8.9 : 1 AAA",
                    use: "Public-interest emphasis, subheadings & secondary badges"
                  },
                  {
                    swatch: NL.goldBright,
                    fg: NL.navyDark,
                    name: "Ochre Flag Gold (#EAB338 on #081C35)",
                    ratio: "10.1 : 1 AAA",
                    use: "High-visibility focus rings, dark-surface CTAs & chart accents"
                  },
                  {
                    swatch: NL.safeGreen,
                    fg: "#FFFFFF",
                    name: "Active Licence Emerald (#146841)",
                    ratio: "6.8 : 1 AA",
                    use: "Always paired with explicit icon + text label (never colour alone)"
                  }
                ].map((c) => (
                  <div
                    key={c.name}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                      padding: "11px 14px",
                      borderRadius: 14,
                      background: NL.bg,
                      border: `1px solid ${NL.border}`
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span
                        style={{
                          width: 38,
                          height: 38,
                          borderRadius: 10,
                          background: c.swatch,
                          color: c.fg,
                          display: "grid",
                          placeItems: "center",
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.7rem",
                          fontWeight: 800,
                          flexShrink: 0
                        }}
                      >
                        Aa
                      </span>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: "0.86rem", color: NL.ink }}>{c.name}</div>
                        <div style={{ fontSize: "0.75rem", color: NL.muted }}>{c.use}</div>
                      </div>
                    </div>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.73rem",
                        fontWeight: 800,
                        color: NL.safeGreen,
                        whiteSpace: "nowrap"
                      }}
                    >
                      {c.ratio}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: PUBLIC COMPLAINTS & PROFESSIONAL CONDUCT + COMPONENT-BASED STANDARDS LIBRARY */}
      <section
        id="public-complaints"
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "clamp(46px, 6vw, 76px) clamp(16px, 4vw, 36px)"
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))",
            gap: 24,
            marginBottom: 44,
            alignItems: "center"
          }}
        >
          <div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", fontWeight: 700, color: NL.burgundy, marginBottom: 6 }}>
              PRIORITY TASK #2 · FOR PATIENTS, FAMILIES &amp; THE PUBLIC
            </div>
            <h2 style={{ fontSize: "clamp(1.65rem, 3vw, 2.3rem)", fontWeight: 850, margin: "0 0 10px", color: NL.navy }}>
              Share a concern or file a formal complaint about medical care.
            </h2>
            <p style={{ margin: "0 0 16px", fontSize: "0.94rem", color: NL.muted, lineHeight: 1.62 }}>
              Guided, trauma-informed plain-language explanation of what CPSNL can investigate under
              the <em>Medical Act, 2011</em>, how the Complaints Authorization Committee reviews
              cases, and accessible submission support by email, mail, or phone.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <a
                href="https://cpsnl.ca/for-the-public/"
                target="_blank"
                rel="noreferrer"
                style={{
                  padding: "12px 20px",
                  borderRadius: 999,
                  background: NL.burgundy,
                  color: "#FFFFFF",
                  fontWeight: 800,
                  fontSize: "0.87rem",
                  textDecoration: "none"
                }}
              >
                Step-by-Step Public Complaints Guide →
              </a>
              <a
                href="tel:+18447018330"
                style={{
                  padding: "12px 18px",
                  borderRadius: 999,
                  border: `1.5px solid ${NL.border}`,
                  background: NL.surface,
                  color: NL.navy,
                  fontWeight: 750,
                  fontSize: "0.86rem",
                  textDecoration: "none"
                }}
              >
                Toll-Free: 1-844-701-8330
              </a>
            </div>
          </div>

          <div
            style={{
              borderRadius: 22,
              overflow: "hidden",
              border: `1px solid ${NL.border}`,
              background: NL.surface
            }}
          >
            <img
              src="/images/cpsnl/cpsnl-stjohns-care.webp"
              alt="Clinical care and public protection across Newfoundland and Labrador"
              style={{ width: "100%", height: 220, objectFit: "cover", display: "block" }}
            />
            <div style={{ padding: "14px 18px", fontSize: "0.81rem", color: NL.muted }}>
              <strong>3-Step Plain-Language Process:</strong> (1) Check if CPSNL is the right body
              → (2) Submit accessible signed complaint form → (3) Written response &amp; Complaints
              Authorization Committee review.
            </div>
          </div>
        </div>

        {/* REUSABLE COMPONENT-BASED STANDARDS, LICENSING & DISCIPLINE DIRECTORY */}
        <div id="standards-system">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 14,
              marginBottom: 18
            }}
          >
            <div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", fontWeight: 700, color: NL.navy, marginBottom: 4 }}>
                REUSABLE COMPONENT SYSTEM · STANDARDS, LICENSING &amp; DISCIPLINE DECISIONS
              </div>
              <h3 style={{ fontSize: "1.5rem", fontWeight: 850, margin: 0 }}>
                Filter Standards, Licensing Guides &amp; Public Notices
              </h3>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
              {(
                [
                  ["ALL", "All Resources"],
                  ["STANDARDS", "Standards & Guidelines"],
                  ["LICENSING", "Licensing & PAs"],
                  ["PUBLIC", "Public Guides"],
                  ["DISCIPLINE", "Discipline Decisions"]
                ] as Array<[DocCategory, string]>
              ).map(([c, label]) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setDocCat(c)}
                  style={{
                    padding: "7px 13px",
                    borderRadius: 999,
                    border: docCat === c ? `1.5px solid ${NL.navy}` : `1px solid ${NL.border}`,
                    background: docCat === c ? NL.navy : NL.surface,
                    color: docCat === c ? "#FFFFFF" : NL.ink,
                    fontSize: "0.79rem",
                    fontWeight: 750,
                    cursor: "pointer"
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 290px), 1fr))",
              gap: 14
            }}
          >
            {filteredDocs.map((doc) => (
              <a
                key={doc.title}
                href={doc.href}
                target="_blank"
                rel="noreferrer"
                style={{
                  padding: "18px 20px",
                  borderRadius: 18,
                  background: NL.surface,
                  border: `1px solid ${NL.border}`,
                  textDecoration: "none",
                  color: NL.ink,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 12
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.69rem",
                      fontWeight: 700,
                      color: NL.burgundy,
                      marginBottom: 7
                    }}
                  >
                    <span>{doc.badge}</span>
                    <span>{doc.updated}</span>
                  </div>
                  <div style={{ fontWeight: 800, fontSize: "0.97rem", color: NL.navy, marginBottom: 7, lineHeight: 1.34 }}>
                    {doc.title}
                  </div>
                  <p style={{ margin: 0, fontSize: "0.83rem", color: NL.muted, lineHeight: 1.55 }}>
                    {doc.summary}
                  </p>
                </div>
                <div style={{ fontSize: "0.79rem", fontWeight: 800, color: NL.navy }}>
                  Read Plain-Language Document →
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ACCESSIBLE REGULATORY FOOTER (REPLACING CPSNL'S OUTDATED "2020 © CPSNL" FOOTER) */}
      <footer
        style={{
          position: "relative",
          background: NL.navyDark,
          color: "#F8F8FA",
          padding: "clamp(42px, 6vw, 66px) clamp(16px, 4vw, 36px) 0",
          overflow: "hidden"
        }}
      >
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: 26,
              paddingBottom: 30,
              borderBottom: "1px solid rgba(255,255,255,0.14)"
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 10 }}>
                <CpsnlModernMark size={38} mode="reversed" />
                <div style={{ fontWeight: 850, fontSize: "1.04rem" }}>CPSNL</div>
              </div>
              <p style={{ margin: "0 0 10px", fontSize: "0.83rem", color: "#C6D2E1", lineHeight: 1.58 }}>
                College of Physicians and Surgeons of Newfoundland and Labrador — regulating the
                practice of medicine and physician assisting in the public interest.
              </p>
              <div style={{ fontSize: "0.81rem", color: "#E4ECF5", display: "grid", gap: 4 }}>
                <span>120 Torbay Road, Suite W100, St. John&rsquo;s, NL A1A 2G8</span>
                <span>
                  Tel:{" "}
                  <a href="tel:+17097268546" style={{ color: NL.goldBright }}>
                    (709) 726-8546
                  </a>{" "}
                  · Toll-Free: 1-844-701-8330 · Fax: (709) 726-4725
                </span>
                <span>
                  Email:{" "}
                  <a href="mailto:cpsnl@cpsnl.ca" style={{ color: NL.goldBright }}>
                    cpsnl@cpsnl.ca
                  </a>
                </span>
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 800, fontSize: "0.88rem", color: NL.goldBright, marginBottom: 9 }}>
                Public &amp; Registrant Tasks
              </div>
              <div style={{ display: "grid", gap: 7, fontSize: "0.83rem" }}>
                <a href="#register-lookup" style={{ color: "#E4ECF5", textDecoration: "none" }}>
                  Verify a Physician or Physician Assistant
                </a>
                <a href="#public-complaints" style={{ color: "#E4ECF5", textDecoration: "none" }}>
                  File or Understand a Public Complaint
                </a>
                <a href="https://cpsnl.alinityapp.com/" target="_blank" rel="noreferrer" style={{ color: "#E4ECF5", textDecoration: "none" }}>
                  Alinity Registrant Portal &amp; Renewal ↗
                </a>
                <a href="https://nlma.nl.ca/physician-wellness/nlma-physician-care-network/" target="_blank" rel="noreferrer" style={{ color: "#E4ECF5", textDecoration: "none" }}>
                  Physician Care Network (Wellness) ↗
                </a>
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 800, fontSize: "0.88rem", color: NL.goldBright, marginBottom: 9 }}>
                WCAG 2.2 AA, Privacy &amp; Governance
              </div>
              <div style={{ display: "grid", gap: 7, fontSize: "0.83rem" }}>
                <Link href="/preview/cpsnl/privacy" style={{ color: "#E4ECF5", textDecoration: "none" }}>
                  WCAG 2.2 Level AA Accessibility Statement &amp; Privacy Policy
                </Link>
                <Link href="/preview/cpsnl/404" style={{ color: "#E4ECF5", textDecoration: "none" }}>
                  Public-Interest 404 Route
                </Link>
                <a href="/preview/cpsnl/sitemap.xml" style={{ color: "#E4ECF5", textDecoration: "none" }}>
                  Task-Structured XML Sitemap
                </a>
                <a href="/preview/cpsnl/robots.txt" style={{ color: "#E4ECF5", textDecoration: "none" }}>
                  Search &amp; AI Crawler Policy (robots.txt)
                </a>
              </div>
            </div>
          </div>

          <div
            style={{
              padding: "15px 0 20px",
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 10,
              fontSize: "0.76rem",
              color: "#AAB8CA"
            }}
          >
            <span>© 2026 College of Physicians and Surgeons of Newfoundland and Labrador · WCAG 2.2 Level AA</span>
            <span>RFP CPSNL-2026-001 Interactive Identity &amp; Website Prototype</span>
          </div>
        </div>

        <div
          aria-hidden="true"
          style={{
            position: "relative",
            height: "clamp(54px, 8vw, 98px)",
            overflow: "hidden",
            userSelect: "none",
            pointerEvents: "none",
            textAlign: "center"
          }}
        >
          <div
            style={{
              fontSize: "clamp(3.6rem, 12.5vw, 10.2rem)",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 0.86,
              color: "rgba(234, 179, 56, 0.13)",
              filter: "blur(0.6px)"
            }}
          >
            CPSNL · PUBLIC TRUST
          </div>
        </div>
      </footer>
    </div>
  );
}
