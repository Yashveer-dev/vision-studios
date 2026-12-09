"use client";

import Link from "next/link";
import React, { useState } from "react";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  GraduationCap,
  Lock,
  Mail,
  MapPin,
  Phone,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Unlock,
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

const THEME = {
  bg: "#FAF7F0",
  quilt: "#F2ECDD",
  surface: "#FFFFFF",
  teal: "#00685B",
  navy: "#103D5B",
  gold: "#E29B21",
  crimson: "#C62026",
  orchard: "#2D6A2E",
  ink: "#132026",
  muted: "#4F5E65",
  border: "rgba(16, 61, 91, 0.12)"
};

const AREAS = [
  {
    id: "area-1",
    code: "Area 1",
    name: "North Idaho / Panhandle",
    rep: "Angela Laude (Angela Hentges) · Lake Pend Oreille SD",
    email: "angela.hentges@lposd.org",
    counties: "Benewah, Bonner, Boundary, Kootenai, Shoshone",
    chapters: ["1B – Top of Idaho", "1I – Kootenai", "1J – Evergreen", "1L – Emerald Valley", "1R – River City", "1T – Panhandle"]
  },
  {
    id: "area-2",
    code: "Area 2",
    name: "North Central Idaho",
    rep: "Jerrilyn ('JJ') Hernandez",
    email: "cass1colby@gmail.com",
    counties: "Clearwater, Idaho, Latah, Lewis, Nez Perce",
    chapters: ["2H – Syringa", "2L – Latah"]
  },
  {
    id: "area-3",
    code: "Area 3",
    name: "Southwest / Canyon-Owyhee",
    rep: "Carolyn Swanson · Mountain View SD #11",
    email: "cswanson@mvsd11.org",
    counties: "Canyon, Owyhee",
    chapters: ["4E – Canyon County", "4K – Owyhee", "4T – Caldwell"]
  },
  {
    id: "area-4",
    code: "Area 4",
    name: "Western Valley",
    rep: "Shelley DelRio & Michelle Fillmore",
    email: "delrio.shelley@westada.org",
    counties: "Adams, Gem, Payette, Valley, Washington",
    chapters: ["3W – Payette", "3X – Weiser"]
  },
  {
    id: "area-5",
    code: "Area 5",
    name: "Treasure Valley",
    rep: "Denise Holaday · West Ada School District",
    email: "Holaday.denise@westada.org",
    counties: "Ada, Boise, Elmore",
    chapters: ["5A – Boise", "5C – Meridian & Ada"]
  },
  {
    id: "area-6",
    code: "Area 6",
    name: "Magic Valley",
    rep: "Kim Aguirre · Castleford Schools",
    email: "kaguirre@castlefordschools.org",
    counties: "Blaine, Camas, Cassia, Gooding, Jerome, Lincoln, Minidoka, Twin Falls",
    chapters: ["6E – Cassia", "6H – What's for Lunch Bunch", "6J – Jerome-Northside", "6M – Twin Falls", "6P – Minidoka", "6W – Snake River"]
  },
  {
    id: "area-7",
    code: "Area 7",
    name: "Southeast Idaho",
    rep: "Heather Wiseman · Firth SD #59",
    email: "hwiseman@d59.k12.id.us",
    counties: "Bannock, Bear Lake, Caribou, Franklin, Oneida, Power, S. Bingham",
    chapters: ["7N – Mar-chefs", "7V – Tater Buds", "7W – Geyser Girls", "7X – Caribou Cookies", "7Z – Preston Pioneers"]
  },
  {
    id: "area-8",
    code: "Area 8",
    name: "Eastern Idaho / Upper Snake",
    rep: "Jami Myers · Teton SD #401",
    email: "jmyers@d401.k12.id.us",
    counties: "Bingham, Bonneville, Butte, Clark, Custer, Fremont, Jefferson, Lemhi, Madison, Teton",
    chapters: ["8A – Teton", "8B – Snake River", "8C – Bonneville & Idaho Falls", "8G – Firth & Shelley", "8J – West Jefferson", "8M – Madison", "8V – Sugar Salem"]
  }
];

const MEMBERSHIP_TIERS = [
  { id: "sne", label: "Employees (SNE)", national: 40, state: 7, total: 47, eligible5for1: true },
  { id: "snm", label: "Managers (SNM)", national: 42, state: 7, total: 49, eligible5for1: true },
  { id: "dir", label: "Directors", national: 143, state: 7, total: 150, eligible5for1: false },
  { id: "aff", label: "Affiliates", national: 20, state: 7, total: 27, eligible5for1: false },
  { id: "ret", label: "Retired Professionals", national: 40, state: 7, total: 47, eligible5for1: false },
  { id: "plat", label: "Platinum Industry Partner", national: 0, state: 1600, total: 1600, eligible5for1: false },
  { id: "gold", label: "Gold Industry Partner", national: 0, state: 1400, total: 1400, eligible5for1: false }
];

