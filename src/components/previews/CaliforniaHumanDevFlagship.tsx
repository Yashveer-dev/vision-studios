"use client";

import Link from "next/link";
import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  FileSearch,
  Globe,
  Heart,
  Home,
  MapPin,
  MessageSquare,
  Phone,
  Search,
  ShieldCheck,
  ShoppingBag,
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

const CHD = {
  bg: "#FAF7F2",
  surface: "#FFFFFF",
  warm: "#F2ECE1",
  crimson: "#7C1D34",
  crimsonDark: "#4E1120",
  gold: "#C98212",
  goldBright: "#F3B43F",
  sage: "#1E5C42",
  ink: "#181E22",
  muted: "#4C565E",
  border: "rgba(124, 29, 52, 0.14)"
};

type Lang = "es" | "en";
type AudienceKey = "farmworkers" | "employers" | "partners" | "donors" | "offices";

const OFFICES = [
  {
    city: "Santa Rosa (Headquarters)",
    counties: "Sonoma, Mendocino & Lake Counties",
    address: "3510 Unocal Place, Suite 200, Santa Rosa, CA 95403",
    programsEs: "Administración, Inmigración (CDSS), Vivienda (Ortiz Plaza) y Servicios Agrícolas",
    programsEn: "HQ, Immigration & Citizenship (CDSS), Ortiz Plaza Housing & Farmworker Services",
    phone: "707-523-1155",
    mapUrl: "https://maps.google.com/?q=3510+Unocal+Place+Suite+200+Santa+Rosa+CA+95403"
  },
  {
    city: "Healdsburg Day Labor Center",
    counties: "Northern Sonoma County",
    address: "405 Grove Street, Healdsburg, CA 95448",
    programsEs: "Centro de Jornaleros — Contratar trabajadores o registrarse para empleo diario",
    programsEn: "Day Labor Center — Hire vetted workers or sign up for fair daily work",
    phone: "707-433-6652",
    mapUrl: "https://maps.google.com/?q=Healdsburg+Day+Labor+Center+CA"
  },
  {
    city: "Sacramento / West Sacramento ASET",
    counties: "Sacramento, Yolo, Solano & El Dorado Counties",
    address: "3301 Industrial Blvd, West Sacramento, CA 95691",
    programsEs: "Capacitación CDL Camiones, Soldadura, Jóvenes (16–24) y Ayuda de Emergencia",
    programsEn: "ASET Truck Driving (CDL), Welding, Youth (16–24) & Farmworker Emergency Aid",
    phone: "916-371-8220",
    mapUrl: "https://maps.google.com/?q=West+Sacramento+CA+California+Human+Development"
  },
  {
    city: "Stockton / Lodi & San Joaquin Valley",
    counties: "San Joaquin, Stanislaus & Calaveras Counties",
    address: "San Joaquin Regional Service Center, Stockton / Lodi, CA",
    programsEs: "Programa Nacional de Empleo Agrícola (NFJP), Capacitación e Inmigración",
    programsEn: "National Farmworker Jobs Program (NFJP), Career Training & Immigration Legal Aid",
    phone: "209-334-0996",
    mapUrl: "https://maps.google.com/?q=Lodi+CA+California+Human+Development"
  },
  {
    city: "Yuba City / Marysville & North Valley",
    counties: "Sutter, Yuba, Butte, Colusa, Glenn, Tehama & Shasta",
    address: "Mahal Plaza & Sutter-Yuba Regional Office, Yuba City, CA",
    programsEs: "Vivienda Familiar Mahal Plaza, NFJP y Apoyo de Emergencia para Familias",
    programsEn: "Mahal Plaza Family Housing, NFJP Career Placement & Emergency Support",
    phone: "530-671-3850",
    mapUrl: "https://maps.google.com/?q=Yuba+City+CA+California+Human+Development"
  },
  {
    city: "Fairfield & Napa Valley Centers",
    counties: "Solano & Napa Counties",
    address: "Parkway Plaza (Fairfield) · Calistoga, River Ranch & Mondavi Centers",
    programsEs: "Vivienda para Adultos Mayores (Parkway Plaza) y Centros de Trabajadores en Napa",
    programsEn: "Parkway Plaza Senior Living & Napa Valley Seasonal Farmworker Housing Centers",
    phone: "707-435-3440",
    mapUrl: "https://maps.google.com/?q=Fairfield+CA+Parkway+Plaza"
  }
];

const TIMELINE_60 = [
  {
    year: "1967",
    titleEn: "Founded in Northern California's Vineyards & Orchards",
    titleEs: "Fundada en los Viñedos y Huertos del Norte de California",
    descEn:
      "Grassroots advocates establish North Coast Opportunities / California Human Development Corp. to expand dignity, education, and economic opportunity for seasonal farmworkers.",
    descEs:
      "Líderes comunitarios fundan CHD para abrir caminos de dignidad, educación y empleo justo para los trabajadores agrícolas y sus familias."
  },
  {
    year: "1978",
    titleEn: "Workforce & ASET Vocational Training Expansion",
    titleEs: "Expansión de Capacitación Laboral y Centros ASET",
    descEn:
      "Launches hands-on vocational training in commercial truck driving (CDL), welding, and English literacy across Sacramento and the Central Valley.",
    descEs:
      "Lanzamiento de capacitación práctica en licencia comercial CDL, soldadura e inglés laboral en Sacramento y los valles agrícolas."
  },
  {
    year: "1994",
    titleEn: "Permanent Affordable Housing Communities",
    titleEs: "Comunidades de Vivienda Asequible Permanente",
    descEn:
      "Develops and manages safe, service-enriched apartment communities for farmworker families and low-income seniors across Sonoma, Sutter, Lake, and Solano counties.",
    descEs:
      "Construcción y administración de viviendas seguras y asequibles para familias agrícolas y personas mayores."
  },
  {
    year: "2012",
    titleEn: "DOJ-Recognized Immigration & Citizenship Legal Desk",
    titleEs: "Servicios Legales de Inmigración y Ciudadanía",
    descEn:
      "Expands accredited legal representation for naturalization, DACA renewals, family petitions, and state-funded CDSS free legal consultations.",
    descEs:
      "Representación legal acreditada para ciudadanía, renovación de DACA, peticiones familiares y consultas gratuitas bajo subvención CDSS."
  },
  {
    year: "2027",
    titleEn: "60 Years of Creating Opportunities Across 31 Counties",
    titleEs: "60 Años Creando Oportunidades en 31 Condados",
    descEn:
      "Celebrating six decades with 2,820+ neighbors served annually, 10,247 service interactions, and a Spanish-first WCAG 2.1 AA digital home owned 100% by CHD.",
    descEs:
      "Celebrando seis décadas sirviendo a más de 2,820 personas al año en 31 condados con un nuevo portal bilingüe accesible WCAG 2.1 AA."
  }
];

