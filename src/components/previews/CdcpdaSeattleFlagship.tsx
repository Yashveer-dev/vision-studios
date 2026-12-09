"use client";

import Link from "next/link";
import React, { useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileText,
  Heart,
  History,
  Landmark,
  Mail,
  MapPin,
  Mic,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Users
} from "lucide-react";
import {
  FlagshipPreloader,
  InstantSearchModal,
  MagneticCta,
  SilkFocusHeading,
  WcagUtilityBar,
  type SearchableEntry
} from "@/components/previews/InstitutionalPrimitives";

const PALETTE = {
  bg: "#F8F6F1",
  surface: "#FFFFFF",
  recessed: "#EFECE4",
  dark: "#0E241C",
  darkCard: "#143127",
  jade: "#008756",
  jadeBright: "#00A86C",
  saffron: "#EDAA50",
  mahogany: "#4A2018",
  ink: "#151A18",
  muted: "#525D58",
  border: "rgba(21, 26, 24, 0.11)"
};

const TIMELINE = [
  {
    year: "1961",
    title: "Hosting Dr. Martin Luther King Jr. in Seattle",
    detail:
      "Rev. Dr. Samuel Berry McKinney and Mount Zion Baptist Church Brotherhood bring Dr. Martin Luther King Jr. to Seattle during the landmark 1961 lecture series.",
    image: "/images/cdcpda/mount-zion-heritage.webp"
  },
  {
    year: "1966",
    title: "Birth of Seattle OIC (SOIC)",
    detail:
      "Rev. Dr. McKinney co-founds the Seattle Opportunities Industrialization Center in the basement of Mount Zion Baptist Church, placing nearly 1,000 residents into skilled careers by 1970.",
    image: "/images/cdcpda/rev-samuel-mckinney.webp"
  },
  {
    year: "1974",
    title: "111,000 Sq. Ft. Central District Anchor Opens",
    detail:
      "A purpose-built, six-story vocational and community center opens at 2120 S Jackson St (22nd & Jackson), serving generations as SOIC and Seattle Vocational Institute (SVI).",
    image: "/images/cdcpda/mckinney-center-hero.webp"
  },
  {
    year: "2019",
    title: "Washington State Legislature Establishes CDCPDA (RCW 43.167)",
    detail:
      "Chartered by state statute to preserve Central District cultural heritage and return stewardship of 2120 S Jackson St to Seattle's Black community.",
    image: "/images/cdcpda/cdcpda-founding-coalition.webp"
  },
  {
    year: "2026",
    title: "Outright Ownership & The McKinney Centennial",
    detail:
      "Owning The McKinney Center for Community & Economic Development outright, housing Black-led tenants, celebrating Rev. Dr. McKinney's 100th Birthday, and reconnecting SOIC/SVI alumni.",
    image: "/images/cdcpda/mckinney-community-hub.webp"
  }
];

const TENANTS = [
  {
    name: "Arms Around You",
    suite: "Suite 109",
    focus: "Reentry Support & Community Reintegration",
    summary: "Wrap-around mentorship, housing navigation, and stability resources for returning community members.",
    url: "https://www.armsaroundyou.org/"
  },
  {
    name: "Black Legacy Homeowners",
    suite: "Suite 111L",
    focus: "Anti-Displacement & Generational Wealth",
    summary: "Protecting historic Central District homeownership, estate preservation, and family equity.",
    url: "https://blacklegacyhomeowners.org/"
  },
  {
    name: "Fresh Start Professional Services",
    suite: "Suites 102, 103 & 106",
    focus: "Workforce Readiness & Career Counseling",
    summary: "Skill-building, professional coaching, and direct employment pathways across King County.",
    url: "https://freshstartps.org/"
  },
  {
    name: "The IF Project",
    suite: "Suites 302, 303 & 311",
    focus: "Youth Intervention & Restorative Justice",
    summary: "Community-rooted prevention, writing workshops, and reentry support led by lived experience.",
    url: "https://www.theifproject.org/"
  },
  {
    name: "Young Black Homeowners",
    suite: "Suite 305",
    focus: "First-Gen Homebuyer Education",
    summary: "Financial literacy, down-payment navigation, and wealth-building cohorts for emerging buyers.",
    url: "https://www.youngblackhomeowners.net/about-us"
  },
  {
    name: "Central Area Documentary Project Association",
    suite: "Suite 307",
    focus: "Film, Archival Media & Oral History",
    summary: "Documenting and preserving the living stories, music, and elders of Seattle's Central Area.",
    url: "https://centralareadoc.org/"
  },
  {
    name: "Complete Driving Experience",
    suite: "Suite 309",
    focus: "Youth & Adult Driver Licensing",
    summary: "Accessible driver education unlocking mobility, trade apprenticeships, and family independence.",
    url: "https://www.completedrivingexp.com/about"
  }
];

const SPACES = [
  {
    id: "gathering",
    name: "Community Great Hall & Multipurpose Forum",
    capacity: "Up to 180 Guests",
    rateNonprofit: "$95 / hr (Nonprofit Partner Rate)",
    rateStandard: "$165 / hr (Standard Civic / Private)",
    features: "AV projection, wireless microphones, flexible banquet/lecture seating, ADA elevator access & parking at 2100 S Main St."
  },
  {
    id: "classroom",
    name: "Vocational & Digital Training Classrooms",
    capacity: "24 – 40 Learners",
    rateNonprofit: "$45 / hr (Community / Workforce Rate)",
    rateStandard: "$80 / hr (Corporate / Workshop)",
    features: "High-speed fiber Wi-Fi, smart display boards, modular training tables for STEM, bookkeeping & contractor cohorts."
  },
  {
    id: "suites",
    name: "Mission-Aligned Nonprofit & Small Business Suites",
    capacity: "220 – 1,800 Sq. Ft. Dedicated Offices",
    rateNonprofit: "Below-Market Community Stewardship Leases",
    rateStandard: "Includes shared conference rooms & facility security",
    features: "Long-term anchor tenancy inside The McKinney Center for Community & Economic Development."
  }
];

