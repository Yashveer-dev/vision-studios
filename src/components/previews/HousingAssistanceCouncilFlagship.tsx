"use client";

import Link from "next/link";
import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  Compass,
  Database,
  FileSearch,
  FileText,
  GraduationCap,
  HeartHandshake,
  Home,
  Landmark,
  Mail,
  MapPin,
  Phone,
  Search,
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

const HAC = {
  bg: "#FAF8F3",
  surface: "#FFFFFF",
  warm: "#F1EDE2",
  navy: "#0F3D5C",
  navyDark: "#0A273B",
  pine: "#1D5B38",
  gold: "#C8820E",
  goldBright: "#F2B830",
  ink: "#152028",
  muted: "#4A5660",
  border: "rgba(15, 61, 92, 0.13)"
};

type AudienceKey =
  | "developers"
  | "researchers"
  | "training"
  | "individuals"
  | "funders";

const AUDIENCE_PATHWAYS: Record<
  AudienceKey,
  {
    label: string;
    badge: string;
    heading: string;
    intro: string;
    image: string;
    imageAlt: string;
    photoCredit: string;
    cards: Array<{
      title: string;
      tag: string;
      desc: string;
      meta: string;
      href: string;
    }>;
  }
> = {
  developers: {
    label: "Housing Orgs & Developers",
    badge: "Below-Market CDFI Capital · Consulting Hub · Technical Assistance",
    heading: "Flexible rural capital and field-tested consulting for local builders.",
    intro:
      "Since 1971, HAC has deployed below-market financing and hands-on technical assistance to nonprofit developers, tribal housing authorities, and local governments building and preserving affordable homes across all 50 states and U.S. territories.",
    image: "/images/ruralhome/hac-delta-build.webp",
    imageAlt:
      "Construction crew with Delta Design Build Workshop framing a rural home in Eastmoor Subdivision near Moorhead, Mississippi",
    photoCredit: "Photo: Rory Doyle / There Is More Work To Be Done (Moorhead, MS)",
    cards: [
      {
        title: "HAC Loan Fund — Predevelopment, Acquisition & Preservation",
        tag: "Below-Market CDFI Financing",
        desc: "Low-interest loans for site acquisition, infrastructure, Section 515 multifamily preservation, and rural single-family development.",
        meta: "Loan Products & Term Sheets · hac@ruralhome.org",
        href: "#consulting-hub"
      },
      {
        title: "Self-Help Homeownership Opportunity Program (SHOP)",
        tag: "HUD SHOP Grant & Loan Pool",
        desc: "Sweat-equity homeownership financing enabling rural families and local nonprofits to build durable, permanently affordable homes together.",
        meta: "Land + Infrastructure Financing · Apply Online",
        href: "#consulting-hub"
      },
      {
        title: "Central Hub for HAC Consulting Products",
        tag: "New RFP Feature · Turnkey Advisory",
        desc: "Commission rural housing needs assessments, Section 515 preservation strategies, heirs' property toolkits, and organizational capacity plans.",
        meta: "4 Packaged Consulting Engagements",
        href: "#consulting-hub"
      },
      {
        title: "Affordable Housing for Rural Veterans (AHRV) Grants",
        tag: "Partnership with The Home Depot Foundation",
        desc: "Capital grants supporting local nonprofits repairing, modifying, and constructing accessible homes for low-income rural U.S. veterans.",
        meta: "Annual Grant Cycle & Technical Support",
        href: "#pdf-library"
      }
    ]
  },
  researchers: {
    label: "Researchers & Policymakers",
    badge: "Taking Stock · Policy Analysis · 3 Connected Rural Data Portals",
    heading: "The nation's definitive data infrastructure on rural housing & poverty.",
    intro:
      "Instant full-text search across five decades of HAC research, Congressional policy briefs, and direct single-click entry into Rural Data Central, Veterans Data Central, and Heirs' Property Central.",
    image: "/images/ruralhome/hac-rosaleda-aerial.webp",
    imageAlt:
      "Aerial view of Rosaleda Village affordable farmworker community beside almond orchards in Wasco, California",
    photoCredit: "Photo: Rosaleda Village farmworker housing, Wasco, CA",
    cards: [
      {
        title: "Rural Data Central (ruraldatacentral.org)",
        tag: "Connected Data Ecosystem",
        desc: "County- and tract-level rural demographic, housing affordability, persistent poverty, and mortgage lending indicators nationwide.",
        meta: "Interactive Maps & Downloadable CSVs",
        href: "https://ruraldatacentral.org/"
      },
      {
        title: "Veterans Data Central & Heirs' Property Central",
        tag: "Specialized National Portals",
        desc: "Dedicated research portals tracking rural veteran housing stability and tangled-title / heirs' property prevalence across rural counties.",
        meta: "Direct Cross-Portal Navigation",
        href: "#data-portals"
      },
      {
        title: "21st Century ROAD to Housing Act — Rural Provisions Tracker",
        tag: "Policy Brief · Dec 2026",
        desc: "Section-by-section legislative analysis by Leslie Strauss tracking USDA Rural Development, Section 515/521, and CDFI implementation.",
        meta: "Full-Text Indexed Brief + PDF Download",
        href: "#pdf-library"
      },
      {
        title: "Taking Stock: Rural People, Rural Places, Rural Housing",
        tag: "Flagship Decennial Study",
        desc: "HAC's benchmark national report examining rural economic shifts, housing quality, manufactured housing, and persistent poverty counties.",
        meta: "Executive Summary + Chapter PDFs",
        href: "#pdf-library"
      }
    ]
  },
  training: {
    label: "Training & Events",
    badge: "Symposia · Webinars · National Rural Housing Conference",
    heading: "Capacity-building courses, live symposia, and on-demand recordings.",
    intro:
      "Equipping rural nonprofit executives, loan packaging specialists, and municipal leaders with practical finance, preservation, and disaster-resilience training.",
    image: "/images/ruralhome/hac-kentucky-homeowners.webp",
    imageAlt:
      "Marlana Moffitt and Ruby Gayheart with their children standing proudly outside their new rural home built by HDA in Ary, Kentucky",
    photoCredit: "Photo: HDA homeowner family in Ary, Kentucky",
    cards: [
      {
        title: "2026 National Rural Veterans Housing Symposium",
        tag: "Live Virtual · Dec 16, 2026 · 10 AM – 4 PM EST",
        desc: "Convening rural practitioners, VA partners, and philanthropy on home repair, supportive housing, and veteran homelessness prevention.",
        meta: "1-Click Registration & Agenda",
        href: "#events-section"
      },
      {
        title: "Preserving Rural Rental Housing — 4-Part Webinar Series",
        tag: "Recordings & Slide Decks Available",
        desc: "Step-by-step USDA Section 515 transfer, decoupling, LIHTC resyndication, and tenant protection strategies from HAC's Preservation Center.",
        meta: "On-Demand Video + Transcript + Toolkit PDF",
        href: "#pdf-library"
      },
      {
        title: "HAC National Rural Housing Conference (buildrural.org)",
        tag: "Flagship National Convening",
        desc: "Over 1,000 rural housing practitioners, federal policymakers, and lenders gathering in Washington, DC and online to shape rural policy.",
        meta: "Session Archive & Sponsor Prospectus",
        href: "https://ruralhome.org/events/national-rural-housing-conference/"
      },
      {
        title: "Rural Resilience in the Face of Disaster Toolkit",
        tag: "Field Guide + Recorded Workshop",
        desc: "Preparedness, FEMA/CDBG-DR navigation, and climate-resilient rebuilding guides for small rural housing organizations.",
        meta: "WCAG-Tagged PDF + Checklist",
        href: "#pdf-library"
      }
    ]
  },
  individuals: {
    label: "Seeking Housing Help?",
    badge: "Clear Plain-Language Guidance · Local Rural Referral Directory",
    heading: "Looking for help with rent, home repair, or buying a home?",
    intro:
      "HAC is a national support organization that finances and trains local community housing nonprofits—we do not provide direct rent vouchers or consumer mortgages directly to individuals. Use these verified federal and local rural directories to connect immediately with an organization serving your county:",
    image: "/images/ruralhome/hac-kentucky-homeowners.webp",
    imageAlt:
      "Families standing in front of a newly constructed affordable rural home in Kentucky",
    photoCredit: "Connecting families with trusted local housing organizations",
    cards: [
      {
        title: "HUD-Approved Local Housing Counselors (800-569-4287)",
        tag: "Free Foreclosure, Rental & Homebuyer Help",
        desc: "Search by ZIP code or call toll-free to speak with a certified local nonprofit housing counselor in your rural county.",
        meta: "hudexchange.info · Toll-Free (800) 569-4287",
        href: "https://www.hudexchange.info/housing-and-homeless-assistance/"
      },
      {
        title: "USDA Rural Development Single-Family Direct Loans & Repair (502 / 504)",
        tag: "Low-Income Home Purchase & Senior Home Repair",
        desc: "Section 502 direct home loans (zero down payment) and Section 504 home repair grants/loans for very-low-income rural homeowners & seniors 62+.",
        meta: "Find Your State & County USDA RD Office",
        href: "https://www.rd.usda.gov/OneRDGuarantee"
      },
      {
        title: "Rural Veterans Seeking Immediate Housing Assistance",
        tag: "24/7 VA National Call Center",
        desc: "Confidential 24/7 assistance for veterans experiencing or at risk of homelessness, plus local SSVF and home modification referrals.",
        meta: "Call (877) 424-3838 · va.gov/homeless",
        href: "tel:+18774243838"
      },
      {
        title: "Dial 2-1-1 — Emergency Utility, Shelter & Rental Assistance",
        tag: "All 50 States & Puerto Rico",
        desc: "Free 24/7 local referral helpline connecting rural households with emergency rental relief, weatherization, and legal aid.",
        meta: "211.org or Dial 211 from any phone",
        href: "https://www.211.org/"
      }
    ]
  },
  funders: {
    label: "Funders, Partners & Staff",
    badge: "501(c)(3) & Certified CDFI · 55 Years of Audited Rural Impact",
    heading: "Invest in rural communities across all 50 states and territories.",
    intro:
      "Partner with HAC through philanthropic grants, below-market CDFI loan fund investments, corporate sponsorships, or explore our zero-developer visual publishing workflow designed for HAC staff and board governance.",
    image: "/images/ruralhome/hac-delta-build.webp",
    imageAlt:
      "Rural community home framing supported by Housing Assistance Council technical assistance and lending",
    photoCredit: "55 Years of Rural Stewardship · Washington, DC & Nationwide",
    cards: [
      {
        title: "Philanthropic & Corporate Partnerships (Give Lively)",
        tag: "501(c)(3) Tax-Deductible Giving",
        desc: "Fuel research, rural veterans' housing grants, heirs' property solutions, and capacity building in persistent-poverty rural communities.",
        meta: "Online Giving & Institutional Partnerships",
        href: "https://secure.givelively.org/donate/housing-assistance-council"
      },
      {
        title: "CDFI Loan Fund Impact Investments & Annual Reports",
        tag: "Audited Financials · Form 990s",
        desc: "Review HAC's 55-year lending track record, annual impact scorecards, civil rights commitments, and audited financial statements.",
        meta: "Full Governance & Financial Archive",
        href: "#pdf-library"
      },
      {
        title: "Staff Visual Publishing & Shared Brand System",
        tag: "Zero-Developer Editorial Workflow",
        desc: "Structured blocks for HAC News, policy alerts, event listings, and auto-OCR PDF uploads—publishable in under 3 minutes without code.",
        meta: "Role-Based Approvals + Auto WCAG Checks",
        href: "#consulting-hub"
      },
      {
        title: "Media Desk & Congressional Testimony Requests",
        tag: "Washington, DC Policy & Research Team",
        desc: "Connect journalists and Congressional staff directly with HAC researchers on rural housing supply, USDA budgets, and manufactured homes.",
        meta: "(202) 842-8600 · hac@ruralhome.org",
        href: "mailto:hac@ruralhome.org?subject=Media%20or%20Policy%20Inquiry"
      }
    ]
  }
};