const EXEC_BOARD = [
  { name: "Rene Osman", role: "President & Conference Chair · Snake River SD", contact: "osmarene@snakeriver.org" },
  { name: "Kendra Holden", role: "President-Elect · Moscow SD #281", contact: "holdenk@msd281.org" },
  { name: "Kristen Homer", role: "Vice-President · West Ada SD", contact: "homer.kristen@westada.org" },
  { name: "Vanna Merrill", role: "Secretary", contact: "merrillvanna@gmail.com" },
  { name: "Bobbie Coleman", role: "Treasurer · Lake Pend Oreille SD", contact: "bobbie.coleman@lposd.org" },
  { name: "Carla Hogue", role: "Executive Assistant & Past President · Kimberly SD", contact: "chogue@kimberly.edu" },
  { name: "Kathryn Rogers", role: "Industry & Vendor Chair", contact: "rogerskatie2022@gmail.com" },
  { name: "Lisa Ward", role: "Membership Chair · West Jefferson SD", contact: "wardl@wjsd.org" },
  { name: "Anne Brock", role: "Communications Chair / ISNF Rep · West Ada SD", contact: "brock.anne@westada.org" },
  { name: "Heather Plain", role: "Public Policy & Legislation Chair · Bonneville SD #93", contact: "plainh@d93.k12.id.us" }
];

const SEARCH_ENTRIES: SearchableEntry[] = [
  {
    title: "Wild Apricot Member Portal & District Single-Invoice Renewal",
    category: "Membership",
    summary: "SNE ($47), SNM ($49), Director ($150), District-Owned SDM & '5 & 1 FREE' incentive calculator.",
    href: "#membership"
  },
  {
    title: "8 Idaho Areas & 29 Local Affiliate Chapters",
    category: "Chapters",
    summary: "Find your Area 1–8 Representative and local chapter from Panhandle to Upper Snake.",
    href: "#chapters"
  },
  {
    title: "Annual State Conference, Boise Food Show & Spring Retreat",
    category: "Events & CEUs",
    summary: "ServSafe® exams, SNS credentialing, MPLH workshops, USDA Advisory Council & vendor expo.",
    href: "#conferences"
  },
  {
    title: "USDA Child Nutrition & Idaho Legislative Advocacy",
    category: "Advocacy",
    summary: "Eliminating Reduced-Price meal co-pays, Medicaid Direct Certification & NSLP/SBP standards.",
    href: "#advocacy"
  },
  {
    title: "2026–2027 ISNA Executive Board & Committee Chairs",
    category: "Leadership",
    summary: "President Rene Osman, President-Elect Kendra Holden, VP Kristen Homer & statewide chairs.",
    href: "#leadership"
  },
  {
    title: "Awards, SNF $1,500 Scholarships & Equipment Grants",
    category: "Scholarships",
    summary: "Employee, Manager & Director of the Year nominations and School Nutrition Foundation grants.",
    href: "#advocacy"
  }
];