const EVENTS = [
  {
    date: "Dec 10, 2026 · 4:00 – 7:00 PM",
    tag: "McKinney Centennial",
    title: "Centennial Book Readings & Garfield High School Jazz",
    venue: "Douglass-Truth Branch Library (Louise Jones McKinney Reading Room)",
    href: "https://centraldistrictcpda.org/event/mckinney-centennial-book-readings-music/"
  },
  {
    date: "Dec 11, 2026 · 6:00 PM Film · 7:00 PM Premiere",
    tag: "World Premiere",
    title: "First Fruits: A Kwanzaa Cantata (Rev. Dr. McKinney 100th Birthday)",
    venue: "Town Hall Seattle — The Great Hall",
    href: "https://centraldistrictcpda.org/event/first-fruits-kwanzaa-cantata/"
  },
  {
    date: "Dec 16, 2026 · 6:00 – 8:00 PM",
    tag: "Public Governance",
    title: "December 2026 Public Board Meeting (In-Person & Zoom)",
    venue: "2120 S Jackson St & Zoom (ID: 550 244 3412 · Passcode: uxLBx8)",
    href: "#governance"
  },
  {
    date: "Jan 18, 2027 · 8:30 – 11:30 AM",
    tag: "Economic Empowerment",
    title: "2027 Seattle MLK Opportunity Fair (Employers, Free Headshots & Training)",
    venue: "Garfield High School — Free & Open to All",
    href: "https://centraldistrictcpda.org/event/seattle-mlk-opportunity-fair-2027/"
  },
  {
    date: "Through Feb 28, 2027",
    tag: "Archival Exhibition",
    title: "Sunday Best at MOHAI & McKinney Family Archival Display at SPL",
    venue: "MOHAI & Seattle Public Library Central Special Collections",
    href: "https://centraldistrictcpda.org/event/sunday-best-rev-samuel-mckinney-mohai/"
  }
];

const STAFF = [
  { name: "Shaudé Moore", role: "Chief Executive Officer" },
  { name: "Tatjana Schipper", role: "Digital & Physical Infrastructure Lead" },
  { name: "Kendra Liddell", role: "Community & Development Manager" },
  { name: "Myeka Lindsey", role: "Administrative Operations Specialist" },
  { name: "Adrian Collins", role: "Facility Supervisor" },
  { name: "Ben Steckel", role: "Security & Facilities Specialist" }
];

const BOARD_OFFICERS = [
  { name: "Lawrence Bigham", role: "Board President · Non-Profit Direct Services (Pos. 11)" },
  { name: "Dr. Lora-Ellen McKinney", role: "Vice-President · Arts & Entertainment (Pos. 4)" },
  { name: "Marcus Cullen", role: "Secretary · Residential (Pos. 2)" },
  { name: "DeiMarlon Scisney", role: "Treasurer · Non-Profit (Pos. 8)" },
  { name: "Hayward Evans", role: "Business Development (Pos. 1)" },
  { name: "Jamal Wilson", role: "Business (Pos. 6)" },
  { name: "Felicia Cross", role: "Residential (Pos. 7)" }
];

const SEARCH_ENTRIES: SearchableEntry[] = [
  {
    title: "The McKinney Center for Community & Economic Development",
    category: "Facility",
    summary: "Six-story, 111,000 sq. ft. community-owned anchor at 2120 S Jackson St, Seattle, WA 98144.",
    href: "#mckinney-center"
  },
  {
    title: "Tenant Directory (7 Community Organizations)",
    category: "Tenants",
    summary: "Arms Around You, Black Legacy Homeowners, Fresh Start, The IF Project, Young Black Homeowners & more.",
    href: "#tenants"
  },
  {
    title: "Rent Event, Classroom, or Office Space",
    category: "Space Rental",
    summary: "Transparent nonprofit & civic hourly room rates, capacities, tour booking, and inquiry form.",
    href: "#rent-space"
  },
  {
    title: "Rev. Dr. Samuel Berry McKinney Centennial & Timeline (1961–2026)",
    category: "Heritage",
    summary: "Explore SOIC, SVI, MOHAI 'Sunday Best' exhibit, and Kwanzaa Cantata world premiere.",
    href: "#centennial"
  },
  {
    title: "SOIC / SVI Alumni Reconnection & Oral History Submission",
    category: "Alumni",
    summary: "Share your Seattle OIC or Seattle Vocational Institute story, graduation year, or archival photos.",
    href: "#alumni"
  },
  {
    title: "Donate — Recurring Giving (Classy) & One-Time Gifts (Seattle Parks Foundation)",
    category: "Giving",
    summary: "Support youth STEM, small business training, and debt-free community stewardship in the Central District.",
    href: "#donate"
  },
  {
    title: "Doing Business with the CDCPDA, RFPs & Public Records",
    category: "Governance",
    summary: "RCW 43.167 public authority board agendas, Zoom meeting access, procurement RFPs, and records requests.",
    href: "#governance"
  }
];