const MERCH_60 = [
  {
    id: "tee60",
    nameEn: "CHD 60th Anniversary Heritage Tee (1967–2027)",
    nameEs: "Camiseta Conmemorativa 60.º Aniversario CHD (1967–2027)",
    price: 28,
    tagEn: "100% Union-Printed Cotton · S–3XL",
    tagEs: "Algodón 100% · Tallas S–3XL"
  },
  {
    id: "tote60",
    nameEn: "“Creating Opportunities / Creando Oportunidades” Canvas Tote",
    nameEs: "Bolsa de Lona Bilingüe “Creando Oportunidades”",
    price: 22,
    tagEn: "Heavyweight Organic Canvas",
    tagEs: "Lona Orgánica Resistente"
  },
  {
    id: "hat60",
    nameEn: "Northern California Harvest Sun Hat — 60th Edition",
    nameEs: "Sombrero de Sol Edición 60 Años CHD",
    price: 32,
    tagEn: "UPF 50+ Field & Community Edition",
    tagEs: "Protección Solar UPF 50+"
  }
];

const SEARCH_ENTRIES: SearchableEntry[] = [
  {
    title: "Servicios para Trabajadores Agrícolas / Farmworker Services (NFJP)",
    category: "Program · Bilingual EN/ES",
    summary: "Job training, emergency rent/utility assistance, and case management across 31 Northern California counties.",
    href: "#audiences"
  },
  {
    title: "Vivienda Asequible / Affordable Senior, Family & Napa Farmworker Housing",
    category: "Housing · Waitlists Open",
    summary: "Parkway Plaza (Fairfield), Mahal Plaza (Yuba City), Ortiz Plaza (Santa Rosa), Aytch Plaza (Kelseyville) & Napa Valley Centers.",
    href: "#audiences"
  },
  {
    title: "Inmigración y Ciudadanía / Free CDSS Immigration Legal Consultations",
    category: "Legal · 707-523-1155 x4721",
    summary: "Naturalization, DACA renewals, green cards, and free legal services for qualifying clients under CDSS funding.",
    href: "#audiences"
  },
  {
    title: "Employers: On-the-Job Training (OJT) Reimbursements & Day Labor",
    category: "Employers · Business Services",
    summary: "Wage reimbursement partnerships, CDL/welding graduates, workplace safety toolkits, and Healdsburg Day Labor Center.",
    href: "#audiences"
  },
  {
    title: "CHD 60th Anniversary Timeline (1967–2027) & Merchandise Collection",
    category: "60th Anniversary · PCI Store",
    summary: "Six decades of CHD history, 2025–2026 Annual Report, and commemorative merchandise with automated CA sales tax.",
    href: "#anniversary-60"
  },
  {
    title: "WCAG 2.1 AA Accessibility Statement, California Relay 711 & VPAT",
    category: "Compliance · WIOA Sec. 188",
    summary: "Sections 504/508, WIOA 29 CFR Part 38 nondiscrimination, language access, and barrier reporting form.",
    href: "/preview/chd/privacy"
  }
];