export function IdahoSnaFlagship() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedAreaIdx, setSelectedAreaIdx] = useState(7); // Default Area 8 (Snake River / Eastern ID!)
  const [tierId, setTierId] = useState("sne");
  const [staffCount, setStaffCount] = useState(10);
  const [memberPortalUnlocked, setMemberPortalUnlocked] = useState(false);

  const activeArea = AREAS[selectedAreaIdx] ?? AREAS[0];
  const activeTier = MEMBERSHIP_TIERS.find((t) => t.id === tierId) ?? MEMBERSHIP_TIERS[0];
  const freeEarned = activeTier.eligible5for1 ? Math.floor(staffCount / 5) : 0;
  const totalEstimated = staffCount * activeTier.total;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: THEME.bg,
        color: THEME.ink,
        fontFamily: "var(--font-sans)",
        overflowX: "clip"
      }}
    >
      <FlagshipPreloader
        brand="Idaho School Nutrition Association"
        subtitle="Feeding Bodies. Fueling Minds.™"
        tagline="Est. 1957 · 29 Chapters"
        bg={THEME.navy}
        ink="#FAF7F0"
        accent={THEME.gold}
        border="rgba(255,255,255,0.16)"
        eventName="isna:reveal"
      />

      <InstantSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        orgName="Idaho SNA"
        entries={SEARCH_ENTRIES}
        accent={THEME.teal}
      />

      <WcagUtilityBar
        orgLabel="Chartered State Affiliate of the School Nutrition Association (SNA) · 900+ Idaho Child Nutrition Professionals"
        bg={THEME.navy}
        text="#FAF7F0"
        accent={THEME.gold}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {/* STICKY HEADER WITH WILD APRICOT MEMBER SIGN-IN PREVIEW */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 90,
          background: "rgba(250, 247, 240, 0.92)",
          backdropFilter: "blur(14px)",
          borderBottom: `1px solid ${THEME.border}`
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
              color: THEME.ink
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: THEME.teal,
                color: "#FFFFFF",
                display: "grid",
                placeItems: "center",
                fontWeight: 800,
                fontSize: "0.86rem",
                letterSpacing: "0.02em"
              }}
            >
              ISNA
            </span>
            <div>
              <div style={{ fontWeight: 700, fontSize: "0.95rem", letterSpacing: "-0.015em" }}>
                Idaho School Nutrition Association
              </div>
              <div style={{ fontSize: "0.72rem", color: THEME.muted }}>
                Feeding Bodies. Fueling Minds.™
              </div>
            </div>
          </a>

          <nav
            aria-label="Primary navigation"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "clamp(12px, 1.9vw, 22px)",
              flexWrap: "wrap",
              fontSize: "0.85rem",
              fontWeight: 600
            }}
          >
            <a href="#membership" style={{ textDecoration: "none" }}>Membership &amp; Dues</a>
            <a href="#chapters" style={{ textDecoration: "none" }}>8 Areas &amp; 29 Chapters</a>
            <a href="#conferences" style={{ textDecoration: "none" }}>Conferences &amp; Food Show</a>
            <a href="#advocacy" style={{ textDecoration: "none" }}>USDA &amp; Advocacy</a>
            <a href="#leadership" style={{ textDecoration: "none" }}>Executive Board</a>
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button
              type="button"
              onClick={() => {
                setMemberPortalUnlocked((v) => !v);
                document.getElementById("member-hub")?.scrollIntoView({ behavior: "smooth" });
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "9px 15px",
                borderRadius: 999,
                border: `1px solid ${THEME.border}`,
                background: memberPortalUnlocked ? "rgba(0,104,91,0.1)" : "#FFFFFF",
                color: THEME.teal,
                fontSize: "0.82rem",
                fontWeight: 700,
                cursor: "pointer"
              }}
            >
              {memberPortalUnlocked ? <Unlock size={14} /> : <Lock size={14} />}
              <span>{memberPortalUnlocked ? "Member View Active" : "Wild Apricot Login"}</span>
            </button>

            <MagneticCta
              as="a"
              href="#membership"
              style={{
                padding: "9px 18px",
                borderRadius: 999,
                background: THEME.teal,
                color: "#FFFFFF",
                fontSize: "0.83rem",
                fontWeight: 700,
                textDecoration: "none"
              }}
            >
              <span>Join / Renew</span>
            </MagneticCta>
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* ============================================================
            HERO — 2026–2027 PRESIDENTIAL THEME: "STITCHED TOGETHER BY SCHOOL MEALS"
           ============================================================ */}
        <section
          id="top"
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            padding: "clamp(36px, 5.5vw, 76px) clamp(16px, 4vw, 36px)"
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))",
              gap: "clamp(28px, 4.5vw, 54px)",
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
                  background: THEME.quilt,
                  border: `1px solid rgba(226,155,33,0.38)`,
                  color: THEME.navy,
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  marginBottom: 18
                }}
              >
                <Sparkles size={14} style={{ color: THEME.crimson }} />
                <span>2026–2027 Presidential Theme · Education · Communication · Networking</span>
              </div>

              <SilkFocusHeading
                eventName="isna:reveal"
                words={[
                  { word: "Stitched" },
                  { word: "together" },
                  { word: "by" },
                  { word: "school" },
                  { word: "meals" },
                  { word: "across" },
                  { word: "Idaho.", italic: true, color: THEME.teal }
                ]}
                style={{
                  margin: 0,
                  fontSize: "clamp(2.35rem, 4.7vw, 4.25rem)",
                  lineHeight: 1.03,
                  letterSpacing: "-0.034em",
                  fontWeight: 700,
                  color: THEME.navy
                }}
              />

              <p
                style={{
                  margin: "18px 0 0",
                  fontSize: "1.03rem",
                  lineHeight: 1.65,
                  color: THEME.muted,
                  maxWidth: "56ch"
                }}
              >
                Since 1957, the <strong style={{ color: THEME.ink }}>Idaho School Nutrition Association (ISNA)</strong> has
                united <strong style={{ color: THEME.ink }}>935+ child nutrition professionals across 29 local chapters</strong> —
                equipping school kitchens, managers, directors, and industry partners with USDA
                professional training, legislative advocacy, and statewide camaraderie.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 26 }}>
                <MagneticCta
                  as="a"
                  href="#membership"
                  style={{
                    padding: "14px 24px",
                    borderRadius: 999,
                    background: THEME.teal,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "0.92rem",
                    textDecoration: "none"
                  }}
                >
                  <span>Explore Wild Apricot Membership</span>
                  <ArrowUpRight size={16} />
                </MagneticCta>

                <MagneticCta
                  as="a"
                  href="#conferences"
                  style={{
                    padding: "14px 22px",
                    borderRadius: 999,
                    border: `1.5px solid ${THEME.navy}`,
                    background: "#FFFFFF",
                    color: THEME.navy,
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    textDecoration: "none"
                  }}
                >
                  <Calendar size={16} />
                  <span>Conferences &amp; Boise Food Show</span>
                </MagneticCta>
              </div>
            </div>

            {/* PHOTO QUILT MOSAIC (USING REAL SCRAPED ISNA + FARM-TO-SCHOOL WEBP PHOTOS!) */}
            <div style={{ display: "grid", gap: 14 }}>
              <div
                style={{
                  borderRadius: 22,
                  overflow: "hidden",
                  border: `1px solid ${THEME.border}`,
                  boxShadow: "0 20px 50px rgba(16,61,91,0.1)",
                  background: "#FFFFFF"
                }}
              >
                <img
                  src="/images/idaho-sna/isna-leadership-board.webp"
                  alt="Idaho School Nutrition Association Executive Board and Regional Leaders wearing embroidered ISNA jackets"
                  style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover" }}
                />
                <div
                  style={{
                    padding: "14px 20px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 12,
                    flexWrap: "wrap",
                    background: THEME.navy,
                    color: "#FAF7F0"
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>
                      Led by Idaho District Directors, Managers &amp; Kitchen Teams
                    </div>
                    <div style={{ fontSize: "0.76rem", opacity: 0.8 }}>
                      Recognized by the Idaho State Department of Education · SNA State Affiliate
                    </div>
                  </div>
                  <span
                    style={{
                      padding: "4px 12px",
                      borderRadius: 99,
                      background: THEME.gold,
                      color: "#141D22",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.74rem",
                      fontWeight: 700
                    }}
                  >
                    8 Regions · 29 Chapters
                  </span>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <img
                  src="/images/idaho-sna/farm-to-school-salad-bar.webp"
                  alt="Fresh farm-to-school nutrition bar with leafy greens, tomatoes, corn, and lean proteins"
                  style={{
                    width: "100%",
                    aspectRatio: "16 / 10",
                    objectFit: "cover",
                    borderRadius: 16,
                    border: `1px solid ${THEME.border}`
                  }}
                />
                <img
                  src="/images/idaho-sna/healthy-school-nutrition-bowl.webp"
                  alt="Balanced whole-food school nutrition meal with roasted sweet potatoes and fresh produce"
                  style={{
                    width: "100%",
                    aspectRatio: "16 / 10",
                    objectFit: "cover",
                    borderRadius: 16,
                    border: `1px solid ${THEME.border}`
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            WILD APRICOT MEMBERSHIP, DISTRICT "5 & 1 FREE" CALCULATOR & MEMBER HUB
           ============================================================ */}
        <section
          id="membership"
          style={{
            background: THEME.quilt,
            padding: "clamp(54px, 7vw, 88px) clamp(16px, 4vw, 36px)"
          }}
        >
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div style={{ marginBottom: 30 }}>
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: THEME.teal, marginBottom: 6 }}>
                Wild Apricot Membership Architecture · Individual, District-Owned (SDM) &amp; Industry
              </div>
              <h2 style={{ margin: "0 0 10px", fontSize: "clamp(1.85rem, 3.2vw, 2.7rem)", color: THEME.navy }}>
                Transparent Dues &amp; District &ldquo;5 &amp; 1 FREE&rdquo; Calculator.
              </h2>
              <p style={{ margin: 0, maxWidth: "62ch", color: THEME.muted, fontSize: "0.94rem" }}>
                School District-Owned Memberships (SDM) stay transferable when staff change and
                consolidate onto a single district invoice — plus every 5 new SNE or SNM district
                memberships earns <strong>1 FREE membership</strong>.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
                gap: 24,
                alignItems: "start"
              }}
            >
              {/* Dues Calculator */}
              <div
                style={{
                  background: "#FFFFFF",
                  borderRadius: 24,
                  padding: "clamp(22px, 3.5vw, 32px)",
                  border: `1px solid ${THEME.border}`
                }}
              >
                <div style={{ fontWeight: 700, fontSize: "0.88rem", marginBottom: 12 }}>
                  1. Choose ISNA + SNA Combined Membership Category
                </div>
                <div style={{ display: "grid", gap: 8, marginBottom: 18 }}>
                  {MEMBERSHIP_TIERS.map((t) => {
                    const sel = t.id === tierId;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        aria-pressed={sel}
                        onClick={() => {
                          setTierId(t.id);
                          if (t.id === "plat" || t.id === "gold") setStaffCount(1);
                        }}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "11px 14px",
                          borderRadius: 12,
                          border: `1.5px solid ${sel ? THEME.teal : THEME.border}`,
                          background: sel ? "rgba(0,104,91,0.07)" : "#FAF9F5",
                          cursor: "pointer",
                          textAlign: "left"
                        }}
                      >
                        <div>
                          <strong style={{ fontSize: "0.9rem" }}>{t.label}</strong>
                          <div style={{ fontSize: "0.75rem", color: THEME.muted }}>
                            {t.national > 0
                              ? `$${t.national} SNA National + $${t.state} Idaho State`
                              : "Boise Fall Food Expo booth + statewide Director directory"}
                          </div>
                        </div>
                        <span style={{ fontFamily: "var(--font-mono)", fontWeight: 700, color: THEME.teal }}>
                          ${t.total}/yr
                        </span>
                      </button>
                    );
                  })}
                </div>

                {activeTier.total < 500 && (
                  <div style={{ marginBottom: 18 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.84rem", fontWeight: 600, marginBottom: 6 }}>
                      <span>District / Team Roster Count</span>
                      <span style={{ fontFamily: "var(--font-mono)", color: THEME.teal }}>{staffCount} members</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={35}
                      value={staffCount}
                      onChange={(e) => setStaffCount(Number(e.target.value))}
                      aria-label="Number of team members"
                      style={{ width: "100%", accentColor: THEME.teal }}
                    />
                  </div>
                )}

                <div
                  style={{
                    padding: 16,
                    borderRadius: 16,
                    background: THEME.navy,
                    color: "#FAF7F0",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 12
                  }}
                >
                  <div>
                    <div style={{ fontSize: "0.75rem", opacity: 0.8 }}>Estimated Annual Consolidated Invoice</div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "1.55rem", fontWeight: 700, color: THEME.gold }}>
                      ${totalEstimated.toLocaleString()}
                    </div>
                  </div>
                  {freeEarned > 0 && (
                    <span
                      style={{
                        padding: "6px 12px",
                        borderRadius: 99,
                        background: THEME.orchard,
                        color: "#FFF",
                        fontSize: "0.78rem",
                        fontWeight: 700
                      }}
                    >
                      +{freeEarned} FREE &ldquo;5 &amp; 1&rdquo; Bonus Membership{freeEarned > 1 ? "s" : ""}!
                    </span>
                  )}
                </div>
              </div>

              {/* Wild Apricot Public vs Members-Only Portal Preview */}
              <div
                id="member-hub"
                style={{
                  background: "#FFFFFF",
                  borderRadius: 24,
                  padding: "clamp(22px, 3.5vw, 32px)",
                  border: `1px solid ${THEME.border}`
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
                  <div>
                    <div style={{ fontSize: "0.75rem", fontWeight: 700, color: THEME.crimson }}>
                      WILD APRICOT PORTAL ARCHITECTURE
                    </div>
                    <h3 style={{ margin: "4px 0 0", fontSize: "1.25rem", color: THEME.navy }}>
                      {memberPortalUnlocked ? "Members-Only Resource Vault" : "One-Click Member Self-Service"}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setMemberPortalUnlocked((v) => !v)}
                    style={{
                      padding: "8px 14px",
                      borderRadius: 99,
                      border: "none",
                      background: memberPortalUnlocked ? THEME.orchard : THEME.navy,
                      color: "#FFF",
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      cursor: "pointer"
                    }}
                  >
                    {memberPortalUnlocked ? "Switch to Public View" : "Preview Logged-In Member View"}
                  </button>
                </div>

                <p style={{ margin: "0 0 16px", fontSize: "0.88rem", color: THEME.muted, lineHeight: 1.6 }}>
                  Replaces StarChapter&rsquo;s legacy table login and stalled Whova widgets with clean
                  role-based Wild Apricot permissions for Board Chairs, Chapter Officers, District
                  Directors, and Industry Sponsors.
                </p>

                <div style={{ display: "grid", gap: 10 }}>
                  {[
                    {
                      title: "USDA Professional Standards & ServSafe® CEU Certificates",
                      desc: "Download conference CEU transcripts, SNS exam prep guides, and FDA 9th-allergen (sesame) HACCP templates.",
                      membersOnly: true
                    },
                    {
                      title: "Single-Click Conference & Boise Food Show Registration",
                      desc: "Early-bird member pricing, Platinum/Gold booth selection, and automated email receipts inside Wild Apricot.",
                      membersOnly: false
                    },
                    {
                      title: "Idaho School Nutrition Job Board & District Classifieds",
                      desc: "Auto-expiring 60-day district job postings so 2-year-old expired listings never clutter the site.",
                      membersOnly: false
                    },
                    {
                      title: "Chapter Officer Toolkit & Monthly Bylaws Archive",
                      desc: "Bylaws-compliant monthly news publishing, House of Delegates packets, and regional roster exports.",
                      membersOnly: true
                    }
                  ].map((item) => (
                    <div
                      key={item.title}
                      style={{
                        padding: "13px 15px",
                        borderRadius: 14,
                        background: item.membersOnly && memberPortalUnlocked ? "rgba(45,106,46,0.08)" : "#FAF9F5",
                        border: `1px solid ${item.membersOnly && memberPortalUnlocked ? THEME.orchard : THEME.border}`
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "center" }}>
                        <strong style={{ fontSize: "0.88rem" }}>{item.title}</strong>
                        <span
                          style={{
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            padding: "2px 8px",
                            borderRadius: 99,
                            background: item.membersOnly
                              ? memberPortalUnlocked
                                ? THEME.orchard
                                : "rgba(198,32,38,0.12)"
                              : "rgba(0,104,91,0.12)",
                            color: item.membersOnly
                              ? memberPortalUnlocked
                                ? "#FFF"
                                : THEME.crimson
                              : THEME.teal
                          }}
                        >
                          {item.membersOnly
                            ? memberPortalUnlocked
                              ? "UNLOCKED"
                              : "MEMBERS ONLY"
                            : "PUBLIC"}
                        </span>
                      </div>
                      <div style={{ fontSize: "0.8rem", color: THEME.muted, marginTop: 4 }}>{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            RECONCILED 8 IDAHO AREAS & 29 LOCAL CHAPTERS EXPLORER
           ============================================================ */}
        <section
          id="chapters"
          style={{
            padding: "clamp(54px, 7vw, 88px) clamp(16px, 4vw, 36px)",
            maxWidth: 1240,
            margin: "0 auto"
          }}
        >
          <div style={{ marginBottom: 26 }}>
            <div style={{ fontSize: "0.78rem", fontWeight: 700, color: THEME.teal, marginBottom: 6 }}>
              Statewide Regional Directory · Reconciled 2026–2027 Roster
            </div>
            <h2 style={{ margin: "0 0 8px", fontSize: "clamp(1.85rem, 3.2vw, 2.65rem)", color: THEME.navy }}>
              8 Geographic Areas. 29 Local Affiliate Chapters.
            </h2>
            <p style={{ margin: 0, maxWidth: "60ch", color: THEME.muted, fontSize: "0.94rem" }}>
              Select your region across Idaho to connect directly with your Area Representative
              and local school district chapters.
            </p>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 22 }} role="tablist" aria-label="Idaho SNA regions">
            {AREAS.map((a, idx) => {
              const sel = idx === selectedAreaIdx;
              return (
                <button
                  key={a.id}
                  type="button"
                  role="tab"
                  aria-selected={sel}
                  onClick={() => setSelectedAreaIdx(idx)}
                  style={{
                    padding: "9px 16px",
                    borderRadius: 999,
                    fontWeight: 700,
                    fontSize: "0.83rem",
                    border: `1.5px solid ${sel ? THEME.teal : THEME.border}`,
                    background: sel ? THEME.teal : "#FFFFFF",
                    color: sel ? "#FFFFFF" : THEME.navy,
                    cursor: "pointer"
                  }}
                >
                  {a.code}: {a.name.split("/")[0].trim()}
                </button>
              );
            })}
          </div>

          <div
            style={{
              background: "#FFFFFF",
              borderRadius: 24,
              padding: "clamp(22px, 3.5vw, 34px)",
              border: `1px solid ${THEME.border}`,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
              gap: 24,
              alignItems: "center"
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  padding: "4px 11px",
                  borderRadius: 99,
                  background: THEME.quilt,
                  color: THEME.navy
                }}
              >
                {activeArea.code} · {activeArea.counties}
              </span>
              <h3 style={{ margin: "12px 0 6px", fontSize: "1.5rem", color: THEME.navy }}>
                {activeArea.name}
              </h3>
              <p style={{ margin: "0 0 14px", fontSize: "0.92rem", color: THEME.muted }}>
                <strong>Area Representative:</strong> {activeArea.rep}
                <br />
                <a href={`mailto:${activeArea.email}`} style={{ color: THEME.teal, fontWeight: 600 }}>
                  {activeArea.email}
                </a>
              </p>
            </div>

            <div>
              <div style={{ fontSize: "0.8rem", fontWeight: 700, color: THEME.muted, marginBottom: 10 }}>
                Active Local Chapters in {activeArea.code}:
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {activeArea.chapters.map((ch) => (
                  <span
                    key={ch}
                    style={{
                      padding: "8px 14px",
                      borderRadius: 12,
                      background: "#FAF8F2",
                      border: `1px solid ${THEME.border}`,
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      color: THEME.ink
                    }}
                  >
                    {ch}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            CONFERENCES, BOISE FOOD SHOW, LEGISLATIVE ADVOCACY & SCHOLARSHIPS
           ============================================================ */}
        <section
          id="conferences"
          style={{
            background: THEME.navy,
            color: "#FAF7F0",
            padding: "clamp(58px, 7.5vw, 96px) clamp(16px, 4vw, 36px)"
          }}
        >
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div style={{ marginBottom: 32 }}>
              <div style={{ color: THEME.gold, fontSize: "0.78rem", fontWeight: 700, marginBottom: 6 }}>
                Statewide Training, Industry Expo &amp; Policy Leadership
              </div>
              <h2 style={{ margin: 0, fontSize: "clamp(1.9rem, 3.4vw, 2.85rem)" }}>
                Conferences, Boise Food Show &amp; Child Nutrition Advocacy.
              </h2>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
                gap: 22
              }}
            >
              <article
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: 22,
                  padding: 24
                }}
              >
                <div style={{ color: THEME.gold, fontSize: "0.76rem", fontWeight: 700 }}>
                  BOISE · THE RIVERSIDE HOTEL
                </div>
                <h3 style={{ margin: "8px 0 10px", fontSize: "1.3rem" }}>
                  ISNA Food Show &amp; Education Sessions
                </h3>
                <p style={{ margin: 0, fontSize: "0.88rem", lineHeight: 1.65, opacity: 0.86 }}>
                  Directors Hour, Industry Partner Food Expo, Meals Per Labor Hour (MPLH) &amp;
                  Storage Labs, USDA Advisory Council with Idaho SDE, and 5-hour Elevate
                  professional development.
                </p>
              </article>

              <article
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: 22,
                  padding: 24
                }}
              >
                <div style={{ color: THEME.gold, fontSize: "0.76rem", fontWeight: 700 }}>
                  JUNE ANNUAL STATE CONFERENCE
                </div>
                <h3 style={{ margin: "8px 0 10px", fontSize: "1.3rem" }}>
                  3-Day Statewide Conference &amp; SNS Exam
                </h3>
                <p style={{ margin: 0, fontSize: "0.88rem", lineHeight: 1.65, opacity: 0.86 }}>
                  House of Delegates, 8-hour ServSafe® training &amp; proctored exam, ICN Food
                  Allergies, Eat Smart Idaho sessions, Officer Installation Banquet, and ISNF
                  Silent Auction.
                </p>
              </article>

              <article
                id="advocacy"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(226,155,33,0.36)",
                  borderRadius: 22,
                  padding: 24
                }}
              >
                <div style={{ color: THEME.gold, fontSize: "0.76rem", fontWeight: 700 }}>
                  WASHINGTON, D.C. &amp; BOISE ADVOCACY
                </div>
                <h3 style={{ margin: "8px 0 10px", fontSize: "1.3rem" }}>
                  Legislative Action &amp; $1,500 SNF Scholarships
                </h3>
                <p style={{ margin: 0, fontSize: "0.88rem", lineHeight: 1.65, opacity: 0.86 }}>
                  Advocating to eliminate the Reduced-Price co-pay for working Idaho families,
                  expand Medicaid Direct Certification, and fund Employee, Manager &amp; Director
                  of the Year awards plus kitchen equipment grants.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ============================================================
            2026–2027 EXECUTIVE BOARD & COMMITTEE CHAIRS
           ============================================================ */}
        <section
          id="leadership"
          style={{
            padding: "clamp(54px, 7vw, 88px) clamp(16px, 4vw, 36px)",
            maxWidth: 1240,
            margin: "0 auto"
          }}
        >
          <div style={{ marginBottom: 26 }}>
            <div style={{ fontSize: "0.78rem", fontWeight: 700, color: THEME.teal, marginBottom: 6 }}>
              2026 – 2027 Governance
            </div>
            <h2 style={{ margin: 0, fontSize: "clamp(1.85rem, 3.2vw, 2.6rem)", color: THEME.navy }}>
              ISNA Executive Board &amp; Statewide Chairs.
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 270px), 1fr))",
              gap: 14
            }}
          >
            {EXEC_BOARD.map((m) => (
              <div
                key={m.name}
                style={{
                  background: "#FFFFFF",
                  borderRadius: 18,
                  padding: "16px 18px",
                  border: `1px solid ${THEME.border}`
                }}
              >
                <div style={{ fontWeight: 700, fontSize: "0.98rem", color: THEME.navy }}>{m.name}</div>
                <div style={{ fontSize: "0.8rem", color: THEME.muted, margin: "3px 0 8px" }}>{m.role}</div>
                <a
                  href={`mailto:${m.contact}`}
                  style={{ fontSize: "0.8rem", fontWeight: 600, color: THEME.teal, textDecoration: "none" }}
                >
                  {m.contact}
                </a>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* ============================================================
          @KOPP SIGNATURE FOOTER #1 — FROSTED GLASS SLIDE-OVER FOOTER
         ============================================================ */}
      <div style={{ padding: "0 clamp(16px, 4vw, 36px)" }}>
        <div
          style={{
            maxWidth: 1160,
            margin: "0 auto -34px",
            position: "relative",
            zIndex: 1,
            borderRadius: 26,
            overflow: "hidden",
            background: THEME.teal,
            color: "#FFFFFF",
            padding: "clamp(26px, 4vw, 40px)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            transform: "scale(0.985)"
          }}
        >
          <div>
            <div style={{ fontSize: "0.76rem", fontWeight: 700, color: "#BCECE5" }}>
              READY FOR FEBRUARY 2027 WILD APRICOT MIGRATION
            </div>
            <div style={{ fontSize: "clamp(1.35rem, 2.5vw, 1.9rem)", fontWeight: 700, marginTop: 4 }}>
              Together, we nourish Idaho&rsquo;s future — one school meal at a time.
            </div>
          </div>
          <MagneticCta
            as="a"
            href="mailto:osmarene@snakeriver.org?subject=ISNA%20Membership%20or%20Chapter%20Inquiry"
            style={{
              padding: "13px 22px",
              borderRadius: 999,
              background: THEME.gold,
              color: "#141D22",
              fontWeight: 700,
              fontSize: "0.9rem",
              textDecoration: "none"
            }}
          >
            <Mail size={15} />
            <span>Contact ISNA Leadership</span>
          </MagneticCta>
        </div>
      </div>

      {/* Frosted Blur Footer Gliding Over the Lower Edge of the Harvest Card */}
      <footer
        style={{
          position: "relative",
          zIndex: 2,
          background: "rgba(16, 61, 91, 0.88)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          color: "#FAF7F0",
          borderTop: "1px solid rgba(255,255,255,0.18)",
          padding: "clamp(48px, 6vw, 68px) clamp(16px, 4vw, 36px) 36px"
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
              Idaho School Nutrition Association (ISNA)
            </div>
            <p style={{ margin: 0, fontSize: "0.84rem", opacity: 0.8, lineHeight: 1.65 }}>
              501(c)(6) Non-Profit Educational Association · Chartered 1957
              <br />
              P.O. Box 83720, Boise, ID 83720-0027
              <br />
              President Rene Osman:{" "}
              <a href="tel:+12086843001" style={{ color: THEME.gold }}>
                (208) 684-3001
              </a>{" "}
              ·{" "}
              <a href="mailto:osmarene@snakeriver.org" style={{ color: THEME.gold }}>
                osmarene@snakeriver.org
              </a>
            </p>
          </div>

          <div>
            <div style={{ fontWeight: 700, fontSize: "0.86rem", color: THEME.gold, marginBottom: 8 }}>
              Member &amp; Partner Links
            </div>
            <div style={{ display: "grid", gap: 6, fontSize: "0.84rem" }}>
              <a href="#membership" style={{ color: "inherit", textDecoration: "none" }}>Wild Apricot Dues &amp; SDM 5 &amp; 1 Free</a>
              <a href="#chapters" style={{ color: "inherit", textDecoration: "none" }}>Areas 1–8 &amp; 29 Local Chapters</a>
              <a href="#conferences" style={{ color: "inherit", textDecoration: "none" }}>Annual Conference &amp; Boise Food Show</a>
              <a href="#advocacy" style={{ color: "inherit", textDecoration: "none" }}>USDA Standards &amp; SNF Scholarships</a>
            </div>
          </div>

          <div>
            <div style={{ fontWeight: 700, fontSize: "0.86rem", color: THEME.gold, marginBottom: 8 }}>
              Privacy, Accessibility &amp; Site Architecture
            </div>
            <div style={{ display: "grid", gap: 6, fontSize: "0.84rem" }}>
              <Link href="/preview/idaho-sna/privacy" style={{ color: "inherit", textDecoration: "none" }}>
                Member Data &amp; Privacy Policy
              </Link>
              <Link href="/preview/idaho-sna/404" style={{ color: "inherit", textDecoration: "none" }}>
                Custom StarChapter-Redirect 404 Page
              </Link>
              <a href="/preview/idaho-sna/sitemap.xml" style={{ color: "inherit", textDecoration: "none" }}>
                Approved Wild Apricot XML Sitemap
              </a>
              <a href="/preview/idaho-sna/robots.txt" style={{ color: "inherit", textDecoration: "none" }}>
                SEO &amp; AI Search robots.txt
              </a>
            </div>
          </div>
        </div>

        <div
          style={{
            maxWidth: 1240,
            margin: "26px auto 0",
            paddingTop: 16,
            borderTop: "1px solid rgba(255,255,255,0.12)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 10,
            fontSize: "0.78rem",
            opacity: 0.72
          }}
        >
          <span>© 2026 Idaho School Nutrition Association · 100% Association-Owned Domain &amp; Wild Apricot Architecture</span>
          <span>Feeding Bodies. Fueling Minds.™ · WCAG 2.1 AA Accessible</span>
        </div>
      </footer>
    </div>
  );
}
