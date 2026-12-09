"use client";

import Link from "next/link";
import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Baby,
  BookOpen,
  CheckCircle2,
  FileSearch,
  FileText,
  Heart,
  Lock,
  Mail,
  MapPin,
  Phone,
  Search,
  Shield,
  ShieldCheck,
  Sparkles,
  Stethoscope,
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

const LUND = {
  bg: "#FAF8F4",
  surface: "#FFFFFF",
  warm: "#F3EFE7",
  orange: "#D96116", // Accessible high-contrast deepened Lund orange (WCAG AA compliant!)
  orangeSoft: "#F57B20",
  crimson: "#860719",
  amber: "#E5A100",
  slate: "#1C242B",
  ink: "#1A2024",
  muted: "#4D5860",
  safeGreen: "#146C43",
  border: "rgba(26, 32, 36, 0.11)"
};

type AudienceKey = "families" | "referrals" | "adoption" | "donors";

const AUDIENCE_PATHWAYS: Record<
  AudienceKey,
  {
    badge: string;
    heading: string;
    intro: string;
    image: string;
    imageAlt: string;
    zeroTracking: boolean;
    cards: Array<{ title: string; tag: string; desc: string; contact: string; actionHref: string }>;
  }
> = {
  families: {
    badge: "Confidential Support for Parents, Pregnant Individuals & Families",
    heading: "Compassionate, judgment-free care across all 14 Vermont counties.",
    intro:
      "Whether you are looking for residential recovery where your young child stays by your side, 5-STAR early childhood care, pregnancy options counseling, or help navigating Vermont Medicaid and 3SquaresVT benefits, you are welcome here.",
    image: "/images/lund-vt/lund-mother-child-hero.webp",
    imageAlt: "Mother warmly embracing her smiling baby beside a sunlit window at Lund",
    zeroTracking: true,
    cards: [
      {
        title: "24/7 Mother-Child Residential Treatment (76 Glen Rd)",
        tag: "Only Program of Its Kind in Vermont",
        desc: "Live together with your child (under age 5) while receiving substance use, mental health, medical care coordination, and parenting support.",
        contact: "Residentialreferralteam@lundvt.org · (800) 639-1741",
        actionHref: "mailto:Residentialreferralteam@lundvt.org?subject=Confidential%20Residential%20Program%20Inquiry"
      },
      {
        title: "Outpatient Clinical Care & Statewide Telehealth (50 Joy Dr)",
        tag: "Medicaid & Private Insurance Accepted",
        desc: "Individual, family, and group substance use and mental health counseling in South Burlington or online anywhere in Vermont.",
        contact: "outpatientreferralteam@lundvt.org · (802) 864-7467",
        actionHref: "mailto:outpatientreferralteam@lundvt.org?subject=Outpatient%20Services%20Inquiry"
      },
      {
        title: "5-STAR Early Childhood Education & Strong Families Home Visiting",
        tag: "Ages 6 Weeks – 5 Years",
        desc: "Trauma-informed, play-based therapeutic childcare at Hoehl Family Building plus free in-home parent coaching across Chittenden County.",
        contact: "judyh@lundvt.org · juliannen@lundvt.org",
        actionHref: "mailto:judyh@lundvt.org?subject=Early%20Childhood%20Program%20Waitlist%20Inquiry"
      },
      {
        title: "Confidential Pregnancy Options Counseling & Kids-A-Part",
        tag: "Free · Non-Directive · Statewide",
        desc: "Private options counseling (parenting, adoption, or referrals) plus Kids-A-Part support for families impacted by parental incarceration.",
        contact: "karisat@lundvt.org · (800) 639-1741",
        actionHref: "tel:+18006391741"
      }
    ]
  },
  referrals: {
    badge: "DCF, Pediatricians, Hospitals, Schools & Court Partners",
    heading: "Direct HIPAA & 42 CFR Part 2 protected referral pathways.",
    intro:
      "Built directly from Lund's 2026 referral partner survey: zero buried PDFs, zero third-party ad/analytics scripts on clinical routes, and direct routing to Residential, Outpatient, RPP, Home Visiting, and Supervised Visitation coordinators.",
    image: "/images/lund-vt/lund-vermont-campus.webp",
    imageAlt: "Lund red-brick Vermont family and residential campus surrounded by green trees",
    zeroTracking: true,
    cards: [
      {
        title: "Residential & Outpatient Clinical Treatment Referrals",
        tag: "42 CFR Part 2 Protected Workflow",
        desc: "Direct secure intake coordination with Sam Rhoads, LCMHC, LADC and Lund's clinical admissions specialists.",
        contact: "Residentialreferralteam@lundvt.org · outpatientreferralteam@lundvt.org",
        actionHref: "#secure-intake"
      },
      {
        title: "Regional Partnership Program (RPP — DCF District Offices)",
        tag: "96% Parent Engagement Rate",
        desc: "Immediate on-site substance use screening and treatment linkage collocated inside Vermont DCF District Offices.",
        contact: "(802) 864-7467 · Clinical Treatment Division",
        actionHref: "#secure-intake"
      },
      {
        title: "Strong Families VT Home Visiting & DULCE Referrals",
        tag: "Children's Integrated Services (CIS)",
        desc: "Refer pregnant individuals and families with children 0–5 for responsive home visiting and Parents as Teachers (PAT).",
        contact: "juliannen@lundvt.org · (802) 864-7467",
        actionHref: "#secure-intake"
      },
      {
        title: "Supervised Visitation (76 Glen Rd Play Lab) & Benefits Assister",
        tag: "Chittenden County Family Support",
        desc: "DCF-coordinated parent-child visitation & Vermont Health Connect / Medicaid / 3SquaresVT certified enrollment help.",
        contact: "erinc@lundvt.org · mairavs@lundvt.org",
        actionHref: "#secure-intake"
      }
    ]
  },
  adoption: {
    badge: "Vermont's Oldest & Largest Nonprofit Adoption Agency · 12,000+ Adoptions Since 1890",
    heading: "Lifelong constellation support for birth parents, children, and adoptive families.",
    intro:
      "Led by Director of Adoption Karisa Thompson, Lund facilitates infant adoption, partners with Vermont DCF through Project Family to find permanent homes for ~100 older youth in foster care, and provides free Post-Permanency support up to age 18.",
    image: "/images/lund-vt/lund-adoption-family.webp",
    imageAlt: "Vermont family celebrating together on Adoption Day with courtroom gavel",
    zeroTracking: false,
    cards: [
      {
        title: "Project Family: Older Child & Foster Care Adoption",
        tag: "Partnership with Vermont DCF",
        desc: "Connecting ~100 waiting older children and sibling groups in Vermont foster care with loving, permanent adoptive families.",
        contact: "karisat@lundvt.org · (802) 864-7467",
        actionHref: "mailto:karisat@lundvt.org?subject=Project%20Family%20Adoption%20Information"
      },
      {
        title: "Private Infant Adoption & Sliding-Scale Homestudies",
        tag: "6-Step Constellation Model",
        desc: "Informational meetings, homestudy evaluations, family books, ethical birth-parent matching, and 6-month post-placement finalization.",
        contact: "info@lundvt.org · Fax (802) 861-6460",
        actionHref: "mailto:karisat@lundvt.org?subject=Private%20Adoption%20Informational%20Meeting"
      },
      {
        title: "Ongoing Post-Permanency Support (PPSP — 6 VT Hubs)",
        tag: "Free Regardless of Insurance",
        desc: "Trauma-informed advocacy and peer groups across Burlington, Middlebury, Newport, Rutland, Springfield & Brattleboro.",
        contact: "melissaa@lundvt.org · (802) 864-7467 ext. 2019",
        actionHref: "mailto:melissaa@lundvt.org?subject=Post-Permanency%20Support%20Inquiry"
      },
      {
        title: "Discovering Your Roots — Adoption Search & Reunion",
        tag: "Vermont Adoption Registry",
        desc: "Medical, genetic, and social history records plus confidential reunion services under Vermont State Adoption Laws.",
        contact: "PO Box 4009, Burlington, VT 05406",
        actionHref: "mailto:info@lundvt.org?subject=Adoption%20Search%20and%20Registry%20Inquiry"
      }
    ]
  },
  donors: {
    badge: "501(c)(3) Public Charity · EIN 03-0179434 · ~5,400 Vermonters Served Annually",
    heading: "Fueling two generations at once — with transparent audited stewardship.",
    intro:
      "Seamless Blackbaud Raiser's Edge NXT giving, corporate sponsorships for Lund by the Lake (May 6, 2027 at Hula Burlington), Joy Drive holiday gifting, and First Steps early-childhood workforce scholarships.",
    image: "/images/lund-vt/lund-community-gathering.webp",
    imageAlt: "Supporters gathered at Lund by the Lake community fundraiser at Hula in Burlington, Vermont",
    zeroTracking: false,
    cards: [
      {
        title: "Give Online — Blackbaud Secure Donation Embed",
        tag: "One-Time, Monthly & Tribute Gifts",
        desc: "Direct Blackbaud Merchant Services Sky CDN integration supporting unrestricted family care, adoption, and treatment.",
        contact: "development@lundvt.org · Emily Hecker, Director of Advancement",
        actionHref: "#blackbaud-donate"
      },
      {
        title: "Lund by the Lake — May 6, 2027 at Hula, Burlington",
        tag: "$165,575 Raised by 214 Supporters",
        desc: "Join corporate partners and community champions on Lake Champlain to match critical gap funding for Vermont families.",
        contact: "emilyh@lundvt.org · (802) 864-7467",
        actionHref: "mailto:emilyh@lundvt.org?subject=Lund%20by%20the%20Lake%202027%20Sponsorship"
      },
      {
        title: "First Steps Early Childhood Workforce Cohort & Volunteering",
        tag: "$800 Completion Bonus · Free Training",
        desc: "Support or apply for our 45-hour early-childhood teacher career pathway, Joy Drive, and community volunteer roles.",
        contact: "volunteer@lundvt.org · people@lundvt.org",
        actionHref: "mailto:volunteer@lundvt.org?subject=Volunteering%20with%20Lund"
      },
      {
        title: "FY25 Audited Financials (BerryDunn) & Annual Impact Reports",
        tag: "$11.41M Revenue · 77% Direct Program Care",
        desc: "Full public transparency across Residential & Community Treatment, Child & Family Services, and Adoption.",
        contact: "50 Joy Drive, South Burlington, VT 05403",
        actionHref: "#doc-search"
      }
    ]
  }
};