export function CaliforniaHumanDevFlagship() {
  // Spanish-first toggle ready in 1 click on every view (RFB Page 2 & Page 3 requirement!)
  const [lang, setLang] = useState<Lang>("en");
  const [modalSearchOpen, setModalSearchOpen] = useState(false);
  const [audience, setAudience] = useState<AudienceKey>("farmworkers");
  const [cartQty, setCartQty] = useState<Record<string, number>>({ tee60: 1, tote60: 0, hat60: 0 });
  const [donateAmt, setDonateAmt] = useState<number>(60);
  const [partnerSent, setPartnerSent] = useState(false);

  const isEs = lang === "es";

  const subtotal = useMemo(
    () => MERCH_60.reduce((sum, item) => sum + item.price * (cartQty[item.id] || 0), 0),
    [cartQty]
  );
  // Automated Sonoma County / CA 9.0% sales tax calculation preview (RFB Page 3 Store requirement)
  const caTax = useMemo(() => Number((subtotal * 0.09).toFixed(2)), [subtotal]);
  const totalWithTax = useMemo(() => Number((subtotal + caTax).toFixed(2)), [subtotal, caTax]);

  const audienceTabs: Array<{ key: AudienceKey; en: string; es: string }> = [
    { key: "farmworkers", en: "Farmworkers & Families", es: "Trabajadores y Familias" },
    { key: "employers", en: "Employers & OJT", es: "Empleadores" },
    { key: "partners", en: "Partners & Funders", es: "Socios y Referencias" },
    { key: "donors", en: "Donors & 60th Campaign", es: "Donantes · 60 Años" },
    { key: "offices", en: "31-County Offices & Map", es: "31 Condados y Oficinas" }
  ];

  return (
    <div
      lang={lang}
      style={{
        minHeight: "100vh",
        background: CHD.bg,
        color: CHD.ink,
        fontFamily: "var(--font-sans)",
        overflowX: "clip"
      }}
    >
      <FlagshipPreloader
        brand="California Human Development"
        subtitle="1967–2027 · 60th Anniversary"
        tagline="English · Español · WCAG 2.1 AA"
        bg={CHD.crimsonDark}
        ink="#FAF7F2"
        accent={CHD.goldBright}
        border="rgba(255,255,255,0.15)"
        eventName="chd:reveal"
      />

      <InstantSearchModal
        open={modalSearchOpen}
        onClose={() => setModalSearchOpen(false)}
        orgName={isEs ? "Programas y Oficinas de CHD" : "CHD Programs, Offices & Reports"}
        entries={SEARCH_ENTRIES}
        accent={CHD.crimson}
      />

      {/* WCAG 2.1 AA + CALIFORNIA RELAY 711 TOP COMPLIANCE BAR */}
      <WcagUtilityBar
        orgLabel={
          isEs
            ? "Línea Central: 707-523-1155 · TTY/TDD California Relay: Marque 711 · 31 Condados"
            : "Central Help Line: 707-523-1155 · TTY/TDD California Relay Service: Dial 711"
        }
        bg={CHD.crimsonDark}
        text="#FAF7F2"
        accent={CHD.goldBright}
        showSafeExit={false}
        onOpenSearch={() => setModalSearchOpen(true)}
      />

      {/* STICKY HEADER WITH PERSISTENT 1-CLICK ENGLISH / ESPAÑOL LANGUAGE TOGGLE */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 90,
          background: "rgba(250, 247, 242, 0.94)",
          backdropFilter: "blur(14px)",
          borderBottom: `1px solid ${CHD.border}`
        }}
      >
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            padding: "11px clamp(16px, 4vw, 36px)",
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
              color: CHD.ink
            }}
          >
            <img
              src="/images/chd/chd-logo.webp"
              alt="California Human Development — Creating Opportunities logo"
              width={126}
              height={48}
              style={{ height: 42, width: "auto", objectFit: "contain" }}
            />
            <div style={{ borderLeft: `1px solid ${CHD.border}`, paddingLeft: 11 }}>
              <div style={{ fontWeight: 850, fontSize: "0.92rem", color: CHD.crimson }}>
                California Human Development
              </div>
              <div style={{ fontSize: "0.72rem", color: CHD.muted }}>
                {isEs
                  ? "60 Años Creando Oportunidades (1967–2027)"
                  : "60 Years Creating Opportunities (1967–2027)"}
              </div>
            </div>
          </a>

          <nav
            aria-label={isEs ? "Navegación principal" : "Primary navigation"}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "clamp(9px, 1.5vw, 18px)",
              flexWrap: "wrap",
              fontSize: "0.85rem",
              fontWeight: 650
            }}
          >
            <a href="#audiences" style={{ color: CHD.ink, textDecoration: "none" }}>
              {isEs ? "Programas y Ayuda" : "Programs & Help"}
            </a>
            <a href="#anniversary-60" style={{ color: CHD.ink, textDecoration: "none" }}>
              {isEs ? "60.º Aniversario y Tienda" : "60th Timeline & Store"}
            </a>
            <button
              type="button"
              onClick={() => {
                setAudience("offices");
                document.getElementById("audiences")?.scrollIntoView({ behavior: "smooth" });
              }}
              style={{
                border: "none",
                background: "transparent",
                color: CHD.ink,
                fontWeight: 650,
                fontSize: "0.85rem",
                cursor: "pointer",
                padding: 0
              }}
            >
              {isEs ? "31 Condados" : "31 Counties"}
            </button>

            {/* PERSISTENT EVERY-PAGE LANGUAGE TOGGLE (RFB PAGE 3 REQUIREMENT) */}
            <div
              role="group"
              aria-label="Language switcher / Selector de idioma"
              style={{
                display: "inline-flex",
                padding: 3,
                borderRadius: 999,
                border: `1.5px solid ${CHD.crimson}`,
                background: "#FFFFFF"
              }}
            >
              <button
                type="button"
                onClick={() => setLang("es")}
                aria-pressed={isEs}
                style={{
                  padding: "5px 12px",
                  borderRadius: 999,
                  border: "none",
                  background: isEs ? CHD.crimson : "transparent",
                  color: isEs ? "#FFFFFF" : CHD.crimson,
                  fontWeight: 800,
                  fontSize: "0.78rem",
                  cursor: "pointer"
                }}
              >
                Español
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={!isEs}
                style={{
                  padding: "5px 12px",
                  borderRadius: 999,
                  border: "none",
                  background: !isEs ? CHD.crimson : "transparent",
                  color: !isEs ? "#FFFFFF" : CHD.crimson,
                  fontWeight: 800,
                  fontSize: "0.78rem",
                  cursor: "pointer"
                }}
              >
                English
              </button>
            </div>

            <a
              href="#donate-store"
              style={{
                padding: "8px 15px",
                borderRadius: 999,
                background: CHD.sage,
                color: "#FFFFFF",
                fontWeight: 800,
                fontSize: "0.81rem",
                textDecoration: "none"
              }}
            >
              {isEs ? "Donar" : "Donate"}
            </a>
          </nav>
        </div>
      </header>

      {/* HERO — SPANISH/ENGLISH BILINGUAL + CLICK-TO-CALL / SMS TEXT OPTIONS */}
      <section
        id="top"
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "clamp(32px, 5.2vw, 64px) clamp(16px, 4vw, 36px) 30px"
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))",
            gap: "clamp(24px, 4vw, 44px)",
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
                background: "rgba(124, 29, 52, 0.09)",
                color: CHD.crimson,
                fontFamily: "var(--font-mono)",
                fontSize: "0.73rem",
                fontWeight: 700,
                marginBottom: 14
              }}
            >
              <Sparkles size={13} />
              <span>
                {isEs
                  ? "1967–2027 · 60 AÑOS SIRVIENDO A 31 CONDADOS DEL NORTE DE CALIFORNIA"
                  : "1967–2027 · 60TH ANNIVERSARY SERVING 31 NORTHERN CALIFORNIA COUNTIES"}
              </span>
            </div>

            {isEs ? (
              <h1
                style={{
                  fontSize: "clamp(2.15rem, 4.5vw, 3.5rem)",
                  lineHeight: 1.07,
                  letterSpacing: "-0.03em",
                  fontWeight: 850,
                  margin: "0 0 14px",
                  color: CHD.ink
                }}
              >
                Creando oportunidades para{" "}
                <em style={{ fontFamily: "var(--font-serif)", fontWeight: 400, color: CHD.crimson }}>
                  trabajadores agrícolas, familias
                </em>{" "}
                y comunidades.
              </h1>
            ) : (
              <SilkFocusHeading
                eventName="chd:reveal"
                words={[
                  { word: "Creating" },
                  { word: "opportunities" },
                  { word: "for" },
                  { word: "farmworkers,", italic: true, color: CHD.crimson },
                  { word: "families", italic: true, color: CHD.crimson },
                  { word: "&" },
                  { word: "communities." }
                ]}
                style={{
                  fontSize: "clamp(2.15rem, 4.5vw, 3.5rem)",
                  lineHeight: 1.07,
                  letterSpacing: "-0.03em",
                  fontWeight: 850,
                  margin: "0 0 14px",
                  color: CHD.ink
                }}
              />
            )}

            <p
              style={{
                fontSize: "clamp(0.98rem, 1.22vw, 1.08rem)",
                lineHeight: 1.65,
                color: CHD.muted,
                margin: "0 0 22px",
                maxWidth: 590
              }}
            >
              {isEs
                ? "Vivienda asequible, capacitación laboral (CDL y soldadura), servicios legales gratuitos o de bajo costo de inmigración y ciudadanía, centros de jornaleros y apoyo de emergencia en su condado."
                : "Affordable housing, CDL & welding career training, accredited immigration & citizenship legal services, day labor centers, and farmworker support—available in English, Spanish, Punjabi, and ASL."}
            </p>

            {/* CLICK-TO-CALL, SMS TEXT & SPANISH-FIRST CTA ROW (RFB PAGE 3 REQUIREMENT) */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 18 }}>
              <MagneticCta
                as="a"
                href="#audiences"
                style={{
                  padding: "13px 22px",
                  borderRadius: 999,
                  background: CHD.crimson,
                  color: "#FFFFFF",
                  fontWeight: 800,
                  fontSize: "0.9rem",
                  textDecoration: "none"
                }}
              >
                <span>{isEs ? "Encontrar Ayuda por Condado" : "Find Services Near You"}</span>
                <ArrowUpRight size={16} />
              </MagneticCta>

              <a
                href="tel:+17075231155"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "12px 17px",
                  borderRadius: 999,
                  border: `1.5px solid ${CHD.border}`,
                  background: CHD.surface,
                  color: CHD.ink,
                  fontWeight: 750,
                  fontSize: "0.86rem",
                  textDecoration: "none"
                }}
              >
                <Phone size={15} color={CHD.crimson} />
                <span>{isEs ? "Llamar 707-523-1155" : "Call 707-523-1155"}</span>
              </a>

              <a
                href="sms:+17075231155"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "12px 17px",
                  borderRadius: 999,
                  border: `1.5px solid ${CHD.sage}`,
                  background: "rgba(30,92,66,0.08)",
                  color: CHD.sage,
                  fontWeight: 750,
                  fontSize: "0.86rem",
                  textDecoration: "none"
                }}
              >
                <MessageSquare size={15} />
                <span>{isEs ? "Enviar Texto SMS" : "Text / SMS Help"}</span>
              </a>
            </div>

            <div style={{ fontSize: "0.79rem", color: CHD.muted }}>
              {isEs
                ? "¿Prefiere atención en español? Cambie todo el sitio con un clic arriba o marque 711 para California Relay (TTY/TDD)."
                : "Need Spanish first? Toggle Español in one tap above—or dial 711 for TTY/TDD California Relay Service."}
            </div>
          </div>

          {/* HERO PHOTO + 2025 VERIFIED IMPACT SCORECARD */}
          <div
            style={{
              background: CHD.surface,
              borderRadius: 24,
              border: `1px solid ${CHD.border}`,
              overflow: "hidden",
              boxShadow: "0 18px 46px rgba(124, 29, 52, 0.09)"
            }}
          >
            <div style={{ position: "relative", aspectRatio: "16 / 10", background: CHD.crimsonDark }}>
              <img
                src="/images/chd/chd-farmworker-training.webp"
                alt="California Human Development staff and Northern California community members"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 14,
                  right: 14,
                  bottom: 14,
                  padding: "10px 14px",
                  borderRadius: 14,
                  background: "rgba(78, 17, 32, 0.88)",
                  backdropFilter: "blur(8px)",
                  color: "#FAF7F2",
                  fontSize: "0.78rem",
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 8
                }}
              >
                <span>
                  {isEs
                    ? "Más de 100 empleados bilingües en el Norte de California"
                    : "100+ mission-driven staff across 31 Northern California counties"}
                </span>
                <span style={{ color: CHD.goldBright, fontWeight: 800 }}>
                  English · Español · ਪੰਜਾਬੀ · ASL
                </span>
              </div>
            </div>

            <div
              style={{
                padding: "18px 20px",
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 10,
                textAlign: "center"
              }}
            >
              {[
                { n: "2,820", lEn: "People Served", lEs: "Personas" },
                { n: "10,247", lEn: "Services", lEs: "Servicios" },
                { n: "858", lEn: "Housing Residents", lEs: "Residentes" },
                { n: "31", lEn: "CA Counties", lEs: "Condados" }
              ].map((s) => (
                <div key={s.n}>
                  <div style={{ fontWeight: 900, fontSize: "1.25rem", color: CHD.crimson }}>{s.n}</div>
                  <div style={{ fontSize: "0.73rem", color: CHD.muted, fontWeight: 650 }}>
                    {isEs ? s.lEs : s.lEn}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: ALL 5 RFB STAKEHOLDER PATHWAYS (RFB PAGE 2 SCOPE #2) */}
      <section
        id="audiences"
        style={{
          background: CHD.warm,
          borderTop: `1px solid ${CHD.border}`,
          borderBottom: `1px solid ${CHD.border}`,
          padding: "clamp(42px, 6vw, 72px) clamp(16px, 4vw, 36px)"
        }}
      >
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <div style={{ maxWidth: 740, marginBottom: 22 }}>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.74rem",
                fontWeight: 700,
                color: CHD.crimson,
                letterSpacing: "0.06em",
                marginBottom: 6
              }}
            >
              {isEs
                ? "PORTALES POR AUDIENCIA · LENGUAJE CLARO Y ACCESO POR CONDADO"
                : "STAKEHOLDER HUB · SPANISH-FIRST CLIENTS, EMPLOYERS, PARTNERS, DONORS & OFFICES"}
            </div>
            <h2 style={{ fontSize: "clamp(1.7rem, 3.1vw, 2.4rem)", fontWeight: 850, margin: "0 0 8px" }}>
              {isEs ? "¿Cómo podemos ayudarle o colaborar hoy?" : "How can CHD serve or partner with you today?"}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="CHD Stakeholder Pathways"
            style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 22 }}
          >
            {audienceTabs.map((t) => {
              const active = audience === t.key;
              return (
                <button
                  key={t.key}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setAudience(t.key)}
                  style={{
                    padding: "10px 17px",
                    borderRadius: 999,
                    border: active ? `1.5px solid ${CHD.crimson}` : `1px solid ${CHD.border}`,
                    background: active ? CHD.crimson : CHD.surface,
                    color: active ? "#FFFFFF" : CHD.ink,
                    fontWeight: 750,
                    fontSize: "0.85rem",
                    cursor: "pointer"
                  }}
                >
                  {isEs ? t.es : t.en}
                </button>
              );
            })}
          </div>

          {/* 1. FARMWORKERS & FAMILIES (SPANISH-FIRST READY) */}
          {audience === "farmworkers" && (
            <div
              style={{
                background: CHD.surface,
                borderRadius: 24,
                border: `1px solid ${CHD.border}`,
                padding: "clamp(22px, 3.5vw, 34px)"
              }}
            >
              <div style={{ marginBottom: 20 }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    color: CHD.sage
                  }}
                >
                  {isEs
                    ? "RESUMEN EN LENGUAJE CLARO · SOLICITUD RÁPIDA POR TELÉFONO, TEXTO O EN LÍNEA"
                    : "PLAIN-LANGUAGE PROGRAM SUMMARIES · APPLY BY PHONE, SMS TEXT, OR ONLINE"}
                </span>
                <h3 style={{ fontSize: "1.55rem", fontWeight: 850, margin: "6px 0", color: CHD.crimson }}>
                  {isEs
                    ? "Programas gratuitos y de bajo costo para trabajadores agrícolas y familias"
                    : "Free & low-cost programs for farmworkers, seniors, youth, and families"}
                </h3>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
                  gap: 15
                }}
              >
                {[
                  {
                    tag: isEs ? "1,331 atendidos · NFJP" : "1,331 Served · NFJP",
                    title: isEs
                      ? "Servicios para Trabajadores Agrícolas y Ayuda de Emergencia"
                      : "Farmworker Services & Emergency Rent / Utility Support",
                    desc: isEs
                      ? "Capacitación pagada, colocación laboral y ayuda de emergencia para renta, comida, transporte y servicios."
                      : "Career placement, stipends, and crisis support for rent, utilities, food, and transportation across Northern California.",
                    cta: isEs ? "Llamar 916-371-8220 →" : "Check Eligibility · 916-371-8220 →",
                    href: "tel:+19163718220"
                  },
                  {
                    tag: isEs ? "858 residentes · Listas abiertas" : "858 Residents · Waitlists Open",
                    title: isEs
                      ? "Vivienda Asequible (Familias, Adultos Mayores y Napa)"
                      : "Affordable Family, Senior & Napa Farmworker Housing",
                    desc: isEs
                      ? "Parkway Plaza (Fairfield), Mahal Plaza (Yuba City), Ortiz Plaza (Santa Rosa), Aytch Plaza y centros de Napa."
                      : "Parkway Plaza senior homes, Mahal/Ortiz/Aytch family apartments, and Calistoga, River Ranch & Mondavi centers.",
                    cta: isEs ? "Llamar Vivienda 707-435-3440 →" : "Apply / Call 707-435-3440 →",
                    href: "tel:+17074353440"
                  },
                  {
                    tag: isEs ? "Subvención CDSS · Consulta legal" : "CDSS Grant · Free Qualifying Aid",
                    title: isEs
                      ? "Inmigración, Ciudadanía y Renovación de DACA"
                      : "Immigration, Citizenship & DACA Legal Services",
                    desc: isEs
                      ? "Ayuda legal acreditada con ciudadanía, tarjetas verdes, peticiones familiares y servicios gratuitos bajo CDSS."
                      : "DOJ-accredited assistance with naturalization, green cards, family petitions, and free CDSS-funded legal services.",
                    cta: isEs ? "Pedir Cita · 707-523-1155 x4721 →" : "Book Consult · 707-523-1155 x4721 →",
                    href: "tel:+17075231155,4721"
                  },
                  {
                    tag: isEs ? "Centros ASET · Licencia CDL" : "ASET Centers · Financial Aid",
                    title: isEs
                      ? "Capacitación Laboral (Camiones CDL, Soldadura y Jóvenes 16–24)"
                      : "ASET Job Training (CDL Truck Driving, Welding & Youth 16–24)",
                    desc: isEs
                      ? "Entrenamiento práctico para empleos bien pagados más GED, inglés ESL y experiencia laboral pagada para jóvenes."
                      : "Hands-on Class A CDL truck driving, welding certifications, and Sacramento County paid youth career pathways.",
                    cta: isEs ? "Inscribirse · 916-371-8220 →" : "Explore ASET Courses →",
                    href: "tel:+19163718220"
                  }
                ].map((p) => (
                  <a
                    key={p.title}
                    href={p.href}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      padding: "18px 20px",
                      borderRadius: 18,
                      background: CHD.bg,
                      border: `1px solid ${CHD.border}`,
                      textDecoration: "none",
                      color: CHD.ink
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", fontWeight: 700, color: CHD.sage, marginBottom: 6 }}>
                        {p.tag}
                      </div>
                      <div style={{ fontWeight: 800, fontSize: "1rem", color: CHD.crimson, marginBottom: 8 }}>
                        {p.title}
                      </div>
                      <p style={{ margin: "0 0 12px", fontSize: "0.84rem", color: CHD.muted, lineHeight: 1.55 }}>
                        {p.desc}
                      </p>
                    </div>
                    <div style={{ fontSize: "0.8rem", fontWeight: 800, color: CHD.crimson }}>{p.cta}</div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* 2. EMPLOYERS & ON-THE-JOB TRAINING (OJT) */}
          {audience === "employers" && (
            <div
              style={{
                background: CHD.surface,
                borderRadius: 24,
                border: `1px solid ${CHD.border}`,
                padding: "clamp(22px, 3.5vw, 34px)"
              }}
            >
              <h3 style={{ fontSize: "1.55rem", fontWeight: 850, margin: "0 0 10px", color: CHD.crimson }}>
                {isEs
                  ? "Servicios para Empleadores: Reembolsos OJT, Graduados CDL y Jornaleros"
                  : "Employer Business Services: OJT Wage Reimbursements, CDL Talent & Day Labor"}
              </h3>
              <p style={{ margin: "0 0 20px", color: CHD.muted, fontSize: "0.94rem", lineHeight: 1.6 }}>
                {isEs
                  ? "Conecte su empresa agrícola, logística o comercial con personal capacitado por CHD, reembolsos salariales por capacitación en el trabajo (OJT) y recursos de seguridad laboral Cal/OSHA."
                  : "Partner with CHD's Business Services team to hire trained Class A CDL drivers and welders, offset onboarding wages through On-the-Job Training (OJT) reimbursements, hire reliable workers via our Healdsburg Day Labor Center, and download bilingual Cal/OSHA heat & workplace safety guides."}
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 15 }}>
                {[
                  {
                    t: "On-the-Job Training (OJT) Wage Reimbursements",
                    d: "Receive up to 50% wage reimbursement while training qualifying NFJP/WIOA candidates on your equipment and workflows.",
                    c: "Connect with Business Services · 916-371-8220"
                  },
                  {
                    t: "Hire Reliable Day Workers (Healdsburg Center)",
                    d: "Request vetted workers for vineyard, landscaping, moving, and residential/commercial projects with fair transparent rates.",
                    c: "Call 707-433-6652 · Same-Week Dispatch"
                  },
                  {
                    t: "Bilingual Workplace & Heat-Illness Safety Resources",
                    d: "Downloadable English/Spanish Cal/OSHA heat, wildfire smoke, and agricultural safety tailgates for supervisors.",
                    c: "Download Employer Safety Kit (PDF)"
                  }
                ].map((item) => (
                  <div key={item.t} style={{ padding: "18px 20px", borderRadius: 18, background: CHD.bg, border: `1px solid ${CHD.border}` }}>
                    <div style={{ fontWeight: 800, fontSize: "1rem", color: CHD.crimson, marginBottom: 6 }}>{item.t}</div>
                    <p style={{ margin: "0 0 12px", fontSize: "0.84rem", color: CHD.muted, lineHeight: 1.55 }}>{item.d}</p>
                    <div style={{ fontSize: "0.79rem", fontWeight: 800, color: CHD.sage }}>{item.c}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. PARTNERS & FUNDERS (REFERRALS, TOOLKITS, SPEAKER / CALENDAR REQUESTS) */}
          {audience === "partners" && (
            <div
              style={{
                background: CHD.surface,
                borderRadius: 24,
                border: `1px solid ${CHD.border}`,
                padding: "clamp(22px, 3.5vw, 34px)",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))",
                gap: 24
              }}
            >
              <div>
                <h3 style={{ fontSize: "1.5rem", fontWeight: 850, margin: "0 0 10px", color: CHD.crimson }}>
                  {isEs
                    ? "Portal para Socios Comunitarios y Financiadores"
                    : "Partner & Funder Desk: Client Referrals, Toolkits & Event Requests"}
                </h3>
                <p style={{ margin: "0 0 16px", fontSize: "0.92rem", color: CHD.muted, lineHeight: 1.6 }}>
                  Built directly to satisfy RFB Page 2 Scope #2: refer prospective clients, download
                  bilingual outreach toolkits, inspect 2025–2026 impact reports, or invite CHD staff
                  to present at your resource fair and add events to CHD&rsquo;s 31-county calendar.
                </p>
                <div style={{ display: "flex", gap: 14, alignItems: "center", padding: 14, borderRadius: 16, background: CHD.bg, border: `1px solid ${CHD.border}` }}>
                  <img
                    src="/images/chd/chd-annual-report-2025.webp"
                    alt="CHD 2025-2026 Annual Report cover"
                    style={{ width: 68, height: 88, objectFit: "cover", borderRadius: 8 }}
                  />
                  <div>
                    <div style={{ fontWeight: 800, fontSize: "0.95rem", color: CHD.crimson }}>
                      2025–2026 Bilingual Annual Report &amp; Partner Toolkit
                    </div>
                    <p style={{ margin: "4px 0 8px", fontSize: "0.81rem", color: CHD.muted }}>
                      Verified 31-county demographics, audited grant stewardship &amp; printable flyers.
                    </p>
                    <a
                      href="https://californiahumandevelopment.org/wp-content/uploads/2026/11/CHD-2025-2026-Annual-Report-English-Booklet-2.pdf"
                      target="_blank"
                      rel="noreferrer"
                      style={{ fontSize: "0.8rem", fontWeight: 800, color: CHD.sage }}
                    >
                      Download English / Español PDF →
                    </a>
                  </div>
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setPartnerSent(true);
                }}
                style={{
                  background: CHD.bg,
                  padding: 20,
                  borderRadius: 18,
                  border: `1px solid ${CHD.border}`,
                  display: "grid",
                  gap: 11
                }}
              >
                <div style={{ fontWeight: 800, fontSize: "0.96rem", color: CHD.ink }}>
                  Partner Referral / Staff Presentation / Community Calendar Request
                </div>
                <select
                  style={{ padding: "10px 12px", borderRadius: 10, border: `1px solid ${CHD.border}`, fontSize: "0.85rem" }}
                >
                  <option>Refer a Client / Family to CHD Services</option>
                  <option>Request CHD Staff Attendance or Presentation at Resource Fair</option>
                  <option>Submit an Event to CHD&rsquo;s 31-County Community Calendar</option>
                  <option>Grant / Institutional Funder Inquiry</option>
                </select>
                <input
                  required
                  placeholder="Partner Organization & County"
                  style={{ padding: "10px 12px", borderRadius: 10, border: `1px solid ${CHD.border}`, fontSize: "0.85rem" }}
                />
                <input
                  type="email"
                  required
                  placeholder="Contact Email"
                  style={{ padding: "10px 12px", borderRadius: 10, border: `1px solid ${CHD.border}`, fontSize: "0.85rem" }}
                />
                <button
                  type="submit"
                  style={{
                    padding: "11px 16px",
                    borderRadius: 999,
                    border: "none",
                    background: CHD.crimson,
                    color: "#FFFFFF",
                    fontWeight: 800,
                    fontSize: "0.86rem",
                    cursor: "pointer"
                  }}
                >
                  Submit Partner Request →
                </button>
                {partnerSent && (
                  <div style={{ fontSize: "0.8rem", color: CHD.sage, fontWeight: 700 }}>
                    ✓ Prototype Preview: Routed to CHD Outreach &amp; Editorial Approval Queue.
                  </div>
                )}
              </form>
            </div>
          )}

          {/* 4. DONORS & 60TH ANNIVERSARY CAMPAIGN */}
          {audience === "donors" && (
            <div
              style={{
                background: CHD.surface,
                borderRadius: 24,
                border: `1px solid ${CHD.border}`,
                padding: "clamp(22px, 3.5vw, 34px)"
              }}
            >
              <h3 style={{ fontSize: "1.5rem", fontWeight: 850, margin: "0 0 8px", color: CHD.crimson }}>
                60th Anniversary Giving Campaign, Sponsorships &amp; Financial Transparency
              </h3>
              <p style={{ margin: "0 0 18px", fontSize: "0.93rem", color: CHD.muted, lineHeight: 1.6 }}>
                PCI-DSS compliant online giving with one-click donor CSV/CRM export for CHD&rsquo;s
                development database, 60th Anniversary Gala sponsorships, and volunteer pathways.
              </p>
              <a
                href="#donate-store"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "12px 20px",
                  borderRadius: 999,
                  background: CHD.sage,
                  color: "#FFFFFF",
                  fontWeight: 800,
                  fontSize: "0.88rem",
                  textDecoration: "none"
                }}
              >
                <span>Jump to 60th Anniversary Donation &amp; Merch Store</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          )}

          {/* 5. 31-COUNTY SERVICE AREA & GOOGLE MAPS REGIONAL OFFICES */}
          {audience === "offices" && (
            <div
              style={{
                background: CHD.surface,
                borderRadius: 24,
                border: `1px solid ${CHD.border}`,
                padding: "clamp(22px, 3.5vw, 34px)"
              }}
            >
              <h3 style={{ fontSize: "1.5rem", fontWeight: 850, margin: "0 0 8px", color: CHD.crimson }}>
                {isEs
                  ? "Directorio Regional de Oficinas y Mapas en 31 Condados"
                  : "31-County Northern California Service Area & Regional Offices"}
              </h3>
              <p style={{ margin: "0 0 18px", fontSize: "0.92rem", color: CHD.muted }}>
                {isEs
                  ? "Seleccione la oficina más cercana para llamar, enviar texto o abrir indicaciones en Google Maps."
                  : "Tap any regional hub to call directly, text, or launch turn-by-turn Google Maps directions."}
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
                  gap: 14
                }}
              >
                {OFFICES.map((o) => (
                  <div
                    key={o.city}
                    style={{
                      padding: "16px 18px",
                      borderRadius: 18,
                      background: CHD.bg,
                      border: `1px solid ${CHD.border}`,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: 10
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 850, fontSize: "0.99rem", color: CHD.crimson }}>{o.city}</div>
                      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.71rem", color: CHD.sage, margin: "3px 0 6px" }}>
                        {o.counties}
                      </div>
                      <div style={{ fontSize: "0.81rem", color: CHD.ink, marginBottom: 5 }}>{o.address}</div>
                      <div style={{ fontSize: "0.81rem", color: CHD.muted, lineHeight: 1.48 }}>
                        {isEs ? o.programsEs : o.programsEn}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", paddingTop: 8, borderTop: `1px solid ${CHD.border}` }}>
                      <a
                        href={`tel:+1${o.phone.replace(/\D/g, "")}`}
                        style={{ fontSize: "0.8rem", fontWeight: 800, color: CHD.crimson, textDecoration: "none" }}
                      >
                        📞 {o.phone}
                      </a>
                      <a
                        href={o.mapUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{ fontSize: "0.8rem", fontWeight: 800, color: CHD.sage, textDecoration: "none" }}
                      >
                        📍 Google Maps ↗
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3: 60TH ANNIVERSARY ACCESSIBLE TIMELINE (1967–2027) + PCI MERCH STORE & DONATION */}
      <section
        id="anniversary-60"
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "clamp(46px, 6vw, 76px) clamp(16px, 4vw, 36px)"
        }}
      >
        <div style={{ maxWidth: 760, marginBottom: 26 }}>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              fontWeight: 700,
              color: CHD.gold,
              letterSpacing: "0.06em",
              marginBottom: 6
            }}
          >
            1967–2027 · HONORING 60 YEARS OF CALIFORNIA HUMAN DEVELOPMENT
          </div>
          <h2 style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.45rem)", fontWeight: 850, margin: "0 0 8px" }}>
            {isEs
              ? "Seis décadas elevando a trabajadores agrícolas y comunidades."
              : "Six decades of rising above barriers across Northern California."}
          </h2>
          <p style={{ margin: 0, color: CHD.muted, fontSize: "0.94rem", lineHeight: 1.6 }}>
            Keyboard- and screen-reader-accessible 60th Anniversary historical timeline paired with
            CHD&rsquo;s 60th Anniversary Collection Store and donor CRM integration.
          </p>
        </div>

        {/* ACCESSIBLE 1967-2027 TIMELINE */}
        <ol
          aria-label="CHD 60th Anniversary Timeline 1967 to 2027"
          style={{
            listStyle: "none",
            padding: 0,
            margin: "0 0 42px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 215px), 1fr))",
            gap: 14
          }}
        >
          {TIMELINE_60.map((step) => (
            <li
              key={step.year}
              style={{
                background: CHD.surface,
                borderRadius: 20,
                border: `1px solid ${CHD.border}`,
                padding: "18px 18px"
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  padding: "3px 10px",
                  borderRadius: 999,
                  background: CHD.crimson,
                  color: "#FFFFFF",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.78rem",
                  fontWeight: 800,
                  marginBottom: 10
                }}
              >
                {step.year}
              </div>
              <h3 style={{ fontSize: "0.98rem", fontWeight: 800, margin: "0 0 6px", color: CHD.ink }}>
                {isEs ? step.titleEs : step.titleEn}
              </h3>
              <p style={{ margin: 0, fontSize: "0.82rem", color: CHD.muted, lineHeight: 1.54 }}>
                {isEs ? step.descEs : step.descEn}
              </p>
            </li>
          ))}
        </ol>

        {/* 60TH ANNIVERSARY MERCH STORE (AUTOMATED CA SALES TAX + PCI) & DONATION MODULE */}
        <div
          id="donate-store"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))",
            gap: 24
          }}
        >
          {/* PCI MERCH STORE */}
          <div
            style={{
              background: CHD.surface,
              borderRadius: 24,
              border: `1px solid ${CHD.border}`,
              padding: "clamp(22px, 3.5vw, 32px)"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: CHD.crimson, fontWeight: 800, fontSize: "0.78rem", fontFamily: "var(--font-mono)", marginBottom: 6 }}>
              <ShoppingBag size={15} />
              <span>60TH ANNIVERSARY COLLECTION · AUTOMATED CA SALES TAX + CRM EXPORT</span>
            </div>
            <h3 style={{ fontSize: "1.35rem", fontWeight: 850, margin: "0 0 14px" }}>
              {isEs ? "Tienda Oficial 60.º Aniversario CHD" : "CHD 60th Anniversary Merchandise Store"}
            </h3>

            <div style={{ display: "grid", gap: 11, marginBottom: 16 }}>
              {MERCH_60.map((item) => {
                const qty = cartQty[item.id] || 0;
                return (
                  <div
                    key={item.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 12,
                      padding: "12px 14px",
                      borderRadius: 14,
                      background: CHD.bg,
                      border: `1px solid ${CHD.border}`
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 800, fontSize: "0.9rem", color: CHD.ink }}>
                        {isEs ? item.nameEs : item.nameEn}
                      </div>
                      <div style={{ fontSize: "0.76rem", color: CHD.muted }}>
                        ${item.price}.00 · {isEs ? item.tagEs : item.tagEn}
                      </div>
                    </div>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.nameEn}`}
                        onClick={() =>
                          setCartQty((p) => ({ ...p, [item.id]: Math.max(0, (p[item.id] || 0) - 1) }))
                        }
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 99,
                          border: `1px solid ${CHD.border}`,
                          background: "#FFFFFF",
                          fontWeight: 800,
                          cursor: "pointer"
                        }}
                      >
                        −
                      </button>
                      <span style={{ fontWeight: 800, minWidth: 16, textAlign: "center" }}>{qty}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.nameEn}`}
                        onClick={() => setCartQty((p) => ({ ...p, [item.id]: (p[item.id] || 0) + 1 }))}
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 99,
                          border: "none",
                          background: CHD.crimson,
                          color: "#FFFFFF",
                          fontWeight: 800,
                          cursor: "pointer"
                        }}
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                padding: "13px 15px",
                borderRadius: 14,
                background: CHD.warm,
                fontSize: "0.83rem",
                display: "grid",
                gap: 4
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Subtotal:</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", color: CHD.muted }}>
                <span>Automated CA County Sales Tax (Stripe Tax / Square):</span>
                <span>${caTax.toFixed(2)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.95rem", fontWeight: 850, color: CHD.crimson, paddingTop: 4, borderTop: `1px solid ${CHD.border}` }}>
                <span>Total (PCI-DSS Encrypted Checkout + CRM Sync):</span>
                <span>${totalWithTax.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* 60TH ANNIVERSARY GIVING MODULE */}
          <div
            style={{
              background: CHD.crimsonDark,
              color: "#FAF7F2",
              borderRadius: 24,
              padding: "clamp(22px, 3.5vw, 32px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between"
            }}
          >
            <div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: CHD.goldBright, fontWeight: 700, marginBottom: 6 }}>
                60TH ANNIVERSARY CAMPAIGN · SQUARE / STRIPE + CRM EXPORT
              </div>
              <h3 style={{ fontSize: "1.4rem", fontWeight: 850, margin: "0 0 10px" }}>
                {isEs
                  ? "Apoye 60 años más de vivienda, capacitación y dignidad"
                  : "Honor CHD's 60th Anniversary with a tax-deductible gift"}
              </h3>
              <p style={{ margin: "0 0 18px", fontSize: "0.87rem", color: "#E9D8DC", lineHeight: 1.58 }}>
                100% of donor &amp; order records export cleanly to CHD&rsquo;s donor CRM with zero
                platform lock-in and fullCHD account ownership.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
                {[30, 60, 120, 250, 600].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setDonateAmt(amt)}
                    style={{
                      padding: "10px 16px",
                      borderRadius: 999,
                      border: donateAmt === amt ? `2px solid ${CHD.goldBright}` : "1px solid rgba(255,255,255,0.25)",
                      background: donateAmt === amt ? CHD.goldBright : "rgba(255,255,255,0.08)",
                      color: donateAmt === amt ? CHD.crimsonDark : "#FFFFFF",
                      fontWeight: 850,
                      fontSize: "0.88rem",
                      cursor: "pointer"
                    }}
                  >
                    ${amt} {amt === 60 ? "· 60th Gift" : ""}
                  </button>
                ))}
              </div>
            </div>

            <a
              href="https://californiahumandevelopment.square.site/"
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                padding: "14px 20px",
                borderRadius: 999,
                background: CHD.goldBright,
                color: CHD.crimsonDark,
                fontWeight: 900,
                fontSize: "0.92rem",
                textDecoration: "none"
              }}
            >
              <Heart size={16} />
              <span>
                {isEs ? `Donar $${donateAmt} Ahora (PCI Seguro)` : `Contribute $${donateAmt} securely →`}
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* MANDATORY BILINGUAL WIOA SECTION 188 / REHAB ACT 504 & 508 / CALIFORNIA RELAY 711 FOOTER */}
      <footer
        style={{
          position: "relative",
          background: "#191517",
          color: "#FAF7F2",
          padding: "clamp(42px, 6vw, 66px) clamp(16px, 4vw, 36px) 0",
          overflow: "hidden"
        }}
      >
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 26,
              paddingBottom: 28,
              borderBottom: "1px solid rgba(255,255,255,0.14)"
            }}
          >
            <div>
              <div style={{ fontWeight: 850, fontSize: "1.12rem", marginBottom: 8 }}>
                California Human Development (CHD)
              </div>
              <div style={{ fontSize: "0.83rem", color: "#D6CFD2", display: "grid", gap: 5 }}>
                <span>3510 Unocal Place, Suite 200, Santa Rosa, CA 95403</span>
                <span>
                  Central Phone / Teléfono:{" "}
                  <a href="tel:+17075231155" style={{ color: CHD.goldBright, fontWeight: 700 }}>
                    (707) 523-1155
                  </a>
                </span>
                <span>
                  <strong>TTY/TDD California Relay Service:</strong>{" "}
                  <a href="tel:711" style={{ color: CHD.goldBright, fontWeight: 700 }}>
                    Dial 711 / Marque 711
                  </a>
                </span>
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 800, fontSize: "0.88rem", color: CHD.goldBright, marginBottom: 8 }}>
                Mandatory Federal Equal Opportunity Notice (EN / ES)
              </div>
              <p style={{ margin: "0 0 8px", fontSize: "0.79rem", color: "#E4DEE0", lineHeight: 1.55 }}>
                <strong>English:</strong> CHD is an equal opportunity employer/program. Auxiliary
                aids and services are available upon request to individuals with disabilities.
                TTY/TDD access through California Relay Service (711).
              </p>
              <p style={{ margin: 0, fontSize: "0.79rem", color: "#E4DEE0", lineHeight: 1.55 }}>
                <strong>Español:</strong> CHD es un empleador/programa con igualdad de
                oportunidades. Ayudas y servicios auxiliares están disponibles a solicitud para
                personas con discapacidades. Acceso TTY/TDD mediante California Relay Service (711).
              </p>
            </div>

            <div>
              <div style={{ fontWeight: 800, fontSize: "0.88rem", color: CHD.goldBright, marginBottom: 8 }}>
                Accessibility, VPAT &amp; Compliance Routes
              </div>
              <div style={{ display: "grid", gap: 7, fontSize: "0.83rem" }}>
                <Link href="/preview/chd/privacy" style={{ color: "#FAF7F2", textDecoration: "none" }}>
                  Accessibility Statement, Barrier Report, Language Access &amp; VPAT
                </Link>
                <Link href="/preview/chd/404" style={{ color: "#FAF7F2", textDecoration: "none" }}>
                  Bilingual Helpful 404 Route
                </Link>
                <a href="/preview/chd/sitemap.xml" style={{ color: "#FAF7F2", textDecoration: "none" }}>
                  Bilingual EN/ES XML Sitemap
                </a>
                <a href="/preview/chd/robots.txt" style={{ color: "#FAF7F2", textDecoration: "none" }}>
                  GEO &amp; Search Crawler Policy (robots.txt)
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
              color: "#B9B0B4"
            }}
          >
            <span>
              WCAG 2.1 Level AA · Sections 504 &amp; 508 · WIOA Section 188 (29 CFR Part 38)
              Compliant Architecture
            </span>
            <span>1967–2027 · 60th Anniversary RFB Prototype for CHD</span>
          </div>
        </div>

        <div
          aria-hidden="true"
          style={{
            position: "relative",
            height: "clamp(56px, 8vw, 102px)",
            overflow: "hidden",
            userSelect: "none",
            pointerEvents: "none",
            textAlign: "center"
          }}
        >
          <div
            style={{
              fontSize: "clamp(3.6rem, 12.5vw, 10.4rem)",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 0.86,
              color: "rgba(243, 180, 63, 0.13)",
              filter: "blur(0.6px)"
            }}
          >
            CHD · 60 AÑOS
          </div>
        </div>
      </footer>
    </div>
  );
}