type ResourceCategory = "ALL" | "RESEARCH_PDF" | "LOANS_CONSULTING" | "TRAINING" | "DATA_PORTAL";

const RESOURCE_LIBRARY: Array<{
  title: string;
  category: Exclude<ResourceCategory, "ALL">;
  badge: string;
  year: string;
  region: string;
  snippet: string;
  href: string;
}> = [
  {
    title: "Tracking Rural Provisions in the 21st Century ROAD to Housing Act.pdf",
    category: "RESEARCH_PDF",
    badge: "PDF · OCR FULL-TEXT INDEXED",
    year: "Dec 2026",
    region: "National Policy",
    snippet:
      "Indexed PDF text: USDA Section 515 multifamily preservation, Section 521 rental assistance decoupling, CDFI rural set-asides, and zoning technical assistance.",
    href: "https://ruralhome.org/tracking-21st-century-road-to-housing/"
  },
  {
    title: "Center for Rural Multifamily Housing Preservation — Section 515 Transfer Guide.pdf",
    category: "RESEARCH_PDF",
    badge: "PDF · OCR FULL-TEXT INDEXED",
    year: "2026",
    region: "USDA Section 515",
    snippet:
      "Indexed PDF text: Preserving aging USDA Section 515 rural rental properties before mortgage maturation, nonprofit acquisition financing, and tenant protection.",
    href: "https://ruralhome.org/our-work/center-rural-multi-family-housing-preservation/"
  },
  {
    title: "HAC Loan Fund Products & Predevelopment Term Sheet Packet.pdf",
    category: "LOANS_CONSULTING",
    badge: "CDFI LENDING PACKET",
    year: "FY 2026–2027",
    region: "All 50 States & Territories",
    snippet:
      "Below-market predevelopment, site acquisition, infrastructure, SHOP self-help sweat-equity loans, and preservation bridge capital for local housing nonprofits.",
    href: "#consulting-hub"
  },
  {
    title: "Rural Data Central — County & Tract Housing Indicator Explorer",
    category: "DATA_PORTAL",
    badge: "CONNECTED DATA PORTAL",
    year: "Live 2026",
    region: "U.S. Counties & Tracts",
    snippet:
      "Interactive county-level datasets covering persistent poverty, cost-burdened rural renters, manufactured home prevalence, and HMDA mortgage lending.",
    href: "https://ruraldatacentral.org/"
  },
  {
    title: "Veterans Data Central & AHRV Home Modification Impact Brief.pdf",
    category: "DATA_PORTAL",
    badge: "VETERANS DATA + PDF",
    year: "2026",
    region: "Rural Veterans",
    snippet:
      "Rural veteran demographics, disability accessibility needs, and Home Depot Foundation partnership outcomes repairing and building homes for rural veterans.",
    href: "#data-portals"
  },
  {
    title: "Heirs' Property Central — Resolving Tangled Titles in Rural Communities.pdf",
    category: "DATA_PORTAL",
    badge: "HEIRS CENTRAL + TOOLKIT",
    year: "2026",
    region: "Appalachia, Delta, Tribal & Colonias",
    snippet:
      "County-level heirs' property risk mapping, Uniform Partition of Heirs Property Act (UPHPA) policy tracker, and legal/nonprofit homeowner toolkits.",
    href: "#data-portals"
  },
  {
    title: "Preserving Rural Rental Housing — 2026 Webinar Series Recordings & Slides",
    category: "TRAINING",
    badge: "VIDEO + TRANSCRIPT + PDF",
    year: "Sep–Dec 2026",
    region: "Online Training",
    snippet:
      "Captioned webinar recordings, downloadable pro-forma worksheets, and USDA RD transfer checklists for local nonprofit housing developers.",
    href: "https://ruralhome.org/preserving-rural-rental-housing-a-new-webinar-series-from-hac/"
  },
  {
    title: "Rural Resilience in the Face of Disaster — Community Recovery Guide.pdf",
    category: "TRAINING",
    badge: "PDF · WCAG 2.2 TAGGED",
    year: "2026",
    region: "Disaster Recovery",
    snippet:
      "Actionable disaster preparedness, FEMA individual assistance navigation, and resilient rural housing reconstruction templates for local leaders.",
    href: "https://ruralhome.org/rural-resilience-in-face-of-disaster/"
  }
];