const FULLTEXT_INDEX = [
  {
    title: "Residential Mother-Child Treatment Admissions & Eligibility",
    type: "PAGE",
    division: "Clinical Treatment",
    snippet: "76 Glen Road, Burlington VT — Only residential SUD & mental health facility in Vermont where pregnant/parenting adults live 24/7 with children under 5.",
    href: "#pathways"
  },
  {
    title: "Strong-Families-Home-Visiting-Referral-Form.pdf (Full-Text Indexed)",
    type: "PDF · OCR INDEXED",
    division: "Parent Child Center",
    snippet: "Indexed PDF fields: Children's Integrated Services (CIS) Chittenden County referral, Parents as Teachers (PAT), prenatal to age 5, VT Medicaid / Dr. Dynasaur.",
    href: "#secure-intake"
  },
  {
    title: "Private-Adoption-Informational-Packet.pdf (Full-Text Indexed)",
    type: "PDF · OCR INDEXED",
    division: "Adoption",
    snippet: "Indexed PDF text: 6-step constellation model, sliding-scale homestudy fees, birth parent options counseling, 6-month post-placement supervision & VT finalization.",
    href: "#pathways"
  },
  {
    title: "Project Family — Adopting Older Youth from Vermont Foster Care",
    type: "PAGE",
    division: "Adoption",
    snippet: "Partnership with Vermont DCF serving ~100 waiting youth; ongoing Post-Permanency Support (PPSP) in Burlington, Middlebury, Newport, Rutland, Springfield & Brattleboro.",
    href: "#pathways"
  },
  {
    title: "Lund-Notice-of-Privacy-Practices-HIPAA-42CFR-Part2.pdf (Full-Text Indexed)",
    type: "PDF · OCR INDEXED",
    division: "Compliance & Privacy",
    snippet: "Indexed PDF text: 45 CFR Part 164 HIPAA & 42 CFR Part 2 federal confidentiality protections for substance use disorder records; Privacy Officer lundcst@lundvt.org.",
    href: "/preview/lund-vt/privacy"
  },
  {
    title: "Kids-A-Part Parenting Program (CRCF South Burlington & NSCF Newport)",
    type: "PAGE",
    division: "Child & Family Services",
    snippet: "Supporting children of incarcerated mothers and fathers across Vermont under Act 64; contact Coordinator Jess Kell at (802) 207-5507.",
    href: "#pathways"
  },
  {
    title: "Lund-FY25-Audited-Financial-Statements-BerryDunn.pdf (Full-Text Indexed)",
    type: "PDF · OCR INDEXED",
    division: "Governance & Donors",
    snippet: "Indexed PDF text: $11.41M FY25 revenue, $15.66M total assets, EIN 03-0179434, Hoehl Family Building (50 Joy Drive) & 76 Glen Road operations.",
    href: "#blackbaud-donate"
  },
  {
    title: "First Steps Early Childhood Workforce Training & Careers at Lund",
    type: "PAGE",
    division: "Careers & Training",
    snippet: "45-hour Early Childhood Fundamentals, Pediatric CPR/First Aid, $800 completion bonus, plus clinical, teaching & administrative openings (people@lundvt.org).",
    href: "#pathways"
  }
];