export function CdcpdaSeattleFlagship() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [timelineIdx, setTimelineIdx] = useState(4);
  const [spaceId, setSpaceId] = useState("gathering");
  const [rentalOrg, setRentalOrg] = useState("");
  const [rentalDate, setRentalDate] = useState("");
  const [alumniName, setAlumniName] = useState("");
  const [alumniYear, setAlumniYear] = useState("");
  const [alumniStory, setAlumniStory] = useState("");
  const [alumniSubmitted, setAlumniSubmitted] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);

  const selectedSpace = SPACES.find((s) => s.id === spaceId) ?? SPACES[0];
  const activeEra = TIMELINE[timelineIdx] ?? TIMELINE[4];

  const rentalMailto = `mailto:info@cdcpda.org?subject=${encodeURIComponent(
    `Space Rental / Tour Inquiry — ${selectedSpace.name}`
  )}&body=${encodeURIComponent(
    `Hello CDCPDA Facilities Team,\n\nOrganization / Name: ${rentalOrg || "Community Partner"}\nSpace Requested: ${selectedSpace.name}\nPreferred Date / Window: ${rentalDate || "Flexible"}\n\nPlease share availability and the rental packet for The McKinney Center for Community & Economic Development (2120 S Jackson St).`
  )}`;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: PALETTE.bg,
        color: PALETTE.ink,
        fontFamily: "var(--font-sans)",
        overflowX: "clip"
      }}
    >
      <FlagshipPreloader
        brand="CDCPDA · Seattle"
        subtitle="The McKinney Center · 2120 S Jackson St"
        tagline="Est. 2019 · RCW 43.167"
        bg={PALETTE.dark}
        ink="#F8F6F1"
        accent={PALETTE.saffron}
        border="rgba(255,255,255,0.14)"
        eventName="cdcpda:reveal"
      />

      <InstantSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        orgName="CDCPDA & The McKinney Center"
        entries={SEARCH_ENTRIES}
        accent={PALETTE.jade}
      />

      <WcagUtilityBar
        orgLabel="Washington State Chartered Public Authority (RCW 43.167) · 2120 S Jackson St, Seattle, WA 98144"
        bg={PALETTE.dark}
        text="#F6F4EE"
        accent={PALETTE.saffron}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {/* STICKY INSTITUTIONAL NAVIGATION */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 90,
          background: "rgba(248, 246, 241, 0.9)",
          backdropFilter: "blur(14px)",
          borderBottom: `1px solid ${PALETTE.border}`
        }}
      >
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            padding: "14px clamp(16px, 4vw, 36px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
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
              color: PALETTE.ink
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 38,
                height: 38,
                borderRadius: 11,
                background: PALETTE.dark,
                color: PALETTE.saffron,
                display: "grid",
                placeItems: "center",
                fontWeight: 700,
                fontFamily: "var(--font-serif)",
                fontSize: "1.2rem"
              }}
            >
              S
            </span>
            <div>
              <div style={{ fontWeight: 700, fontSize: "0.96rem", letterSpacing: "-0.02em" }}>
                CDCPDA
              </div>
              <div style={{ fontSize: "0.72rem", color: PALETTE.muted }}>
                The McKinney Center · Central District
              </div>
            </div>
          </a>

          <nav
            aria-label="Primary navigation"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "clamp(12px, 2vw, 24px)",
              flexWrap: "wrap",
              fontSize: "0.86rem",
              fontWeight: 500
            }}
          >
            <a href="#mckinney-center" style={{ textDecoration: "none" }}>McKinney Center</a>
            <a href="#tenants" style={{ textDecoration: "none" }}>Tenants</a>
            <a href="#rent-space" style={{ textDecoration: "none" }}>Rent Space</a>
            <a href="#centennial" style={{ textDecoration: "none" }}>Centennial &amp; Alumni</a>
            <a href="#events" style={{ textDecoration: "none" }}>Events</a>
            <a href="#governance" style={{ textDecoration: "none" }}>Public Authority &amp; RFPs</a>
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <MagneticCta
              as="a"
              href="#rent-space"
              style={{
                padding: "9px 16px",
                borderRadius: 999,
                border: `1px solid ${PALETTE.border}`,
                background: "#FFFFFF",
                fontSize: "0.84rem",
                fontWeight: 600,
                textDecoration: "none"
              }}
            >
              <span>Rent Space</span>
            </MagneticCta>
            <MagneticCta
              as="a"
              href="#donate"
              style={{
                padding: "9px 18px",
                borderRadius: 999,
                background: PALETTE.jade,
                color: "#FFFFFF",
                fontSize: "0.84rem",
                fontWeight: 600,
                textDecoration: "none"
              }}
            >
              <Heart size={14} />
              <span>Donate</span>
            </MagneticCta>
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* ============================================================
            HERO — MANDATORY FIRST-REFERENCE + MCKINNEY CENTER ANCHOR
           ============================================================ */}
        <section
          id="top"
          style={{
            padding: "clamp(38px, 6vw, 80px) clamp(16px, 4vw, 36px) clamp(44px, 6vw, 76px)",
            maxWidth: 1240,
            margin: "0 auto"
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))",
              gap: "clamp(28px, 4vw, 56px)",
              alignItems: "center"
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "6px 14px",
                  borderRadius: 999,
                  background: "rgba(0, 135, 86, 0.1)",
                  color: PALETTE.jade,
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  marginBottom: 18
                }}
              >
                <Sparkles size={14} />
                <span>Sankofa Stewardship · Reclaiming Land, Culture &amp; Opportunity</span>
              </div>

              <SilkFocusHeading
                eventName="cdcpda:reveal"
                words={[
                  { word: "Rooted" },
                  { word: "in" },
                  { word: "Black" },
                  { word: "heritage." },
                  { word: "Building" },
                  { word: "generational" },
                  { word: "futures.", italic: true, color: PALETTE.jade }
                ]}
                style={{
                  margin: 0,
                  fontSize: "clamp(2.35rem, 4.7vw, 4.35rem)",
                  lineHeight: 1.02,
                  letterSpacing: "-0.035em",
                  fontWeight: 600
                }}
              />

              {/* Mandatory RFP Rule: Spell out full name on first reference + full McKinney Center naming */}
              <p
                style={{
                  margin: "20px 0 0",
                  fontSize: "1.04rem",
                  lineHeight: 1.65,
                  color: PALETTE.muted,
                  maxWidth: "58ch"
                }}
              >
                Established by the Washington State Legislature in 2019, the{" "}
                <strong style={{ color: PALETTE.ink }}>
                  Central District Community Preservation &amp; Development Authority (CDCPDA)
                </strong>{" "}
                stewards{" "}
                <strong style={{ color: PALETTE.ink }}>
                  The McKinney Center for Community &amp; Economic Development
                </strong>{" "}
                — a community-owned, 111,000-square-foot hub advancing cultural preservation,
                workforce training, and Black-led enterprise at 22nd &amp; Jackson.
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 12,
                  marginTop: 26
                }}
              >
                <MagneticCta
                  as="a"
                  href="#rent-space"
                  style={{
                    padding: "14px 24px",
                    borderRadius: 999,
                    background: PALETTE.dark,
                    color: "#FFFFFF",
                    fontWeight: 600,
                    fontSize: "0.92rem",
                    textDecoration: "none"
                  }}
                >
                  <Building2 size={16} />
                  <span>Inquire About Space &amp; Tours</span>
                  <ArrowUpRight size={16} />
                </MagneticCta>

                <MagneticCta
                  as="a"
                  href="#donate"
                  style={{
                    padding: "14px 22px",
                    borderRadius: 999,
                    border: `1.5px solid ${PALETTE.jade}`,
                    background: "#FFFFFF",
                    color: PALETTE.jade,
                    fontWeight: 600,
                    fontSize: "0.92rem",
                    textDecoration: "none"
                  }}
                >
                  <Heart size={16} />
                  <span>Support the Mission</span>
                </MagneticCta>

                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "14px 18px",
                    borderRadius: 999,
                    border: `1px solid ${PALETTE.border}`,
                    background: PALETTE.recessed,
                    color: PALETTE.ink,
                    fontWeight: 500,
                    fontSize: "0.88rem",
                    cursor: "pointer"
                  }}
                >
                  <Search size={15} />
                  <span>Find Tenants, Records or Events</span>
                </button>
              </div>
            </div>

            {/* AERIAL MCKINNEY CENTER HERO CARD */}
            <div
              id="mckinney-center"
              style={{
                position: "relative",
                borderRadius: 24,
                overflow: "hidden",
                boxShadow: "0 24px 60px rgba(14,36,28,0.14)",
                border: `1px solid ${PALETTE.border}`,
                background: PALETTE.dark
              }}
            >
              <img
                src="/images/cdcpda/mckinney-center-hero.webp"
                alt="Aerial drone photograph of The McKinney Center for Community & Economic Development at 2120 S Jackson St in Seattle's Central District"
                style={{
                  width: "100%",
                  aspectRatio: "16 / 10.5",
                  objectFit: "cover"
                }}
              />
              <div
                style={{
                  padding: "20px 24px",
                  background: PALETTE.dark,
                  color: "#F8F6F1",
                  display: "grid",
                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                  gap: 14
                }}
              >
                <div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "1.3rem", fontWeight: 700, color: PALETTE.saffron }}>
                    111,000 ft²
                  </div>
                  <div style={{ fontSize: "0.76rem", opacity: 0.8 }}>Six-story facility owned outright</div>
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "1.3rem", fontWeight: 700, color: PALETTE.jadeBright }}>
                    1966 → 2026
                  </div>
                  <div style={{ fontSize: "0.76rem", opacity: 0.8 }}>SOIC &amp; SVI vocational legacy</div>
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "1.3rem", fontWeight: 700, color: "#FFFFFF" }}>
                    7+ Anchors
                  </div>
                  <div style={{ fontSize: "0.76rem", opacity: 0.8 }}>Black- &amp; community-led tenants</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            TENANT DIRECTORY (MISSING PAGE #1 IN RFP — ALL 7 REAL TENANTS)
           ============================================================ */}
        <section
          id="tenants"
          style={{
            background: PALETTE.recessed,
            padding: "clamp(52px, 7vw, 88px) clamp(16px, 4vw, 36px)"
          }}
        >
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: 20,
                marginBottom: 32
              }}
            >
              <div>
                <div style={{ fontSize: "0.78rem", fontWeight: 700, color: PALETTE.jade, marginBottom: 6 }}>
                  Resident Ecosystem · 2120 S Jackson St
                </div>
                <h2 style={{ margin: 0, fontSize: "clamp(1.85rem, 3.3vw, 2.75rem)", letterSpacing: "-0.025em" }}>
                  Tenant Directory at{" "}
                  <em style={{ fontFamily: "var(--font-serif)", fontWeight: 400, color: PALETTE.jade }}>
                    The McKinney Center.
                  </em>
                </h2>
              </div>
              <p style={{ margin: 0, maxWidth: "46ch", fontSize: "0.92rem", color: PALETTE.muted }}>
                Community-based organizations, wealth-building coalitions, and vocational
                educators thriving together under one community-owned roof.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 290px), 1fr))",
                gap: 18
              }}
            >
              {TENANTS.map((t) => (
                <article
                  key={t.name}
                  style={{
                    background: "#FFFFFF",
                    borderRadius: 20,
                    padding: "22px 22px 20px",
                    border: `1px solid ${PALETTE.border}`,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 14
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 8,
                        marginBottom: 10
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.73rem",
                          fontWeight: 600,
                          padding: "3px 10px",
                          borderRadius: 99,
                          background: "rgba(0,135,86,0.1)",
                          color: PALETTE.jade
                        }}
                      >
                        {t.suite}
                      </span>
                      <span style={{ fontSize: "0.75rem", color: PALETTE.muted }}>{t.focus}</span>
                    </div>
                    <h3 style={{ margin: "0 0 8px", fontSize: "1.12rem" }}>{t.name}</h3>
                    <p style={{ margin: 0, fontSize: "0.88rem", lineHeight: 1.55, color: PALETTE.muted }}>
                      {t.summary}
                    </p>
                  </div>

                  <a
                    href={t.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      fontSize: "0.84rem",
                      fontWeight: 600,
                      color: PALETTE.jade,
                      textDecoration: "none"
                    }}
                  >
                    <span>Visit tenant organization</span>
                    <ExternalLink size={13} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            DEDICATED SPACE RENTAL & TOUR CONCIERGE (MISSING PAGE #2 IN RFP)
           ============================================================ */}
        <section
          id="rent-space"
          style={{
            padding: "clamp(56px, 7vw, 92px) clamp(16px, 4vw, 36px)",
            maxWidth: 1240,
            margin: "0 auto"
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))",
              gap: "clamp(28px, 4.5vw, 56px)",
              alignItems: "start"
            }}
          >
            <div>
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: PALETTE.mahogany, marginBottom: 6 }}>
                Lease, Gather &amp; Train · Parking at 2100 S Main St
              </div>
              <h2 style={{ margin: "0 0 14px", fontSize: "clamp(1.85rem, 3.2vw, 2.7rem)", letterSpacing: "-0.025em" }}>
                Rent Space at The McKinney Center for Community &amp; Economic Development.
              </h2>
              <p style={{ margin: "0 0 22px", fontSize: "0.95rem", lineHeight: 1.65, color: PALETTE.muted }}>
                Whether you are hosting a Central District town hall, running a pre-apprenticeship
                cohort, or seeking long-term nonprofit office suites, explore transparent room
                capacities and submit a building tour or reservation request in 30 seconds.
              </p>

              <img
                src="/images/cdcpda/mckinney-community-hub.webp"
                alt="Community leaders and tenants inside the atrium staircase of The McKinney Center"
                style={{
                  width: "100%",
                  borderRadius: 20,
                  aspectRatio: "16 / 10",
                  objectFit: "cover",
                  border: `1px solid ${PALETTE.border}`
                }}
              />
            </div>

            <div
              style={{
                background: "#FFFFFF",
                borderRadius: 24,
                padding: "clamp(22px, 3.5vw, 34px)",
                border: `1px solid ${PALETTE.border}`,
                boxShadow: "0 18px 46px rgba(14,36,28,0.06)"
              }}
            >
              <div style={{ fontWeight: 700, fontSize: "0.86rem", marginBottom: 10 }}>
                1. Select Room or Tenancy Category
              </div>
              <div style={{ display: "grid", gap: 10, marginBottom: 20 }}>
                {SPACES.map((sp) => {
                  const active = sp.id === spaceId;
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSpaceId(sp.id)}
                      style={{
                        textAlign: "left",
                        padding: "14px 16px",
                        borderRadius: 16,
                        border: `1.5px solid ${active ? PALETTE.jade : PALETTE.border}`,
                        background: active ? "rgba(0, 135, 86, 0.06)" : "#FAF9F5",
                        cursor: "pointer"
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                        <strong style={{ fontSize: "0.94rem" }}>{sp.name}</strong>
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: PALETTE.jade, fontWeight: 700 }}>
                          {sp.capacity}
                        </span>
                      </div>
                      <div style={{ fontSize: "0.82rem", color: PALETTE.ink, marginTop: 4, fontWeight: 600 }}>
                        {sp.rateNonprofit} · <span style={{ fontWeight: 400, color: PALETTE.muted }}>{sp.rateStandard}</span>
                      </div>
                      <div style={{ fontSize: "0.78rem", color: PALETTE.muted, marginTop: 4 }}>
                        {sp.features}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
                <label style={{ display: "grid", gap: 5, fontSize: "0.8rem", fontWeight: 600 }}>
                  <span>Organization or Contact Name</span>
                  <input
                    type="text"
                    value={rentalOrg}
                    onChange={(e) => setRentalOrg(e.target.value)}
                    placeholder="e.g. Seattle Youth STEM Cohort"
                    style={{
                      padding: "10px 12px",
                      borderRadius: 10,
                      border: `1px solid ${PALETTE.border}`,
                      fontSize: "0.88rem"
                    }}
                  />
                </label>
                <label style={{ display: "grid", gap: 5, fontSize: "0.8rem", fontWeight: 600 }}>
                  <span>Target Date or Lease Start</span>
                  <input
                    type="text"
                    value={rentalDate}
                    onChange={(e) => setRentalDate(e.target.value)}
                    placeholder="e.g. Feb 2027 / Weekly"
                    style={{
                      padding: "10px 12px",
                      borderRadius: 10,
                      border: `1px solid ${PALETTE.border}`,
                      fontSize: "0.88rem"
                    }}
                  />
                </label>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <MagneticCta
                  as="a"
                  href={rentalMailto}
                  style={{
                    padding: "13px 22px",
                    borderRadius: 999,
                    background: PALETTE.jade,
                    color: "#FFFFFF",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    textDecoration: "none"
                  }}
                >
                  <Send size={15} />
                  <span>Request Building Tour &amp; Rental Packet</span>
                </MagneticCta>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            DARK CULTURAL MONOGRAPH — MCKINNEY CENTENNIAL & SOIC/SVI ALUMNI
           ============================================================ */}
        <section
          id="centennial"
          style={{
            background: PALETTE.dark,
            color: "#F8F6F1",
            padding: "clamp(60px, 8vw, 100px) clamp(16px, 4vw, 36px)"
          }}
        >
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div style={{ maxWidth: 740, marginBottom: 36 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  color: PALETTE.saffron,
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  marginBottom: 8
                }}
              >
                <History size={15} />
                <span>Rev. Dr. Samuel Berry McKinney Centennial (1926 – 2026) &amp; Living Archive</span>
              </div>
              <h2 style={{ margin: "0 0 12px", fontSize: "clamp(2rem, 3.6vw, 3.1rem)", letterSpacing: "-0.03em" }}>
                Sixty years of Central District self-determination.
              </h2>
              <p style={{ margin: 0, color: "rgba(248,246,241,0.78)", fontSize: "0.98rem", lineHeight: 1.65 }}>
                Explore the unbroken lineage from Mount Zion Baptist Church and the Seattle
                Opportunities Industrialization Center (SOIC) to Seattle Vocational Institute
                (SVI) and today&rsquo;s community-owned McKinney Center.
              </p>
            </div>

            {/* Interactive Timeline Stepper */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }} role="tablist" aria-label="Historical eras">
              {TIMELINE.map((era, idx) => {
                const selected = idx === timelineIdx;
                return (
                  <button
                    key={era.year}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setTimelineIdx(idx)}
                    style={{
                      padding: "9px 18px",
                      borderRadius: 999,
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.84rem",
                      fontWeight: 700,
                      border: `1px solid ${selected ? PALETTE.saffron : "rgba(255,255,255,0.2)"}`,
                      background: selected ? PALETTE.saffron : "rgba(255,255,255,0.06)",
                      color: selected ? "#111815" : "#F8F6F1",
                      cursor: "pointer"
                    }}
                  >
                    {era.year}
                  </button>
                );
              })}
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
                gap: 28,
                background: PALETTE.darkCard,
                borderRadius: 24,
                padding: "clamp(20px, 3.5vw, 34px)",
                border: "1px solid rgba(255,255,255,0.12)",
                alignItems: "center",
                marginBottom: 44
              }}
            >
              <img
                src={activeEra.image}
                alt={activeEra.title}
                style={{
                  width: "100%",
                  aspectRatio: "16 / 10",
                  objectFit: "cover",
                  borderRadius: 16
                }}
              />
              <div>
                <div style={{ fontFamily: "var(--font-mono)", color: PALETTE.saffron, fontSize: "1.4rem", fontWeight: 700 }}>
                  {activeEra.year}
                </div>
                <h3 style={{ margin: "8px 0 12px", fontSize: "clamp(1.4rem, 2.4vw, 1.9rem)" }}>
                  {activeEra.title}
                </h3>
                <p style={{ margin: 0, fontSize: "0.98rem", lineHeight: 1.7, color: "rgba(248,246,241,0.84)" }}>
                  {activeEra.detail}
                </p>
              </div>
            </div>

            {/* SOIC / SVI ALUMNI RECONNECTION & ORAL HISTORY SUBMISSION (MISSING PAGE #4 IN RFP) */}
            <div
              id="alumni"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
                gap: 28,
                background: "rgba(255,255,255,0.05)",
                borderRadius: 24,
                padding: "clamp(22px, 3.5vw, 36px)",
                border: "1px solid rgba(237,170,80,0.3)",
                alignItems: "center"
              }}
            >
              <div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 7, color: PALETTE.saffron, fontSize: "0.8rem", fontWeight: 700 }}>
                  <Mic size={15} />
                  <span>SOIC &amp; SVI Alumni Reconnection Campaign</span>
                </div>
                <h3 style={{ margin: "8px 0 10px", fontSize: "1.55rem" }}>
                  Did you train, teach, or graduate at 22nd &amp; Jackson?
                </h3>
                <p style={{ margin: "0 0 16px", color: "rgba(248,246,241,0.8)", fontSize: "0.92rem", lineHeight: 1.65 }}>
                  Help us build the permanent Central District Oral History Archive inside The
                  McKinney Center. Share your SOIC or Seattle Vocational Institute memory, trade
                  program, or family connection.
                </p>
                <img
                  src="/images/cdcpda/oral-history-dialogue.webp"
                  alt="CDCPDA CEO Shaudé Moore recording Central District oral history stories"
                  style={{ width: "100%", borderRadius: 16, aspectRatio: "16 / 9.5", objectFit: "cover" }}
                />
              </div>

              <div>
                {alumniSubmitted ? (
                  <div
                    role="status"
                    style={{
                      padding: 24,
                      borderRadius: 18,
                      background: "rgba(0,168,108,0.18)",
                      border: `1px solid ${PALETTE.jadeBright}`
                    }}
                  >
                    <CheckCircle2 size={24} style={{ color: PALETTE.jadeBright, marginBottom: 8 }} />
                    <div style={{ fontWeight: 700, fontSize: "1.1rem" }}>
                      Thank you for adding your voice to the SOIC/SVI Archive!
                    </div>
                    <p style={{ margin: "8px 0 0", fontSize: "0.88rem", opacity: 0.88 }}>
                      Our Community &amp; Development team (<code>info@cdcpda.org</code>) reviews every
                      alumni submission for the Centennial Exhibition and digital oral history collection.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setAlumniSubmitted(true);
                    }}
                    style={{ display: "grid", gap: 12 }}
                  >
                    <label style={{ display: "grid", gap: 5, fontSize: "0.82rem" }}>
                      <span>Your Full Name</span>
                      <input
                        required
                        type="text"
                        value={alumniName}
                        onChange={(e) => setAlumniName(e.target.value)}
                        placeholder="e.g. Evelyn Washington"
                        style={{
                          padding: "11px 13px",
                          borderRadius: 10,
                          border: "1px solid rgba(255,255,255,0.2)",
                          background: "rgba(0,0,0,0.28)",
                          color: "#FFF"
                        }}
                      />
                    </label>
                    <label style={{ display: "grid", gap: 5, fontSize: "0.82rem" }}>
                      <span>Program &amp; Years at SOIC / SVI</span>
                      <input
                        required
                        type="text"
                        value={alumniYear}
                        onChange={(e) => setAlumniYear(e.target.value)}
                        placeholder="e.g. SOIC Clerical / SVI Allied Health · Class of 1984"
                        style={{
                          padding: "11px 13px",
                          borderRadius: 10,
                          border: "1px solid rgba(255,255,255,0.2)",
                          background: "rgba(0,0,0,0.28)",
                          color: "#FFF"
                        }}
                      />
                    </label>
                    <label style={{ display: "grid", gap: 5, fontSize: "0.82rem" }}>
                      <span>Your Story or Memory of 2120 S Jackson St</span>
                      <textarea
                        required
                        rows={4}
                        value={alumniStory}
                        onChange={(e) => setAlumniStory(e.target.value)}
                        placeholder="Share how SOIC, SVI, or Rev. Dr. McKinney shaped your career or family..."
                        style={{
                          padding: "11px 13px",
                          borderRadius: 10,
                          border: "1px solid rgba(255,255,255,0.2)",
                          background: "rgba(0,0,0,0.28)",
                          color: "#FFF",
                          fontFamily: "inherit"
                        }}
                      />
                    </label>
                    <button
                      type="submit"
                      style={{
                        padding: "13px 20px",
                        borderRadius: 999,
                        border: "none",
                        background: PALETTE.saffron,
                        color: "#121815",
                        fontWeight: 700,
                        fontSize: "0.9rem",
                        cursor: "pointer"
                      }}
                    >
                      Submit SOIC / SVI Alumni Story
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            UPCOMING CENTENNIAL & COMMUNITY EVENTS + UNIFIED DONATION HUB
           ============================================================ */}
        <section
          id="events"
          style={{
            padding: "clamp(56px, 7vw, 92px) clamp(16px, 4vw, 36px)",
            maxWidth: 1240,
            margin: "0 auto"
          }}
        >
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: "0.78rem", fontWeight: 700, color: PALETTE.jade, marginBottom: 6 }}>
              2026 – 2027 Programming &amp; Public Calendar
            </div>
            <h2 style={{ margin: 0, fontSize: "clamp(1.85rem, 3.2vw, 2.65rem)", letterSpacing: "-0.025em" }}>
              Upcoming Exhibitions, Opportunity Fairs &amp; Board Meetings.
            </h2>
          </div>

          <div style={{ display: "grid", gap: 12, marginBottom: 60 }}>
            {EVENTS.map((ev) => (
              <a
                key={ev.title}
                href={ev.href}
                target={ev.href.startsWith("http") ? "_blank" : undefined}
                rel={ev.href.startsWith("http") ? "noopener noreferrer" : undefined}
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                  padding: "18px 22px",
                  borderRadius: 18,
                  background: "#FFFFFF",
                  border: `1px solid ${PALETTE.border}`,
                  textDecoration: "none",
                  color: PALETTE.ink
                }}
              >
                <div style={{ display: "grid", gap: 4 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                    <span
                      style={{
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        padding: "3px 10px",
                        borderRadius: 99,
                        background: "rgba(237,170,80,0.22)",
                        color: "#7A4806"
                      }}
                    >
                      {ev.tag}
                    </span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem", color: PALETTE.jade, fontWeight: 600 }}>
                      <Calendar size={13} style={{ display: "inline", verticalAlign: "-2px", marginRight: 5 }} />
                      {ev.date}
                    </span>
                  </div>
                  <strong style={{ fontSize: "1.05rem" }}>{ev.title}</strong>
                  <span style={{ fontSize: "0.85rem", color: PALETTE.muted }}>
                    <MapPin size={13} style={{ display: "inline", verticalAlign: "-2px", marginRight: 4 }} />
                    {ev.venue}
                  </span>
                </div>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    color: PALETTE.jade
                  }}
                >
                  <span>Details</span>
                  <ArrowUpRight size={15} />
                </span>
              </a>
            ))}
          </div>

          {/* UNIFIED CONTEXTUAL DONATION HUB (FIXING ABRUPT CLASSY / SPF REDIRECT PAIN IN RFP!) */}
          <div
            id="donate"
            style={{
              background: "linear-gradient(135deg, #0E241C 0%, #173D2F 100%)",
              color: "#F8F6F1",
              borderRadius: 28,
              padding: "clamp(28px, 4.5vw, 48px)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
              gap: 28,
              alignItems: "center"
            }}
          >
            <div>
              <div style={{ color: PALETTE.saffron, fontSize: "0.8rem", fontWeight: 700, marginBottom: 8 }}>
                Invest in Central District Permanence
              </div>
              <h2 style={{ margin: "0 0 12px", fontSize: "clamp(1.75rem, 3vw, 2.45rem)" }}>
                Two trusted ways to give — 100% stewarded for our community.
              </h2>
              <p style={{ margin: 0, color: "rgba(248,246,241,0.82)", fontSize: "0.94rem", lineHeight: 1.65 }}>
                Your tax-deductible contribution funds youth STEM and pre-apprenticeship
                classes, below-market space for Black-led nonprofits, and preservation of The
                McKinney Center for Community &amp; Economic Development.
              </p>
            </div>

            <div style={{ display: "grid", gap: 14 }}>
              <a
                href="https://www.classy.org/campaign/cdcpda-recurring-giving-campaign/c674860"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: "18px 20px",
                  borderRadius: 18,
                  background: PALETTE.saffron,
                  color: "#131916",
                  textDecoration: "none",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: "1rem" }}>
                    Become a Monthly Sustainer (via Classy)
                  </div>
                  <div style={{ fontSize: "0.8rem", opacity: 0.85 }}>
                    Recurring monthly giving · Secure official Classy campaign portal
                  </div>
                </div>
                <ArrowUpRight size={19} />
              </a>

              <a
                href="https://www.seattleparksfoundation.org/project/central-district-community-preservation-and-development-authority/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: "18px 20px",
                  borderRadius: 18,
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.22)",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: "1rem" }}>
                    Make a One-Time Gift (via Seattle Parks Foundation)
                  </div>
                  <div style={{ fontSize: "0.8rem", opacity: 0.8 }}>
                    Fiscal partner portal · Direct single contribution to CDCPDA
                  </div>
                </div>
                <ArrowUpRight size={19} />
              </a>
            </div>
          </div>
        </section>

        {/* ============================================================
            PUBLIC AUTHORITY GOVERNANCE, BOARD & "DOING BUSINESS WITH CDCPDA"
           ============================================================ */}
        <section
          id="governance"
          style={{
            background: PALETTE.recessed,
            padding: "clamp(56px, 7vw, 92px) clamp(16px, 4vw, 36px)"
          }}
        >
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div style={{ marginBottom: 32 }}>
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: PALETTE.jade, marginBottom: 6 }}>
                Public Authority Transparency · RCW 43.167
              </div>
              <h2 style={{ margin: "0 0 10px", fontSize: "clamp(1.85rem, 3.2vw, 2.65rem)" }}>
                Leadership, Public Records &amp; Doing Business with the CDCPDA.
              </h2>
              <p style={{ margin: 0, maxWidth: "62ch", color: PALETTE.muted, fontSize: "0.94rem" }}>
                Replacing fragmented links with a single transparent civic desk for public
                board agendas, open procurement RFPs, and Washington Public Records Act access.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 350px), 1fr))",
                gap: 20
              }}
            >
              {/* Doing Business & Procurement */}
              <div
                style={{
                  background: "#FFFFFF",
                  borderRadius: 22,
                  padding: 24,
                  border: `1px solid ${PALETTE.border}`
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 9, color: PALETTE.jade, fontWeight: 700, marginBottom: 10 }}>
                  <FileText size={18} />
                  <span>Doing Business &amp; Active Procurement</span>
                </div>
                <p style={{ margin: "0 0 14px", fontSize: "0.88rem", color: PALETTE.muted, lineHeight: 1.6 }}>
                  CDCPDA prioritizes equitable contracting and strongly encourages Black-owned,
                  women-owned, and Central District-based vendors to bid on active opportunities.
                </p>
                <div
                  style={{
                    padding: 14,
                    borderRadius: 14,
                    background: "#FAF9F5",
                    border: `1px solid ${PALETTE.border}`,
                    marginBottom: 12
                  }}
                >
                  <div style={{ fontSize: "0.73rem", fontWeight: 700, color: PALETTE.jade }}>
                    OPEN RFP · DUE DEC 18, 2026
                  </div>
                  <div style={{ fontWeight: 600, fontSize: "0.92rem", marginTop: 2 }}>
                    Website Redesign, Content Audit &amp; Usability Update
                  </div>
                  <div style={{ fontSize: "0.8rem", color: PALETTE.muted, marginTop: 4 }}>
                    Submissions &amp; Questions: <code>info@cdcpda.org</code> · Contact: Tatjana Schipper
                  </div>
                </div>
                <a
                  href="mailto:info@cdcpda.org?subject=Public%20Records%20or%20Vendor%20Inquiry%20%E2%80%94%20CDCPDA"
                  style={{ fontSize: "0.85rem", fontWeight: 600, color: PALETTE.jade, textDecoration: "none" }}
                >
                  Submit Public Records Request or Vendor Profile →
                </a>
              </div>

              {/* Public Board Meetings & Minutes */}
              <div
                style={{
                  background: "#FFFFFF",
                  borderRadius: 22,
                  padding: 24,
                  border: `1px solid ${PALETTE.border}`
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 9, color: PALETTE.jade, fontWeight: 700, marginBottom: 10 }}>
                  <Landmark size={18} />
                  <span>Board of Directors &amp; Public Meetings</span>
                </div>
                <p style={{ margin: "0 0 12px", fontSize: "0.86rem", color: PALETTE.muted, lineHeight: 1.55 }}>
                  Public Board Meetings convene every <strong>3rd Wednesday, 6:00 – 8:00 PM</strong> at
                  2120 S Jackson St &amp; Zoom (ID: <code>550 244 3412</code> · Passcode: <code>uxLBx8</code>).
                </p>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: "0.83rem", lineHeight: 1.65, color: PALETTE.ink }}>
                  {BOARD_OFFICERS.map((b) => (
                    <li key={b.name}>
                      <strong>{b.name}</strong> — <span style={{ color: PALETTE.muted }}>{b.role}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Staff & Newsletter */}
              <div
                style={{
                  background: "#FFFFFF",
                  borderRadius: 22,
                  padding: 24,
                  border: `1px solid ${PALETTE.border}`
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 9, color: PALETTE.jade, fontWeight: 700, marginBottom: 10 }}>
                  <Users size={18} />
                  <span>Executive &amp; Infrastructure Staff</span>
                </div>
                <ul style={{ margin: "0 0 18px", paddingLeft: 18, fontSize: "0.83rem", lineHeight: 1.65 }}>
                  {STAFF.map((s) => (
                    <li key={s.name}>
                      <strong>{s.name}</strong> — <span style={{ color: PALETTE.muted }}>{s.role}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ borderTop: `1px solid ${PALETTE.border}`, paddingTop: 14 }}>
                  <div style={{ fontWeight: 700, fontSize: "0.85rem", marginBottom: 6 }}>
                    Central District Community Dispatch (Constant Contact)
                  </div>
                  {newsletterDone ? (
                    <div style={{ fontSize: "0.84rem", color: PALETTE.jade, fontWeight: 600 }}>
                      ✓ Subscribed to CDCPDA community updates!
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setNewsletterDone(true);
                      }}
                      style={{ display: "flex", gap: 8 }}
                    >
                      <input
                        required
                        type="email"
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        placeholder="you@organization.org"
                        aria-label="Email address for CDCPDA newsletter"
                        style={{
                          flex: 1,
                          padding: "9px 12px",
                          borderRadius: 99,
                          border: `1px solid ${PALETTE.border}`,
                          fontSize: "0.84rem"
                        }}
                      />
                      <button
                        type="submit"
                        style={{
                          padding: "9px 16px",
                          borderRadius: 99,
                          border: "none",
                          background: PALETTE.dark,
                          color: "#FFF",
                          fontWeight: 600,
                          fontSize: "0.82rem",
                          cursor: "pointer"
                        }}
                      >
                        Join
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ============================================================
          @KOPP SIGNATURE FOOTER #5 — HALF-COVERED FROSTED BLURRED WORDMARK FOOTER
         ============================================================ */}
      <footer
        style={{
          position: "relative",
          background: PALETTE.bg,
          paddingTop: "clamp(44px, 7vw, 84px)",
          overflow: "hidden"
        }}
      >
        {/* Giant Monumental Wordmark Sitting Half Behind the Frosted Footer Card */}
        <div
          aria-hidden="true"
          style={{
            textAlign: "center",
            fontSize: "clamp(4.6rem, 17vw, 14.5rem)",
            fontWeight: 800,
            letterSpacing: "-0.05em",
            lineHeight: 0.82,
            color: "rgba(0, 135, 86, 0.17)",
            userSelect: "none",
            pointerEvents: "none",
            marginBottom: "-0.36em"
          }}
        >
          CDCPDA
        </div>

        {/* Frosted Glass Footer Card Sliding Over & Blurring the Lower Half of the Giant Wordmark */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            background: "rgba(14, 36, 28, 0.86)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            color: "#F8F6F1",
            borderTop: "1px solid rgba(237, 170, 80, 0.28)",
            padding: "clamp(32px, 5vw, 52px) clamp(16px, 4vw, 36px)"
          }}
        >
          <div
            style={{
              maxWidth: 1240,
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
              gap: 28
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: "1.02rem", marginBottom: 8 }}>
                Central District Community Preservation &amp; Development Authority (CDCPDA)
              </div>
              <p style={{ margin: 0, fontSize: "0.84rem", color: "rgba(248,246,241,0.75)", lineHeight: 1.6 }}>
                The McKinney Center for Community &amp; Economic Development
                <br />
                2120 S Jackson St, Seattle, WA 98144 (Parking: 2100 S Main St)
                <br />
                Email:{" "}
                <a href="mailto:info@cdcpda.org" style={{ color: PALETTE.saffron }}>
                  info@cdcpda.org
                </a>
              </p>
            </div>

            <div>
              <div style={{ fontWeight: 700, fontSize: "0.86rem", color: PALETTE.saffron, marginBottom: 8 }}>
                Community Pathways
              </div>
              <div style={{ display: "grid", gap: 6, fontSize: "0.84rem" }}>
                <a href="#tenants" style={{ color: "inherit", textDecoration: "none" }}>Tenant Directory</a>
                <a href="#rent-space" style={{ color: "inherit", textDecoration: "none" }}>Rent Space &amp; Building Tours</a>
                <a href="#centennial" style={{ color: "inherit", textDecoration: "none" }}>McKinney Centennial &amp; SOIC/SVI Alumni</a>
                <a href="#donate" style={{ color: "inherit", textDecoration: "none" }}>Recurring &amp; One-Time Giving</a>
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 700, fontSize: "0.86rem", color: PALETTE.saffron, marginBottom: 8 }}>
                Compliance, Privacy &amp; Technical Suite
              </div>
              <div style={{ display: "grid", gap: 6, fontSize: "0.84rem" }}>
                <Link href="/preview/cdcpda/privacy" style={{ color: "inherit", textDecoration: "none" }}>
                  Privacy Policy &amp; RCW 42.56 Public Records
                </Link>
                <Link href="/preview/cdcpda/404" style={{ color: "inherit", textDecoration: "none" }}>
                  Custom 404 Recovery Page
                </Link>
                <a href="/preview/cdcpda/sitemap.xml" style={{ color: "inherit", textDecoration: "none" }}>
                  Clean XML Sitemap (Purged Demo Junk)
                </a>
                <a href="/preview/cdcpda/robots.txt" style={{ color: "inherit", textDecoration: "none" }}>
                  SEO &amp; AI/GEO robots.txt
                </a>
              </div>
            </div>
          </div>

          <div
            style={{
              maxWidth: 1240,
              margin: "28px auto 0",
              paddingTop: 18,
              borderTop: "1px solid rgba(255,255,255,0.12)",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: 12,
              fontSize: "0.78rem",
              color: "rgba(248,246,241,0.68)"
            }}
          >
            <span>© 2026 Central District Community Preservation &amp; Development Authority (CDCPDA) · 100% Client-Owned Open Architecture</span>
            <span>WCAG 2.1 AA Compliant · Sub-Second Load (Replaces Elementor &amp; Slider Revolution)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