const CONSULTING_PRODUCTS = [
  {
    code: "CONSULT-01",
    title: "Local & Regional Rural Housing Needs Assessments",
    audience: "Counties, Towns, Tribes & Regional Commissions",
    summary:
      "Custom demographic, workforce housing supply, manufactured home, and affordability gap studies powered by HAC's Rural Data Central research team.",
    deliverable: "Board/Council-Ready Report + GIS Data Workbook + Presentation"
  },
  {
    code: "CONSULT-02",
    title: "USDA Section 515 Multifamily Preservation Advisory",
    audience: "Nonprofit Housing Developers & Public Housing Authorities",
    summary:
      "Property-level financial underwriting, mortgage maturation risk scoring, LIHTC/debt restructuring, and USDA RD transfer packaging.",
    deliverable: "15-Year Capital Pro Forma + Transfer Strategy + HAC Loan Pairing"
  },
  {
    code: "CONSULT-03",
    title: "Nonprofit & CDFI Organizational Capacity Coaching",
    audience: "Emerging Rural Housing Nonprofits & Tribal Entities",
    summary:
      "Multi-month executive coaching covering board governance, federal grant compliance (HUD/USDA), loan packaging workflows, and development pipelines.",
    deliverable: "24-Month Capacity Roadmap + Staff Training + Audit Readiness"
  },
  {
    code: "CONSULT-04",
    title: "Heirs' Property & Disaster-Resilient Housing Strategy",
    audience: "State HFAs, Philanthropy & Regional Coalitions",
    summary:
      "Parcel-level heirs' property prevalence mapping and post-disaster CDBG-DR rural housing program design for underserved regions.",
    deliverable: "Tract Risk Atlas + Coalition Playbook + Policy Recommendations"
  }
];