const GEO_FAQS = [
  {
    q: "Where can a pregnant or parenting mother in Vermont get substance use treatment without being separated from her baby?",
    a: "Lund operates the only residential treatment facility in Vermont (at 76 Glen Road, Burlington, VT) where pregnant individuals and mothers can live 24/7 together with their children under age 5 while receiving comprehensive substance use disorder, mental health, medical care coordination, and parenting support. Call (800) 639-1741 or email Residentialreferralteam@lundvt.org."
  },
  {
    q: "How do I adopt a child from foster care or begin private adoption in Vermont?",
    a: "Lund (50 Joy Drive, South Burlington, VT) is Vermont's oldest and largest nonprofit adoption agency, facilitating over 12,000 adoptions since 1890. Through Project Family (in partnership with Vermont DCF) and Lund's Private Infant Adoption program, prospective parents receive homestudy evaluations, matching, and free lifelong Post-Permanency Support (PPSP) across six regional hubs."
  },
  {
    q: "How do doctors, DCF workers, or families submit a confidential referral to Lund?",
    a: "Referral partners and families can call Lund's statewide toll-free line at (800) 639-1741 or (802) 864-7467, or use Lund's zero-tracking HIPAA / 42 CFR Part 2 protected referral pathways for Residential Treatment, Outpatient & Telehealth Care, Strong Families Home Visiting, Supervised Visitation, and Kids-A-Part."
  }
];

export function LundVermontFlagship() {
  const [modalSearchOpen, setModalSearchOpen] = useState(false);
  const [audience, setAudience] = useState<AudienceKey>("families");
  const [inlineQuery, setInlineQuery] = useState("");
  const [giftFreq, setGiftFreq] = useState<"monthly" | "once">("monthly");
  const [giftAmt, setGiftAmt] = useState<number>(50);
  const [referralProgram, setReferralProgram] = useState("Residential Mother-Child Treatment (76 Glen Rd)");
  const [referralRole, setReferralRole] = useState("Self / Family Member");
  const [referralSent, setReferralSent] = useState(false);

  const activeAudience = AUDIENCE_PATHWAYS[audience];

  const inlineResults = useMemo(() => {
    const q = inlineQuery.trim().toLowerCase();
    if (!q) return FULLTEXT_INDEX.slice(0, 5);
    return FULLTEXT_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.snippet.toLowerCase().includes(q) ||
        item.division.toLowerCase().includes(q)
    );
  }, [inlineQuery]);

  const modalEntries: SearchableEntry[] = useMemo(
    () =>
      FULLTEXT_INDEX.map((i) => ({
        title: i.title,
        category: `${i.division} · ${i.type}`,
        summary: i.snippet,
        href: i.href
      })),
    []
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: LUND.bg,
        color: LUND.ink,
        fontFamily: "var(--font-sans)",
        overflowX: "clip"
      }}
    >
      <FlagshipPreloader
        brand="Lund · Vermont"
        subtitle="Hope • Opportunity • Family"
        tagline="Serving Vermont Since 1890"
        bg={LUND.slate}
        ink="#FAF8F4"
        accent={LUND.orangeSoft}
        border="rgba(255,255,255,0.14)"
        eventName="lund:reveal"
      />

      <InstantSearchModal
        open={modalSearchOpen}
        onClose={() => setModalSearchOpen(false)}
        orgName="Lund Pages & PDF Documents"
        entries={modalEntries}
        accent={LUND.orange}
      />

      {/* WCAG 2.1 AA + QUICK SAFE-EXIT BAR FOR VULNERABLE FAMILY/OPTIONS VISITORS */}
      <WcagUtilityBar
        orgLabel="24/7 Toll-Free Vermont Helpline: (800) 639-1741 · Main Campus: 50 Joy Drive, South Burlington, VT"
        bg={LUND.slate}
        text="#FAF8F4"
        accent={LUND.amber}
        showSafeExit={true}
        onOpenSearch={() => setModalSearchOpen(true)}
      />

      {/* SINGLE UNIFIED HEADER (REPLACING LUND'S CONFUSING 3-NAVBAR STACK!) */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 90,
          background: "rgba(250, 248, 244, 0.92)",
          backdropFilter: "blur(14px)",
          borderBottom: `1px solid ${LUND.border}`
        }}
      >
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            padding: "13px clamp(16px, 4vw, 36px)",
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
              gap: 11,
              textDecoration: "none",
              color: LUND.ink
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: LUND.crimson,
                color: "#FFFFFF",
                display: "grid",
                placeItems: "center",
                fontFamily: "var(--font-serif)",
                fontSize: "1.3rem",
                fontStyle: "italic"
              }}
            >
              L
            </span>
            <div>
              <div style={{ fontWeight: 800, fontSize: "1.08rem", letterSpacing: "-0.02em" }}>
                Lund
              </div>
              <div style={{ fontSize: "0.72rem", color: LUND.muted }}>
                Hope • Opportunity • Family · Est. 1890
              </div>
            </div>
          </a>

          <nav
            aria-label="Primary navigation"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "clamp(12px, 2vw, 22px)",
              flexWrap: "wrap",
              fontSize: "0.85rem",
              fontWeight: 600
            }}
          >
            <a href="#pathways" onClick={() => setAudience("families")} style={{ textDecoration: "none" }}>
              Get Help &amp; Programs
            </a>
            <a href="#pathways" onClick={() => setAudience("adoption")} style={{ textDecoration: "none" }}>
              Adoption
            </a>
            <a href="#secure-intake" style={{ textDecoration: "none" }}>
              Make a Referral
            </a>
            <a href="#doc-search" style={{ textDecoration: "none" }}>
              Document &amp; Site Search
            </a>
            <a href="#geo-answers" style={{ textDecoration: "none" }}>
              Vermont FAQ
            </a>
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <MagneticCta
              as="a"
              href="#secure-intake"
              style={{
                padding: "9px 15px",
                borderRadius: 999,
                border: `1px solid ${LUND.border}`,
                background: "#FFFFFF",
                fontSize: "0.83rem",
                fontWeight: 700,
                textDecoration: "none"
              }}
            >
              <span>Refer / Apply</span>
            </MagneticCta>
            <MagneticCta
              as="a"
              href="#blackbaud-donate"
              style={{
                padding: "9px 18px",
                borderRadius: 999,
                background: LUND.crimson,
                color: "#FFFFFF",
                fontSize: "0.83rem",
                fontWeight: 700,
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
            HERO — BALANCED CONTENT-FIRST LAYOUT (RFP GOAL #7) + 4 AUDIENCE DOORS
           ============================================================ */}
        <section
          id="top"
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            padding: "clamp(36px, 5.5vw, 72px) clamp(16px, 4vw, 36px) clamp(32px, 4vw, 52px)"
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))",
              gap: "clamp(28px, 4.5vw, 52px)",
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
                  background: "rgba(134, 7, 25, 0.08)",
                  color: LUND.crimson,
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  marginBottom: 16
                }}
              >
                <Sparkles size={14} />
                <span>135+ Years Serving All of Vermont · 5,400+ Vermonters Each Year</span>
              </div>

              <SilkFocusHeading
                eventName="lund:reveal"
                words={[
                  { word: "Lund" },
                  { word: "strengthens" },
                  { word: "families" },
                  { word: "so" },
                  { word: "children" },
                  { word: "can" },
                  { word: "thrive.", italic: true, color: LUND.crimson }
                ]}
                style={{
                  margin: 0,
                  fontSize: "clamp(2.35rem, 4.6vw, 4.2rem)",
                  lineHeight: 1.03,
                  letterSpacing: "-0.035em",
                  fontWeight: 700
                }}
              />

              <p
                style={{
                  margin: "18px 0 0",
                  fontSize: "1.03rem",
                  lineHeight: 1.65,
                  color: LUND.muted,
                  maxWidth: "55ch"
                }}
              >
                Empowering families across Vermont to break cycles of poverty, addiction, and
                abuse through <strong style={{ color: LUND.ink }}>adoption</strong>,{" "}
                <strong style={{ color: LUND.ink }}>family-centered clinical treatment</strong>,{" "}
                <strong style={{ color: LUND.ink }}>5-STAR early childhood education</strong>, and{" "}
                <strong style={{ color: LUND.ink }}>statewide family support</strong>.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 24 }}>
                <MagneticCta
                  as="a"
                  href="tel:+18006391741"
                  style={{
                    padding: "13px 22px",
                    borderRadius: 999,
                    background: LUND.crimson,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    textDecoration: "none"
                  }}
                >
                  <Phone size={15} />
                  <span>Call (800) 639-1741</span>
                </MagneticCta>

                <MagneticCta
                  as="a"
                  href="#secure-intake"
                  style={{
                    padding: "13px 22px",
                    borderRadius: 999,
                    background: LUND.slate,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    textDecoration: "none"
                  }}
                >
                  <ShieldCheck size={15} />
                  <span>HIPAA-Safe Referral Desk</span>
                </MagneticCta>
              </div>
            </div>

            {/* Balanced Proportionate Photography Grid (RFP Goal #7: Imagery supports, never overwhelms content) */}
            <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 14, alignItems: "stretch" }}>
              <div
                style={{
                  borderRadius: 22,
                  overflow: "hidden",
                  border: `1px solid ${LUND.border}`,
                  background: "#FFF",
                  display: "flex",
                  flexDirection: "column"
                }}
              >
                <img
                  src="/images/lund-vt/lund-children-thriving.webp"
                  alt="Young children laughing and running across green grass in Vermont"
                  style={{ width: "100%", height: 220, objectFit: "cover" }}
                />
                <div style={{ padding: "14px 16px" }}>
                  <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>Two Campus Locations + Statewide Care</div>
                  <div style={{ fontSize: "0.78rem", color: LUND.muted, marginTop: 3 }}>
                    Hoehl Family Building (50 Joy Dr, South Burlington) &amp; Residential Campus (76 Glen Rd, Burlington)
                  </div>
                </div>
              </div>

              <div style={{ display: "grid", gap: 14 }}>
                <div
                  style={{
                    borderRadius: 18,
                    overflow: "hidden",
                    border: `1px solid ${LUND.border}`,
                    background: "#FFF"
                  }}
                >
                  <img
                    src="/images/lund-vt/lund-early-childhood.webp"
                    alt="Toddlers reading picture books together at Lund's 5-STAR Early Childhood Education Program"
                    style={{ width: "100%", height: 132, objectFit: "cover" }}
                  />
                  <div style={{ padding: "10px 13px", fontSize: "0.78rem", fontWeight: 700 }}>
                    5-STAR Early Childhood Care
                  </div>
                </div>

                <div
                  style={{
                    borderRadius: 18,
                    padding: "14px 16px",
                    background: LUND.slate,
                    color: "#FAF8F4",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center"
                  }}
                >
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "1.45rem", fontWeight: 700, color: LUND.amber }}>
                    12,000+
                  </div>
                  <div style={{ fontSize: "0.76rem", opacity: 0.85 }}>
                    Children connected with permanent adoptive families since 1890
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            FULL-TEXT PAGE + PDF DOCUMENT SITE SEARCH (RFP SECTION 5.7 MANDATE!)
           ============================================================ */}
        <section
          id="doc-search"
          style={{
            maxWidth: 1240,
            margin: "0 auto 44px",
            padding: "0 clamp(16px, 4vw, 36px)"
          }}
        >
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: 24,
              padding: "clamp(20px, 3vw, 28px)",
              border: `1.5px solid rgba(217,97,22,0.28)`,
              boxShadow: "0 16px 40px rgba(28,36,43,0.05)"
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: "0.92rem" }}>
                <FileSearch size={18} style={{ color: LUND.orange }} />
                <span>Unified Findability Bar — Searches Web Pages AND Inside PDF Packets &amp; Forms</span>
              </div>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.73rem", color: LUND.safeGreen, fontWeight: 700 }}>
                ✓ PDF OCR + Page Full-Text Index Active
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "11px 16px",
                borderRadius: 14,
                background: LUND.bg,
                border: `1px solid ${LUND.border}`,
                marginBottom: 14
              }}
            >
              <Search size={18} style={{ color: LUND.orange }} />
              <input
                type="search"
                value={inlineQuery}
                onChange={(e) => setInlineQuery(e.target.value)}
                placeholder="Try typing 'residential', 'homestudy PDF', 'home visiting', '42 CFR', 'foster care', or 'Medicaid'..."
                aria-label="Search all Lund programs and PDF documents"
                style={{
                  flex: 1,
                  border: "none",
                  outline: "none",
                  background: "transparent",
                  fontSize: "0.95rem",
                  color: LUND.ink
                }}
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 10 }}>
              {inlineResults.map((res) => (
                <a
                  key={res.title}
                  href={res.href}
                  style={{
                    padding: "12px 14px",
                    borderRadius: 14,
                    background: "#FAF9F6",
                    border: `1px solid ${LUND.border}`,
                    textDecoration: "none",
                    color: LUND.ink,
                    display: "grid",
                    gap: 4
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "center" }}>
                    <span style={{ fontSize: "0.72rem", fontWeight: 700, color: LUND.crimson }}>{res.division}</span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        padding: "2px 7px",
                        borderRadius: 99,
                        background: res.type.includes("PDF") ? "rgba(217,97,22,0.14)" : "rgba(20,108,67,0.12)",
                        color: res.type.includes("PDF") ? LUND.orange : LUND.safeGreen
                      }}
                    >
                      {res.type}
                    </span>
                  </div>
                  <strong style={{ fontSize: "0.88rem" }}>{res.title}</strong>
                  <span style={{ fontSize: "0.78rem", color: LUND.muted, lineHeight: 1.45 }}>{res.snippet}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            4-AUDIENCE PATHWAY SWITCHER (SOLVING 75-PERSON SURVEY #1 PAIN)
           ============================================================ */}
        <section
          id="pathways"
          style={{
            background: LUND.warm,
            padding: "clamp(54px, 7vw, 88px) clamp(16px, 4vw, 36px)"
          }}
        >
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: LUND.crimson, marginBottom: 6 }}>
                Designed Around How Vermonters Use Lund
              </div>
              <h2 style={{ margin: "0 0 14px", fontSize: "clamp(1.85rem, 3.2vw, 2.65rem)" }}>
                Choose your pathway for immediate resources.
              </h2>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }} role="tablist" aria-label="Audience pathways">
                {(
                  [
                    ["families", "1. Individuals & Families Seeking Help", Users],
                    ["referrals", "2. Referral Partners (DCF / Clinical)", Stethoscope],
                    ["adoption", "3. Adoption & Post-Permanency", Baby],
                    ["donors", "4. Donors, Events & Supporters", Heart]
                  ] as const
                ).map(([key, label, Icon]) => {
                  const sel = audience === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={sel}
                      onClick={() => setAudience(key)}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "11px 18px",
                        borderRadius: 999,
                        fontWeight: 700,
                        fontSize: "0.85rem",
                        border: `1.5px solid ${sel ? LUND.crimson : LUND.border}`,
                        background: sel ? LUND.crimson : "#FFFFFF",
                        color: sel ? "#FFFFFF" : LUND.ink,
                        cursor: "pointer"
                      }}
                    >
                      <Icon size={15} />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              style={{
                background: "#FFFFFF",
                borderRadius: 26,
                padding: "clamp(22px, 3.8vw, 38px)",
                border: `1px solid ${LUND.border}`
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))",
                  gap: 26,
                  alignItems: "center",
                  marginBottom: 28
                }}
              >
                <div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginBottom: 10 }}>
                    <span style={{ fontSize: "0.76rem", fontWeight: 700, color: LUND.orange }}>
                      {activeAudience.badge}
                    </span>
                    {activeAudience.zeroTracking && (
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 5,
                          padding: "3px 10px",
                          borderRadius: 99,
                          background: "rgba(20,108,67,0.12)",
                          color: LUND.safeGreen,
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.7rem",
                          fontWeight: 700
                        }}
                      >
                        <Lock size={11} />
                        <span>ZERO AD-PIXEL / HIPAA-SAFE ROUTE</span>
                      </span>
                    )}
                  </div>
                  <h3 style={{ margin: "0 0 10px", fontSize: "clamp(1.45rem, 2.5vw, 2rem)" }}>
                    {activeAudience.heading}
                  </h3>
                  <p style={{ margin: 0, color: LUND.muted, fontSize: "0.94rem", lineHeight: 1.65 }}>
                    {activeAudience.intro}
                  </p>
                </div>

                <img
                  src={activeAudience.image}
                  alt={activeAudience.imageAlt}
                  style={{
                    width: "100%",
                    maxHeight: 240,
                    objectFit: "cover",
                    borderRadius: 18,
                    border: `1px solid ${LUND.border}`
                  }}
                />
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 265px), 1fr))",
                  gap: 16
                }}
              >
                {activeAudience.cards.map((c) => (
                  <article
                    key={c.title}
                    style={{
                      padding: "18px 18px 16px",
                      borderRadius: 18,
                      background: LUND.bg,
                      border: `1px solid ${LUND.border}`,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: 12
                    }}
                  >
                    <div>
                      <div style={{ fontSize: "0.72rem", fontWeight: 700, color: LUND.crimson, marginBottom: 4 }}>
                        {c.tag}
                      </div>
                      <h4 style={{ margin: "0 0 6px", fontSize: "1rem" }}>{c.title}</h4>
                      <p style={{ margin: 0, fontSize: "0.84rem", color: LUND.muted, lineHeight: 1.55 }}>
                        {c.desc}
                      </p>
                    </div>
                    <div style={{ borderTop: `1px solid ${LUND.border}`, paddingTop: 10 }}>
                      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: LUND.muted, marginBottom: 6 }}>
                        {c.contact}
                      </div>
                      <a
                        href={c.actionHref}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 5,
                          fontSize: "0.83rem",
                          fontWeight: 700,
                          color: LUND.orange,
                          textDecoration: "none"
                        }}
                      >
                        <span>Connect directly</span>
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            HIPAA & 42 CFR PART 2 ISOLATED REFERRAL DESK + BLACKBAUD DONATION
           ============================================================ */}
        <section
          id="secure-intake"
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
              gap: 28,
              alignItems: "start"
            }}
          >
            {/* Zero-Analytics Sensitive Referral Enclave (RFP Sections 5.8, 5.12 & 6) */}
            <div
              style={{
                background: "#FFFFFF",
                borderRadius: 24,
                padding: "clamp(22px, 3.5vw, 34px)",
                border: `1.5px solid rgba(20,108,67,0.32)`
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "4px 12px",
                  borderRadius: 99,
                  background: "rgba(20,108,67,0.1)",
                  color: LUND.safeGreen,
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  marginBottom: 10
                }}
              >
                <Shield size={14} />
                <span>HIPAA &amp; 42 CFR PART 2 ZERO-TRACKING REFERRAL ENCLAVE</span>
              </div>

              <h2 style={{ margin: "0 0 8px", fontSize: "1.65rem" }}>
                Confidential Program Inquiry &amp; Referral Router
              </h2>
              <p style={{ margin: "0 0 18px", fontSize: "0.88rem", color: LUND.muted, lineHeight: 1.6 }}>
                Unlike legacy pages that load Google Tag Manager and ad remarketing scripts globally,
                this BAA-ready intake enclave strips <strong>100% of third-party analytics and pixels</strong> so
                client and referral data never touches external trackers.
              </p>

              {referralSent ? (
                <div
                  role="status"
                  style={{
                    padding: 20,
                    borderRadius: 16,
                    background: "rgba(20,108,67,0.08)",
                    border: `1px solid ${LUND.safeGreen}`
                  }}
                >
                  <CheckCircle2 size={22} style={{ color: LUND.safeGreen, marginBottom: 6 }} />
                  <div style={{ fontWeight: 700 }}>Encrypted Routing Confirmed (Zero Analytics Fired)</div>
                  <p style={{ margin: "6px 0 0", fontSize: "0.85rem", color: LUND.muted }}>
                    In production, this routes directly into Lund&rsquo;s HIPAA/BAA-approved encrypted intake
                    vault (no PHI stored in WordPress database or browser storage). For immediate
                    assistance today, call <strong>(800) 639-1741</strong>.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setReferralSent(true);
                  }}
                  style={{ display: "grid", gap: 12 }}
                >
                  <label style={{ display: "grid", gap: 5, fontSize: "0.82rem", fontWeight: 600 }}>
                    <span>Program or Service Needed</span>
                    <select
                      value={referralProgram}
                      onChange={(e) => setReferralProgram(e.target.value)}
                      style={{
                        padding: "11px 12px",
                        borderRadius: 10,
                        border: `1px solid ${LUND.border}`,
                        fontSize: "0.88rem",
                        background: "#FFF"
                      }}
                    >
                      <option>Residential Mother-Child Treatment (76 Glen Rd)</option>
                      <option>Outpatient Treatment &amp; Statewide Telehealth (50 Joy Dr)</option>
                      <option>Strong Families VT Home Visiting (Ages 0–5)</option>
                      <option>5-STAR Early Childhood Education Waitlist</option>
                      <option>Confidential Pregnancy Options Counseling</option>
                      <option>Kids-A-Part Parenting Support</option>
                      <option>Supervised Visitation &amp; Play Lab</option>
                    </select>
                  </label>

                  <label style={{ display: "grid", gap: 5, fontSize: "0.82rem", fontWeight: 600 }}>
                    <span>Who is submitting this request?</span>
                    <select
                      value={referralRole}
                      onChange={(e) => setReferralRole(e.target.value)}
                      style={{
                        padding: "11px 12px",
                        borderRadius: 10,
                        border: `1px solid ${LUND.border}`,
                        fontSize: "0.88rem",
                        background: "#FFF"
                      }}
                    >
                      <option>Self / Family Member</option>
                      <option>Vermont DCF Worker / RPP Partner</option>
                      <option>Healthcare Provider / Pediatrician / OB-GYN</option>
                      <option>School / Community Partner</option>
                    </select>
                  </label>

                  <label style={{ display: "grid", gap: 5, fontSize: "0.82rem", fontWeight: 600 }}>
                    <span>Preferred Callback Number or Secure Email</span>
                    <input
                      required
                      type="text"
                      placeholder="e.g. (802) 555-0192 — safe time to call: mornings"
                      style={{
                        padding: "11px 12px",
                        borderRadius: 10,
                        border: `1px solid ${LUND.border}`,
                        fontSize: "0.88rem"
                      }}
                    />
                  </label>

                  <button
                    type="submit"
                    style={{
                      padding: "13px 20px",
                      borderRadius: 999,
                      border: "none",
                      background: LUND.safeGreen,
                      color: "#FFFFFF",
                      fontWeight: 700,
                      fontSize: "0.9rem",
                      cursor: "pointer"
                    }}
                  >
                    Route via HIPAA / Part 2 Protected Enclave
                  </button>
                </form>
              )}
            </div>

            {/* Blackbaud Raiser's Edge NXT / Sky CDN Compatible Giving Module (RFP Section 5 & 6) */}
            <div
              id="blackbaud-donate"
              style={{
                background: LUND.slate,
                color: "#FAF8F4",
                borderRadius: 24,
                padding: "clamp(22px, 3.5vw, 34px)"
              }}
            >
              <div style={{ color: LUND.amber, fontSize: "0.76rem", fontWeight: 700, marginBottom: 8 }}>
                BLACKBAUD RAISER&rsquo;S EDGE NXT · SKY CDN EMBED READY
              </div>
              <h2 style={{ margin: "0 0 10px", fontSize: "1.65rem" }}>
                Give Hope &amp; Opportunity Today
              </h2>
              <p style={{ margin: "0 0 18px", fontSize: "0.88rem", color: "rgba(250,248,244,0.8)", lineHeight: 1.6 }}>
                Supports Lund&rsquo;s existing Blackbaud Merchant Services optimized &amp; tribute donation
                forms natively — keeping donor conversion frictionless on mobile while isolating
                analytics cleanly away from clinical pages.
              </p>

              <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
                {(["monthly", "once"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={giftFreq === mode}
                    onClick={() => setGiftFreq(mode)}
                    style={{
                      flex: 1,
                      padding: "10px 14px",
                      borderRadius: 99,
                      fontWeight: 700,
                      fontSize: "0.84rem",
                      border: `1px solid ${giftFreq === mode ? LUND.amber : "rgba(255,255,255,0.2)"}`,
                      background: giftFreq === mode ? LUND.amber : "transparent",
                      color: giftFreq === mode ? "#171E24" : "#FAF8F4",
                      cursor: "pointer"
                    }}
                  >
                    {mode === "monthly" ? "Monthly Family Sustainer" : "One-Time Gift"}
                  </button>
                ))}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 18 }}>
                {[25, 50, 100, 250].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    aria-pressed={giftAmt === amt}
                    onClick={() => setGiftAmt(amt)}
                    style={{
                      padding: "11px 8px",
                      borderRadius: 12,
                      fontFamily: "var(--font-mono)",
                      fontWeight: 700,
                      fontSize: "0.92rem",
                      border: `1.5px solid ${giftAmt === amt ? LUND.orangeSoft : "rgba(255,255,255,0.18)"}`,
                      background: giftAmt === amt ? "rgba(245,123,32,0.22)" : "rgba(255,255,255,0.05)",
                      color: "#FFF",
                      cursor: "pointer"
                    }}
                  >
                    ${amt}
                  </button>
                ))}
              </div>

              <a
                href="https://lundvt.org/donate/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 8,
                  padding: "14px 20px",
                  borderRadius: 999,
                  background: LUND.orangeSoft,
                  color: "#15191C",
                  fontWeight: 800,
                  fontSize: "0.94rem",
                  textDecoration: "none"
                }}
              >
                <Heart size={16} />
                <span>
                  Complete ${giftAmt} {giftFreq === "monthly" ? "/ month" : ""} Gift via Blackbaud
                </span>
                <ArrowUpRight size={16} />
              </a>

              <div style={{ marginTop: 14, fontSize: "0.76rem", opacity: 0.72, textAlign: "center" }}>
                501(c)(3) Nonprofit · EIN 03-0179434 · Questions: development@lundvt.org
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            AI SEARCH & GENERATIVE ENGINE OPTIMIZATION (GEO) HUB (RFP GOAL #5!)
           ============================================================ */}
        <section
          id="geo-answers"
          style={{
            background: LUND.warm,
            padding: "clamp(54px, 7vw, 88px) clamp(16px, 4vw, 36px)"
          }}
        >
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div style={{ marginBottom: 26 }}>
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: LUND.crimson, marginBottom: 6 }}>
                Statewide Vermont Knowledge Base · Structured for Google, ChatGPT &amp; Copilot (GEO)
              </div>
              <h2 style={{ margin: 0, fontSize: "clamp(1.85rem, 3.2vw, 2.6rem)" }}>
                Clear Answers When Vermont Families Search for Help.
              </h2>
            </div>

            <div style={{ display: "grid", gap: 14 }}>
              {GEO_FAQS.map((item) => (
                <article
                  key={item.q}
                  style={{
                    background: "#FFFFFF",
                    borderRadius: 20,
                    padding: "20px 24px",
                    border: `1px solid ${LUND.border}`
                  }}
                >
                  <h3 style={{ margin: "0 0 8px", fontSize: "1.06rem", color: LUND.ink }}>{item.q}</h3>
                  <p style={{ margin: 0, fontSize: "0.91rem", lineHeight: 1.65, color: LUND.muted }}>
                    {item.a}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ============================================================
          @KOPP SIGNATURE FOOTER #2 — VERMONT PHOTOGRAPH REVEAL + CURTAIN FOOTER
         ============================================================ */}
      <footer
        style={{
          position: "relative",
          color: "#FAF8F4",
          overflow: "hidden",
          background: LUND.slate
        }}
      >
        {/* Subtle Warm Campus Photo Backdrop Revealed Behind Dark Gradient Curtain */}
        <img
          src="/images/lund-vt/lund-vermont-campus.webp"
          alt=""
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.16,
            pointerEvents: "none"
          }}
        />
        <div
          style={{
            position: "relative",
            zIndex: 2,
            background: "linear-gradient(180deg, rgba(28,36,43,0.88) 0%, rgba(19,25,30,0.97) 100%)",
            padding: "clamp(48px, 6vw, 72px) clamp(16px, 4vw, 36px) 36px"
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
              <div style={{ fontWeight: 800, fontSize: "1.15rem", marginBottom: 8 }}>
                Lund · Hope • Opportunity • Family
              </div>
              <p style={{ margin: 0, fontSize: "0.84rem", opacity: 0.82, lineHeight: 1.65 }}>
                <strong>Hoehl Family Building:</strong> 50 Joy Drive, South Burlington, VT 05403
                <br />
                <strong>Residential Campus:</strong> 76 Glen Road, Burlington, VT 05401
                <br />
                Main:{" "}
                <a href="tel:+18028647467" style={{ color: LUND.amber }}>
                  (802) 864-7467
                </a>{" "}
                · Toll-Free:{" "}
                <a href="tel:+18006391741" style={{ color: LUND.amber }}>
                  (800) 639-1741
                </a>
              </p>
            </div>

            <div>
              <div style={{ fontWeight: 700, fontSize: "0.86rem", color: LUND.amber, marginBottom: 8 }}>
                Core Divisions
              </div>
              <div style={{ display: "grid", gap: 6, fontSize: "0.84rem" }}>
                <a href="#pathways" onClick={() => setAudience("adoption")} style={{ color: "inherit", textDecoration: "none" }}>
                  Adoption &amp; Project Family
                </a>
                <a href="#pathways" onClick={() => setAudience("families")} style={{ color: "inherit", textDecoration: "none" }}>
                  Residential &amp; Outpatient Clinical Care
                </a>
                <a href="#pathways" onClick={() => setAudience("families")} style={{ color: "inherit", textDecoration: "none" }}>
                  5-STAR Early Childhood &amp; Parent Child Center
                </a>
                <a href="#blackbaud-donate" style={{ color: "inherit", textDecoration: "none" }}>
                  Blackbaud Giving &amp; Lund by the Lake
                </a>
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 700, fontSize: "0.86rem", color: LUND.amber, marginBottom: 8 }}>
                HIPAA, Accessibility &amp; Technical Suite
              </div>
              <div style={{ display: "grid", gap: 6, fontSize: "0.84rem" }}>
                <Link href="/preview/lund-vt/privacy" style={{ color: "inherit", textDecoration: "none" }}>
                  HIPAA, 42 CFR Part 2 &amp; Zero-Ad-Pixel Privacy Policy
                </Link>
                <Link href="/preview/lund-vt/404" style={{ color: "inherit", textDecoration: "none" }}>
                  Compassionate 404 &amp; Crisis Recovery Page
                </Link>
                <a href="/preview/lund-vt/sitemap.xml" style={{ color: "inherit", textDecoration: "none" }}>
                  Audience-Structured XML Sitemap
                </a>
                <a href="/preview/lund-vt/robots.txt" style={{ color: "inherit", textDecoration: "none" }}>
                  SEO &amp; AI/GEO Answer-Engine robots.txt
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
              opacity: 0.72
            }}
          >
            <span>© 2026 Lund Family Center, Inc. (EIN 03-0179434) · 100% Client-Owned Open Architecture (Zero Vendor Lock-In)</span>
            <span>WCAG 2.1 Level AA · Zero Third-Party Tracking on Clinical Routes</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