export function HousingAssistanceCouncilFlagship() {
  const [modalSearchOpen, setModalSearchOpen] = useState(false);
  const [audience, setAudience] = useState<AudienceKey>("developers");
  const [resCat, setResCat] = useState<ResourceCategory>("ALL");
  const [query, setQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(CONSULTING_PRODUCTS[0].title);
  const [orgType, setOrgType] = useState("Local Nonprofit Housing Developer");
  const [consultSubmitted, setConsultSubmitted] = useState(false);

  const activeAudience = AUDIENCE_PATHWAYS[audience];

  const filteredResources = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESOURCE_LIBRARY.filter((item) => {
      const catOk = resCat === "ALL" || item.category === resCat;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.snippet.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q)
      );
    });
  }, [resCat, query]);

  const modalEntries: SearchableEntry[] = useMemo(
    () =>
      RESOURCE_LIBRARY.map((r) => ({
        title: r.title,
        category: `${r.badge} · ${r.year}`,
        summary: r.snippet,
        href: r.href
      })),
    []
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: HAC.bg,
        color: HAC.ink,
        fontFamily: "var(--font-sans)",
        overflowX: "clip"
      }}
    >
      <FlagshipPreloader
        brand="Housing Assistance Council"
        subtitle="Ruralhome.org · Since 1971"
        tagline="WCAG 2.2 AA · National Rural Housing"
        bg={HAC.navyDark}
        ink="#FAF8F3"
        accent={HAC.goldBright}
        border="rgba(255,255,255,0.14)"
        eventName="hac:reveal"
      />

      <InstantSearchModal
        open={modalSearchOpen}
        onClose={() => setModalSearchOpen(false)}
        orgName="HAC Research, PDFs, Loans & Data Portals"
        entries={modalEntries}
        accent={HAC.navy}
      />

      {/* WCAG 2.2 LEVEL AA TOP UTILITY BAR + DIRECT INDIVIDUAL HOUSING HELP ROUTER */}
      <WcagUtilityBar
        orgLabel="Housing Assistance Council · 1828 L St. NW, Suite 505, Washington, DC · (202) 842-8600"
        bg={HAC.navyDark}
        text="#FAF8F3"
        accent={HAC.goldBright}
        showSafeExit={false}
        onOpenSearch={() => setModalSearchOpen(true)}
      />

      {/* UNIFIED TASK-FIRST HEADER (REPLACING LEGACY INTERNAL-DEPT MENUS) */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 90,
          background: "rgba(250, 248, 243, 0.94)",
          backdropFilter: "blur(14px)",
          borderBottom: `1px solid ${HAC.border}`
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
              color: HAC.ink
            }}
          >
            <img
              src="/images/ruralhome/hac-logo.webp"
              alt="Housing Assistance Council (HAC) horizontal logo"
              width={138}
              height={62}
              style={{ height: 42, width: "auto", objectFit: "contain" }}
            />
            <div style={{ borderLeft: `1px solid ${HAC.border}`, paddingLeft: 12 }}>
              <div style={{ fontWeight: 800, fontSize: "0.94rem", color: HAC.navy }}>
                Housing Assistance Council
              </div>
              <div style={{ fontSize: "0.73rem", color: HAC.muted }}>
                Building Homes &amp; Communities in Rural America Since 1971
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
              fontSize: "0.86rem",
              fontWeight: 650
            }}
          >
            <a href="#audiences" style={{ color: HAC.ink, textDecoration: "none" }}>
              Find Solutions
            </a>
            <a href="#consulting-hub" style={{ color: HAC.ink, textDecoration: "none" }}>
              Loans &amp; Consulting Hub
            </a>
            <a href="#pdf-library" style={{ color: HAC.ink, textDecoration: "none" }}>
              Research &amp; PDF Search
            </a>
            <a href="#data-portals" style={{ color: HAC.ink, textDecoration: "none" }}>
              Data Centrals
            </a>
            <button
              type="button"
              onClick={() => {
                setAudience("individuals");
                document.getElementById("audiences")?.scrollIntoView({ behavior: "smooth" });
              }}
              style={{
                padding: "7px 13px",
                borderRadius: 999,
                border: `1.5px solid ${HAC.pine}`,
                background: "rgba(29, 91, 56, 0.08)",
                color: HAC.pine,
                fontWeight: 750,
                fontSize: "0.8rem",
                cursor: "pointer"
              }}
            >
              Need Personal Housing Help?
            </button>
            <a
              href="https://secure.givelively.org/donate/housing-assistance-council"
              target="_blank"
              rel="noreferrer"
              style={{
                padding: "8px 16px",
                borderRadius: 999,
                background: HAC.navy,
                color: "#FFFFFF",
                fontWeight: 750,
                fontSize: "0.82rem",
                textDecoration: "none"
              }}
            >
              Support HAC
            </a>
          </nav>
        </div>
      </header>

      {/* HERO — TASK-DRIVEN FINDABILITY + FULL-TEXT SEARCH + WCAG 2.2 AA */}
      <section
        id="top"
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "clamp(34px, 5.5vw, 68px) clamp(16px, 4vw, 36px) 32px"
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))",
            gap: "clamp(26px, 4vw, 48px)",
            alignItems: "center"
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
                background: "rgba(15, 61, 92, 0.08)",
                color: HAC.navy,
                fontFamily: "var(--font-mono)",
                fontSize: "0.73rem",
                fontWeight: 700,
                marginBottom: 16
              }}
            >
              <Sparkles size={13} />
              <span>55 YEARS · ALL 50 STATES &amp; TERRITORIES · CERTIFIED NATIONAL CDFI</span>
            </div>

            <SilkFocusHeading
              eventName="hac:reveal"
              words={[
                { word: "Financing," },
                { word: "research," },
                { word: "and" },
                { word: "local", italic: true, color: HAC.pine },
                { word: "capacity", italic: true, color: HAC.pine },
                { word: "for" },
                { word: "rural" },
                { word: "homes." }
              ]}
              style={{
                fontSize: "clamp(2.2rem, 4.6vw, 3.65rem)",
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
                fontWeight: 800,
                margin: "0 0 16px",
                color: HAC.ink
              }}
            />

            <p
              style={{
                fontSize: "clamp(1rem, 1.25vw, 1.11rem)",
                lineHeight: 1.65,
                color: HAC.muted,
                margin: "0 0 22px",
                maxWidth: 590
              }}
            >
              Empowering local nonprofits, tribal housing organizations, researchers, and
              policymakers with below-market rural loan capital, turnkey consulting, capacity
              training, and county-level housing data since 1971.
            </p>

            {/* INSTANT HERO SEARCH BAR FOR PDFS, LOANS, TOOLKITS & DATA */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                background: HAC.surface,
                border: `1.5px solid ${HAC.navy}`,
                borderRadius: 16,
                padding: "8px 10px 8px 14px",
                boxShadow: "0 12px 30px rgba(15,61,92,0.08)",
                marginBottom: 20,
                maxWidth: 560
              }}
            >
              <Search size={18} color={HAC.navy} />
              <input
                type="search"
                aria-label="Search HAC research PDFs, loan products, training, and data portals"
                placeholder="Search PDFs, Section 515 preservation, SHOP loans, heirs' property..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    document.getElementById("pdf-library")?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                style={{
                  flex: 1,
                  border: "none",
                  outline: "none",
                  fontSize: "0.92rem",
                  color: HAC.ink,
                  background: "transparent",
                  minWidth: 0
                }}
              />
              <button
                type="button"
                onClick={() =>
                  document.getElementById("pdf-library")?.scrollIntoView({ behavior: "smooth" })
                }
                style={{
                  padding: "9px 16px",
                  borderRadius: 11,
                  border: "none",
                  background: HAC.navy,
                  color: "#FFFFFF",
                  fontWeight: 700,
                  fontSize: "0.83rem",
                  cursor: "pointer",
                  whiteSpace: "nowrap"
                }}
              >
                Search All
              </button>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 11 }}>
              <MagneticCta
                as="a"
                href="#consulting-hub"
                style={{
                  padding: "13px 22px",
                  borderRadius: 999,
                  background: HAC.pine,
                  color: "#FFFFFF",
                  fontWeight: 750,
                  fontSize: "0.9rem",
                  textDecoration: "none"
                }}
              >
                <span>Loans &amp; Consulting Hub</span>
                <ArrowUpRight size={16} />
              </MagneticCta>

              <MagneticCta
                as="button"
                onClick={() => setModalSearchOpen(true)}
                style={{
                  padding: "13px 20px",
                  borderRadius: 999,
                  border: `1.5px solid ${HAC.border}`,
                  background: HAC.surface,
                  color: HAC.navy,
                  fontWeight: 750,
                  fontSize: "0.88rem",
                  cursor: "pointer"
                }}
              >
                <FileSearch size={16} />
                <span>Full-Text PDF Library (⌘K)</span>
              </MagneticCta>
            </div>
          </div>

          {/* RIGHT HERO PHOTO CARD + UPCOMING DEC 16 SYMPOSIUM CALLOUT */}
          <div
            style={{
              background: HAC.surface,
              borderRadius: 24,
              border: `1px solid ${HAC.border}`,
              overflow: "hidden",
              boxShadow: "0 20px 50px rgba(15, 61, 92, 0.09)"
            }}
          >
            <div style={{ position: "relative", aspectRatio: "16 / 10", background: HAC.navyDark }}>
              <img
                src="/images/ruralhome/hac-kentucky-homeowners.webp"
                alt="Marlana Moffitt and Ruby Gayheart with their children outside their first owned rural home built by HDA in Ary, Kentucky"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 14,
                  bottom: 14,
                  right: 14,
                  padding: "10px 14px",
                  borderRadius: 14,
                  background: "rgba(10, 39, 59, 0.86)",
                  backdropFilter: "blur(8px)",
                  color: "#FAF8F3",
                  fontSize: "0.78rem",
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 10,
                  flexWrap: "wrap"
                }}
              >
                <span>First-time rural homeowners with HDA in Ary, Kentucky</span>
                <span style={{ color: HAC.goldBright, fontWeight: 700 }}>
                  50+ Years of Local Impact
                </span>
              </div>
            </div>

            <div style={{ padding: "18px 22px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                  marginBottom: 8,
                  flexWrap: "wrap"
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    color: HAC.pine,
                    background: "rgba(29,91,56,0.1)",
                    padding: "4px 10px",
                    borderRadius: 999
                  }}
                >
                  UPCOMING SYMPOSIUM · DEC 16, 2026 (10 AM – 4 PM EST)
                </span>
                <span style={{ fontSize: "0.76rem", color: HAC.muted, fontWeight: 600 }}>
                  Live Virtual Convening
                </span>
              </div>
              <div style={{ fontWeight: 800, fontSize: "1.04rem", color: HAC.navy, marginBottom: 4 }}>
                2026 National Rural Veterans Housing Symposium
              </div>
              <p style={{ margin: "0 0 12px", fontSize: "0.86rem", color: HAC.muted, lineHeight: 1.55 }}>
                Advancing home repair, accessible modifications, and supportive housing for rural
                veterans in partnership with The Home Depot Foundation.
              </p>
              <a
                href="https://ruralhome.org/event/national-rural-veterans-housing-symposium-2026/"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: "0.84rem",
                  fontWeight: 750,
                  color: HAC.navy,
                  textDecoration: "none"
                }}
              >
                <span>Register &amp; View Symposium Agenda</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>

        {/* 4 CORE PILLAR METRICS BAR */}
        <div
          style={{
            marginTop: 32,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: 14
          }}
        >
          {[
            {
              stat: "Since 1971",
              label: "55 years strengthening rural housing across every U.S. state & territory"
            },
            {
              stat: "4 Core Pillars",
              label: "CDFI Lending, Technical Assistance & Consulting, Research, and Rural Policy"
            },
            {
              stat: "3 Data Centrals",
              label: "Unified bridge to Rural Data Central, Veterans Data Central & Heirs Central"
            },
            {
              stat: "WCAG 2.2 AA",
              label: "Engineered for rural mobile broadband, Core Web Vitals & full PDF search"
            }
          ].map((m) => (
            <div
              key={m.stat}
              style={{
                background: HAC.surface,
                border: `1px solid ${HAC.border}`,
                borderRadius: 18,
                padding: "16px 18px"
              }}
            >
              <div style={{ fontSize: "1.35rem", fontWeight: 850, color: HAC.navy, marginBottom: 4 }}>
                {m.stat}
              </div>
              <div style={{ fontSize: "0.83rem", color: HAC.muted, lineHeight: 1.5 }}>{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: AUDIENCE-FIRST NAVIGATION SWITCHER (ALL 5 EXTERNAL + STAFF PERSONAS FROM RFP PAGE 2) */}
      <section
        id="audiences"
        style={{
          background: HAC.warm,
          borderTop: `1px solid ${HAC.border}`,
          borderBottom: `1px solid ${HAC.border}`,
          padding: "clamp(42px, 6vw, 72px) clamp(16px, 4vw, 36px)"
        }}
      >
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <div style={{ maxWidth: 740, marginBottom: 24 }}>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                fontWeight: 700,
                color: HAC.pine,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: 8
              }}
            >
              User-Needs Information Architecture (Replacing Internal-Structure Menus)
            </div>
            <h2
              style={{
                fontSize: "clamp(1.7rem, 3.2vw, 2.45rem)",
                fontWeight: 850,
                letterSpacing: "-0.025em",
                margin: "0 0 10px",
                color: HAC.ink
              }}
            >
              Choose your role to jump straight to the right tools.
            </h2>
            <p style={{ margin: 0, color: HAC.muted, fontSize: "0.96rem", lineHeight: 1.6 }}>
              Designed around the six audience journeys in HAC&rsquo;s 2026 RFP—so rural developers,
              training participants, researchers, funders, and individuals seeking housing help
              reach answers in one click.
            </p>
          </div>

          {/* AUDIENCE PILLS */}
          <div
            role="tablist"
            aria-label="HAC Audience Pathways"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 9,
              marginBottom: 24
            }}
          >
            {(Object.keys(AUDIENCE_PATHWAYS) as AudienceKey[]).map((key) => {
              const active = audience === key;
              return (
                <button
                  key={key}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setAudience(key)}
                  style={{
                    padding: "11px 18px",
                    borderRadius: 999,
                    border: active ? `1.5px solid ${HAC.navy}` : `1px solid ${HAC.border}`,
                    background: active ? HAC.navy : HAC.surface,
                    color: active ? "#FFFFFF" : HAC.ink,
                    fontWeight: 750,
                    fontSize: "0.86rem",
                    cursor: "pointer",
                    transition: "all 0.18s ease"
                  }}
                >
                  {AUDIENCE_PATHWAYS[key].label}
                </button>
              );
            })}
          </div>

          {/* ACTIVE AUDIENCE PANEL */}
          <div
            style={{
              background: HAC.surface,
              borderRadius: 24,
              border: `1px solid ${HAC.border}`,
              padding: "clamp(22px, 3.5vw, 36px)"
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
                gap: 24,
                alignItems: "center",
                marginBottom: 26
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.73rem",
                    fontWeight: 700,
                    color: HAC.gold,
                    marginBottom: 8
                  }}
                >
                  {activeAudience.badge}
                </div>
                <h3
                  style={{
                    fontSize: "clamp(1.35rem, 2.4vw, 1.85rem)",
                    fontWeight: 800,
                    margin: "0 0 10px",
                    color: HAC.navy
                  }}
                >
                  {activeAudience.heading}
                </h3>
                <p style={{ margin: 0, fontSize: "0.94rem", lineHeight: 1.65, color: HAC.muted }}>
                  {activeAudience.intro}
                </p>
              </div>

              <div
                style={{
                  borderRadius: 18,
                  overflow: "hidden",
                  border: `1px solid ${HAC.border}`,
                  background: HAC.navyDark
                }}
              >
                <img
                  src={activeAudience.image}
                  alt={activeAudience.imageAlt}
                  style={{
                    width: "100%",
                    height: 210,
                    objectFit: "cover",
                    display: "block"
                  }}
                />
                <div
                  style={{
                    padding: "8px 14px",
                    fontSize: "0.74rem",
                    color: "#DCE6EE",
                    background: HAC.navyDark
                  }}
                >
                  {activeAudience.photoCredit}
                </div>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
                gap: 16
              }}
            >
              {activeAudience.cards.map((c) => (
                <a
                  key={c.title}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "18px 20px",
                    borderRadius: 18,
                    border: `1px solid ${HAC.border}`,
                    background: HAC.bg,
                    textDecoration: "none",
                    color: HAC.ink
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        color: HAC.pine,
                        marginBottom: 6
                      }}
                    >
                      {c.tag}
                    </div>
                    <div
                      style={{
                        fontWeight: 800,
                        fontSize: "1rem",
                        color: HAC.navy,
                        marginBottom: 8,
                        lineHeight: 1.3
                      }}
                    >
                      {c.title}
                    </div>
                    <p style={{ margin: "0 0 14px", fontSize: "0.85rem", color: HAC.muted, lineHeight: 1.55 }}>
                      {c.desc}
                    </p>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 8,
                      paddingTop: 10,
                      borderTop: `1px solid ${HAC.border}`,
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      color: HAC.navy
                    }}
                  >
                    <span>{c.meta}</span>
                    <ArrowUpRight size={15} />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CENTRAL HUB FOR CONSULTING PRODUCTS & TECHNICAL ASSISTANCE (RFP PAGE 3 NEW FEATURE) */}
      <section
        id="consulting-hub"
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "clamp(46px, 6vw, 76px) clamp(16px, 4vw, 36px)"
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 460px), 1fr))",
            gap: 30,
            alignItems: "start"
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                fontWeight: 700,
                color: HAC.navy,
                letterSpacing: "0.06em",
                marginBottom: 8
              }}
            >
              CENTRAL HUB FOR HAC CONSULTING PRODUCTS · LENDING &amp; TA
            </div>
            <h2
              style={{
                fontSize: "clamp(1.7rem, 3vw, 2.35rem)",
                fontWeight: 850,
                letterSpacing: "-0.025em",
                margin: "0 0 12px"
              }}
            >
              Commission HAC&rsquo;s rural housing researchers &amp; preservation specialists.
            </h2>
            <p style={{ margin: "0 0 20px", color: HAC.muted, fontSize: "0.95rem", lineHeight: 1.65 }}>
              Built specifically to fulfill HAC&rsquo;s RFP mandate for a unified{" "}
              <strong>Central Hub for Consulting Products</strong>—packaging HAC&rsquo;s housing
              needs assessments, USDA Section 515 preservation advisory, heirs&rsquo; property
              mapping, and CDFI capacity coaching in one clear catalog.
            </p>

            <div style={{ display: "grid", gap: 13 }}>
              {CONSULTING_PRODUCTS.map((p) => {
                const isSelected = selectedProduct === p.title;
                return (
                  <div
                    key={p.code}
                    onClick={() => {
                      setSelectedProduct(p.title);
                      setConsultSubmitted(false);
                    }}
                    style={{
                      padding: "16px 18px",
                      borderRadius: 18,
                      border: isSelected ? `2px solid ${HAC.navy}` : `1px solid ${HAC.border}`,
                      background: isSelected ? "#FFFFFF" : "rgba(255,255,255,0.65)",
                      cursor: "pointer"
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 8,
                        marginBottom: 4
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.71rem",
                          fontWeight: 700,
                          color: HAC.pine
                        }}
                      >
                        {p.code} · {p.audience}
                      </span>
                      <span
                        style={{
                          fontSize: "0.74rem",
                          fontWeight: 750,
                          color: isSelected ? HAC.navy : HAC.muted
                        }}
                      >
                        {isSelected ? "Selected ✓" : "Select →"}
                      </span>
                    </div>
                    <div style={{ fontWeight: 800, fontSize: "1rem", color: HAC.ink, marginBottom: 5 }}>
                      {p.title}
                    </div>
                    <p style={{ margin: "0 0 8px", fontSize: "0.84rem", color: HAC.muted, lineHeight: 1.52 }}>
                      {p.summary}
                    </p>
                    <div style={{ fontSize: "0.77rem", fontWeight: 700, color: HAC.navy }}>
                      Deliverable: {p.deliverable}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* INTERACTIVE CONSULTING & LOAN SCOPING INTAKE */}
          <div
            style={{
              background: HAC.navyDark,
              color: "#FAF8F3",
              borderRadius: 24,
              padding: "clamp(22px, 3.5vw, 34px)",
              position: "sticky",
              top: 86
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.73rem",
                fontWeight: 700,
                color: HAC.goldBright,
                marginBottom: 8
              }}
            >
              1-MINUTE SCOPING &amp; TECHNICAL ASSISTANCE INTAKE
            </div>
            <h3 style={{ fontSize: "1.4rem", fontWeight: 800, margin: "0 0 10px" }}>
              Request a Consulting Proposal or Loan Packaging Call
            </h3>
            <p style={{ margin: "0 0 18px", fontSize: "0.87rem", color: "#CBD9E4", lineHeight: 1.58 }}>
              Routes inquiries automatically to HAC&rsquo;s Lending, Training &amp; Technical
              Assistance, or Research &amp; Information directors without back-and-forth emails.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setConsultSubmitted(true);
              }}
              style={{ display: "grid", gap: 13 }}
            >
              <label style={{ display: "grid", gap: 5, fontSize: "0.8rem", fontWeight: 700 }}>
                <span>Selected Consulting or Loan Product</span>
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  style={{
                    padding: "11px 12px",
                    borderRadius: 12,
                    border: "1px solid rgba(255,255,255,0.22)",
                    background: "rgba(255,255,255,0.08)",
                    color: "#FFFFFF",
                    fontSize: "0.86rem"
                  }}
                >
                  {CONSULTING_PRODUCTS.map((p) => (
                    <option key={p.code} value={p.title} style={{ color: "#152028" }}>
                      {p.title}
                    </option>
                  ))}
                  <option value="HAC Loan Fund — Predevelopment / Preservation Loan" style={{ color: "#152028" }}>
                    HAC Loan Fund — Predevelopment / Preservation Loan
                  </option>
                </select>
              </label>

              <label style={{ display: "grid", gap: 5, fontSize: "0.8rem", fontWeight: 700 }}>
                <span>Organization Type</span>
                <select
                  value={orgType}
                  onChange={(e) => setOrgType(e.target.value)}
                  style={{
                    padding: "11px 12px",
                    borderRadius: 12,
                    border: "1px solid rgba(255,255,255,0.22)",
                    background: "rgba(255,255,255,0.08)",
                    color: "#FFFFFF",
                    fontSize: "0.86rem"
                  }}
                >
                  {[
                    "Local Nonprofit Housing Developer",
                    "County / Municipal Government or Regional Council",
                    "Tribal Housing Authority / TDHE",
                    "Public Housing Authority / Section 515 Owner",
                    "Philanthropic Funder / State HFA"
                  ].map((o) => (
                    <option key={o} value={o} style={{ color: "#152028" }}>
                      {o}
                    </option>
                  ))}
                </select>
              </label>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <label style={{ display: "grid", gap: 5, fontSize: "0.8rem", fontWeight: 700 }}>
                  <span>State / Rural Region</span>
                  <input
                    required
                    placeholder="e.g., Eastern KY / Delta"
                    style={{
                      padding: "10px 12px",
                      borderRadius: 12,
                      border: "1px solid rgba(255,255,255,0.22)",
                      background: "rgba(255,255,255,0.08)",
                      color: "#FFFFFF",
                      fontSize: "0.86rem"
                    }}
                  />
                </label>
                <label style={{ display: "grid", gap: 5, fontSize: "0.8rem", fontWeight: 700 }}>
                  <span>Work Email</span>
                  <input
                    type="email"
                    required
                    placeholder="director@housingorg.org"
                    style={{
                      padding: "10px 12px",
                      borderRadius: 12,
                      border: "1px solid rgba(255,255,255,0.22)",
                      background: "rgba(255,255,255,0.08)",
                      color: "#FFFFFF",
                      fontSize: "0.86rem"
                    }}
                  />
                </label>
              </div>

              <button
                type="submit"
                style={{
                  marginTop: 4,
                  padding: "13px 18px",
                  borderRadius: 999,
                  border: "none",
                  background: HAC.goldBright,
                  color: HAC.navyDark,
                  fontWeight: 850,
                  fontSize: "0.9rem",
                  cursor: "pointer"
                }}
              >
                Request HAC Consulting Scope &amp; Timeline →
              </button>
            </form>

            {consultSubmitted && (
              <div
                role="status"
                style={{
                  marginTop: 14,
                  padding: "12px 14px",
                  borderRadius: 14,
                  background: "rgba(29, 91, 56, 0.35)",
                  border: "1px solid rgba(242, 184, 48, 0.45)",
                  fontSize: "0.82rem",
                  lineHeight: 1.5
                }}
              >
                <strong>Prototype Routing Preview:</strong> Dispatches structured intake for{" "}
                <em>{selectedProduct}</em> ({orgType}) directly to HAC&rsquo;s Technical Assistance
                &amp; Lending team with automated CRM tagging and GA4 conversion tracking.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 4: FULL-TEXT PDF, RESEARCH & TOOLKIT SEARCH ENGINE + 3 DATA PORTALS */}
      <section
        id="pdf-library"
        style={{
          background: HAC.surface,
          borderTop: `1px solid ${HAC.border}`,
          borderBottom: `1px solid ${HAC.border}`,
          padding: "clamp(46px, 6vw, 76px) clamp(16px, 4vw, 36px)"
        }}
      >
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 18,
              flexWrap: "wrap",
              marginBottom: 22
            }}
          >
            <div style={{ maxWidth: 700 }}>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: HAC.pine,
                  marginBottom: 6
                }}
              >
                SOLVING RFP ISSUE #4 · OCR-INDEXED PDF &amp; PUBLICATION REPOSITORY
              </div>
              <h2
                style={{
                  fontSize: "clamp(1.65rem, 3vw, 2.3rem)",
                  fontWeight: 850,
                  margin: "0 0 8px"
                }}
              >
                Search inside every HAC research report, PDF, and toolkit.
              </h2>
              <p style={{ margin: 0, color: HAC.muted, fontSize: "0.93rem", lineHeight: 1.6 }}>
                Every legacy and newly uploaded PDF is automatically OCR-indexed by topic, rural
                region, publication year, and program—eliminating dead-end document hunts.
              </p>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {(
                [
                  ["ALL", "All Resources"],
                  ["RESEARCH_PDF", "Research & Policy PDFs"],
                  ["LOANS_CONSULTING", "Loans & Consulting"],
                  ["TRAINING", "Webinars & Toolkits"],
                  ["DATA_PORTAL", "3 Data Centrals"]
                ] as Array<[ResourceCategory, string]>
              ).map(([cat, label]) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setResCat(cat)}
                  style={{
                    padding: "8px 14px",
                    borderRadius: 999,
                    border: resCat === cat ? `1.5px solid ${HAC.navy}` : `1px solid ${HAC.border}`,
                    background: resCat === cat ? HAC.navy : HAC.bg,
                    color: resCat === cat ? "#FFFFFF" : HAC.ink,
                    fontSize: "0.8rem",
                    fontWeight: 700,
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
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: 15
            }}
          >
            {filteredResources.map((item) => (
              <a
                key={item.title}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  padding: "18px 20px",
                  borderRadius: 18,
                  border: `1px solid ${HAC.border}`,
                  background: HAC.bg,
                  textDecoration: "none",
                  color: HAC.ink
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 8,
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.69rem",
                      fontWeight: 700,
                      color: HAC.pine,
                      marginBottom: 8
                    }}
                  >
                    <span>{item.badge}</span>
                    <span>{item.year}</span>
                  </div>
                  <div
                    style={{
                      fontWeight: 800,
                      fontSize: "0.97rem",
                      color: HAC.navy,
                      marginBottom: 8,
                      lineHeight: 1.34
                    }}
                  >
                    {item.title}
                  </div>
                  <p style={{ margin: "0 0 12px", fontSize: "0.83rem", color: HAC.muted, lineHeight: 1.55 }}>
                    {item.snippet}
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: "0.76rem",
                    fontWeight: 750,
                    color: HAC.navy,
                    paddingTop: 10,
                    borderTop: `1px solid ${HAC.border}`
                  }}
                >
                  <span>{item.region}</span>
                  <span>Open Resource →</span>
                </div>
              </a>
            ))}
          </div>

          {/* 3 CONNECTED DATA CENTRALS BRIDGE (RFP PAGE 2 RESEARCHERS REQUIREMENT) */}
          <div
            id="data-portals"
            style={{
              marginTop: 34,
              padding: "clamp(20px, 3vw, 28px)",
              borderRadius: 22,
              background: HAC.warm,
              border: `1px solid ${HAC.border}`
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.73rem",
                fontWeight: 700,
                color: HAC.navy,
                marginBottom: 6
              }}
            >
              UNIFIED DATA ECOSYSTEM · RESEARCHERS, JOURNALISTS &amp; POLICYMAKERS
            </div>
            <h3 style={{ fontSize: "1.28rem", fontWeight: 850, margin: "0 0 14px", color: HAC.ink }}>
              Direct Cross-Site Federation Across HAC&rsquo;s Three Specialized Data Centrals
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))",
                gap: 14
              }}
            >
              {[
                {
                  name: "Rural Data Central",
                  domain: "ruraldatacentral.org",
                  desc: "National rural demographics, housing stock, persistent poverty counties, and mortgage lending tables.",
                  href: "https://ruraldatacentral.org/"
                },
                {
                  name: "Veterans Data Central",
                  domain: "Rural Veterans Housing Data",
                  desc: "County-by-county rural veteran population, housing cost burden, disability, and repair need indicators.",
                  href: "https://ruralhome.org/our-work/r-and-i/data/"
                },
                {
                  name: "Heirs' Property Central",
                  domain: "Heirs Central Research Hub",
                  desc: "Tangled-title risk indicators, state UPHPA adoption status, and rural wealth preservation research.",
                  href: "https://ruralhome.org/our-work/r-and-i/data/"
                }
              ].map((portal) => (
                <a
                  key={portal.name}
                  href={portal.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    padding: "16px 18px",
                    borderRadius: 16,
                    background: HAC.surface,
                    border: `1px solid ${HAC.border}`,
                    textDecoration: "none",
                    color: HAC.ink
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 }}>
                    <span style={{ fontWeight: 800, fontSize: "0.98rem", color: HAC.navy }}>
                      {portal.name}
                    </span>
                    <Database size={16} color={HAC.pine} />
                  </div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.71rem", color: HAC.pine, marginBottom: 6 }}>
                    {portal.domain}
                  </div>
                  <p style={{ margin: 0, fontSize: "0.82rem", color: HAC.muted, lineHeight: 1.5 }}>
                    {portal.desc}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL FOOTER + HALF-SUBMERGED FROSTED MONOGRAM WORDMARK */}
      <footer
        style={{
          position: "relative",
          background: HAC.navyDark,
          color: "#FAF8F3",
          padding: "clamp(44px, 6vw, 68px) clamp(16px, 4vw, 36px) 0",
          overflow: "hidden"
        }}
      >
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 28,
              paddingBottom: 34,
              borderBottom: "1px solid rgba(255,255,255,0.14)"
            }}
          >
            <div>
              <div style={{ fontWeight: 850, fontSize: "1.15rem", marginBottom: 8 }}>
                Housing Assistance Council
              </div>
              <p style={{ margin: "0 0 12px", fontSize: "0.85rem", color: "#C6D5E0", lineHeight: 1.6 }}>
                We build homes and communities in rural America. National 501(c)(3) nonprofit and
                certified CDFI serving rural communities since 1971.
              </p>
              <div style={{ fontSize: "0.82rem", color: "#E4ECF2", display: "grid", gap: 4 }}>
                <span>1828 L St. NW, Suite 505, Washington, DC 20036</span>
                <span>
                  Tel:{" "}
                  <a href="tel:+12028428600" style={{ color: HAC.goldBright }}>
                    (202) 842-8600
                  </a>{" "}
                  · Fax: (202) 347-3441
                </span>
                <span>
                  Email:{" "}
                  <a href="mailto:hac@ruralhome.org" style={{ color: HAC.goldBright }}>
                    hac@ruralhome.org
                  </a>
                </span>
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 800, fontSize: "0.9rem", color: HAC.goldBright, marginBottom: 10 }}>
                Core Programs &amp; Portals
              </div>
              <div style={{ display: "grid", gap: 7, fontSize: "0.84rem" }}>
                <a href="#consulting-hub" style={{ color: "#E4ECF2", textDecoration: "none" }}>
                  CDFI Loan Fund &amp; Consulting Hub
                </a>
                <a href="#pdf-library" style={{ color: "#E4ECF2", textDecoration: "none" }}>
                  Taking Stock &amp; Full-Text PDF Search
                </a>
                <a href="https://ruraldatacentral.org/" target="_blank" rel="noreferrer" style={{ color: "#E4ECF2", textDecoration: "none" }}>
                  Rural Data Central ↗
                </a>
                <a href="#data-portals" style={{ color: "#E4ECF2", textDecoration: "none" }}>
                  Veterans Data Central &amp; Heirs Central
                </a>
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 800, fontSize: "0.9rem", color: HAC.goldBright, marginBottom: 10 }}>
                Governance, Accessibility &amp; Crawlers
              </div>
              <div style={{ display: "grid", gap: 7, fontSize: "0.84rem" }}>
                <Link href="/preview/ruralhome/privacy" style={{ color: "#E4ECF2", textDecoration: "none" }}>
                  Privacy Policy, Civil Rights &amp; Equal Opportunity Lender
                </Link>
                <Link href="/preview/ruralhome/404" style={{ color: "#E4ECF2", textDecoration: "none" }}>
                  Helpful Rural Referral 404 Route
                </Link>
                <a href="/preview/ruralhome/sitemap.xml" style={{ color: "#E4ECF2", textDecoration: "none" }}>
                  Audience-Structured XML Sitemap
                </a>
                <a href="/preview/ruralhome/robots.txt" style={{ color: "#E4ECF2", textDecoration: "none" }}>
                  GEO &amp; Search Crawler Policy (robots.txt)
                </a>
              </div>
            </div>
          </div>

          <div
            style={{
              padding: "16px 0 22px",
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 10,
              fontSize: "0.78rem",
              color: "#AEBFD0"
            }}
          >
            <span>
              HAC is an equal opportunity provider, employer, and lender. WCAG 2.2 Level AA
              verified prototype.
            </span>
            <span>Interactive RFP Architecture Prototype · Ruralhome.org Redesign</span>
          </div>
        </div>

        {/* HALF-SUBMERGED FROSTED ARCHITECTURAL WORDMARK */}
        <div
          aria-hidden="true"
          style={{
            position: "relative",
            height: "clamp(58px, 8.5vw, 108px)",
            overflow: "hidden",
            userSelect: "none",
            pointerEvents: "none",
            textAlign: "center"
          }}
        >
          <div
            style={{
              fontSize: "clamp(3.8rem, 13.5vw, 11.2rem)",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 0.86,
              color: "rgba(242, 184, 48, 0.14)",
              filter: "blur(0.6px)"
            }}
          >
            RURALHOME
          </div>
        </div>
      </footer>
    </div>
  );
}
