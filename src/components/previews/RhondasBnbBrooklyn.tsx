"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Compass,
  Landmark,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  Sparkles,
  Train,
  Trees,
  Utensils,
  X
} from "lucide-react";

interface BrownstoneSuite {
  id: string;
  num: string;
  shortTab: string;
  tag: string;
  name: string;
  spec: string;
  weekdayUsd: number;
  weekendUsd: number;
  cleaningUsd: number;
  maxAdults: number;
  defaultAdults: number;
  inclusion: string;
  image: string;
}

const WIX_BOOKING_URL = "https://www.rhondasbedandbreakfast.com/rooms";

const SUITES: BrownstoneSuite[] = [
  {
    id: "main-suite",
    num: "01",
    shortTab: "650 sq ft Main Suite",
    tag: "2nd Floor Private Brownstone Apartment",
    name: "The Bed-Stuy Main Suite",
    spec: "650 sq ft · Queen Bedroom, Living Salon, Full Kitchen & Brownstone Office Den",
    weekdayUsd: 260,
    weekendUsd: 280,
    cleaningUsd: 100,
    maxAdults: 2,
    defaultAdults: 2,
    inclusion: "Private 1BR apartment · Stocked kitchen essentials, robes & slippers",
    image: "/images/rhondas-bnb/main-suite-hero.webp"
  },
  {
    id: "standard-suite",
    num: "02",
    shortTab: "Parlor & Damask Room",
    tag: "350 sq ft · Continental Breakfast Included",
    name: "Garden & Damask Reading Suite",
    spec: "Queen Pillow-Top Room + Private Damask Sitting Parlor & En-Suite Bath",
    weekdayUsd: 200,
    weekendUsd: 250,
    cleaningUsd: 100,
    maxAdults: 2,
    defaultAdults: 2,
    inclusion: "Includes culinary continental breakfast & rear garden kitchen access",
    image: "/images/rhondas-bnb/standard-room-hero.webp"
  },
  {
    id: "damask-parlor",
    num: "03",
    shortTab: "Damask Study & Green Room",
    tag: "Two-Room Pairing · Up to 4 Adults",
    name: "Standard + Green Room Pairing",
    spec: "Two Private Bedrooms + Damask Sitting Room (Available on Request · 2–4 Adults)",
    weekdayUsd: 400,
    weekendUsd: 500,
    cleaningUsd: 100,
    maxAdults: 4,
    defaultAdults: 4,
    inclusion: "Two private rooms ($200–$250/room) · Continental breakfast included",
    image: "/images/rhondas-bnb/standard-room-sitting.webp"
  }
];

const REEL_FRAMES = [
  {
    img: "/images/rhondas-bnb/backyard-garden.webp",
    caption: "Tranquil Rear Brownstone Garden Oasis"
  },
  {
    img: "/images/rhondas-bnb/main-suite-living-bistro.webp",
    caption: "650 sq ft Second-Floor Living Salon & Bistro"
  },
  {
    img: "/images/rhondas-bnb/brownstone-hallway.webp",
    caption: "1899 Original Millwork & Skylit Stairway"
  },
  {
    img: "/images/rhondas-bnb/standard-room-gourmet-kitchen.webp",
    caption: "Gourmet Breakfast Kitchen Facing the Garden"
  }
];

const BROWNSTONE_DETAILS = [
  {
    title: "Culinary Morning Table",
    sub: "Chef-crafted continental & custom vegan breakfasts",
    img: "/images/rhondas-bnb/standard-room-gourmet-kitchen.webp",
    icon: Coffee
  },
  {
    title: "Rear Garden Sanctuary",
    sub: "Landscaped quiet courtyard behind 26 Van Buren",
    img: "/images/rhondas-bnb/backyard-garden.webp",
    icon: Trees
  },
  {
    title: "650 sq ft Suite Living",
    sub: "Full kitchen, brownstone study den & multi-room AC",
    img: "/images/rhondas-bnb/main-suite-kitchen.webp",
    icon: Sparkles
  },
  {
    title: "Robes & Concierge Care",
    sub: "Plush robes, slippers, umbrellas & NYC guidance",
    img: "/images/rhondas-bnb/hospitality-towel-detail.webp",
    icon: Compass
  }
];

const BROOKLYN_GUIDE = [
  {
    title: "J / M / Z & G Subway Lines",
    sub: "8–10 min walk · 25 mins direct into Manhattan",
    img: "",
    icon: Train
  },
  {
    title: "Tompkins Ave Cafés & Dining",
    sub: "4–10 min walk · BKLYN Blend, Macosa & Warude",
    img: "",
    icon: Utensils
  },
  {
    title: "Herbert Von King Park",
    sub: "2 blocks south · Historic tree-lined Bed-Stuy park",
    img: "",
    icon: Trees
  },
  {
    title: "Brooklyn Museum & Prospect Park",
    sub: "12–15 mins · Botanic Garden, BAM & Barclays Center",
    img: "",
    icon: Landmark
  }
];

const FAQS = [
  {
    q: "Breakfast, private kitchens & extended stays",
    a: "Standard Room includes Rhonda's continental breakfast. The 650 sq ft Main Suite features a full private kitchen stocked with coffee & morning essentials, and welcomes both nightly and long-term stays."
  },
  {
    q: "Check-in 4:00 PM & serene adults-only house",
    a: "Check-in from 4:00 PM · Check-out by 11:00 AM. Adults-only brownstone sanctuary (no children or pets) with a $100 per-stay cleaning fee."
  },
  {
    q: "Manhattan subway access, JFK/LGA & street parking",
    a: "8–10 min walk to J/M/Z & G trains (~25 mins to Manhattan), ~25 mins by taxi to JFK or LaGuardia, and peaceful tree-lined street parking."
  }
];

const REVIEWS = [
  {
    by: "Gr Collins",
    role: "Google Review · 5★",
    short: "Exceptionally clean, artistically decorated & breakfasts prepared like a culinary pro.",
    text: "Beautiful, exceptionally clean, and artistically decorated throughout. Breakfasts were prepared with the skill of a culinary professional, and Rhonda makes you feel right at home."
  },
  {
    by: "Thelma",
    role: "2nd-Floor Suite · 5★",
    short: "Our comfort was #1 — lighted stairway, full kitchen, living room & stylish brownstone den.",
    text: "We booked the 2nd-floor suite and saw immediately that our comfort was #1 — full kitchen, queen bedroom, living room, and a stylish den overlooking the brownstones."
  },
  {
    by: "Emma Russell",
    role: "Google Review · 5★",
    short: "Quiet brownstone street, garden views, damask sitting room & 10-min walk to the subway.",
    text: "Impeccably clean bedroom facing the back garden, lovely sitting room, luxury shower, and breakfasts that set us up for NYC — just a 10-minute walk to the subway."
  },
  {
    by: "Prince & Alana",
    role: "10-Night Stay · 10/10",
    short: "Stayed 10 days — Rhonda & André thought of everything from bathrobes to umbrellas.",
    text: "We stayed 10 days — a perfect 10 out of 10! Rhonda and André are so welcoming, and they have every detail covered from bathrobes to umbrellas."
  }
];

const CHAPTERS = [
  { num: "01", title: "Brownstone" },
  { num: "02", title: "Suites" },
  { num: "03", title: "Guest Voices" },
  { num: "04", title: "Reserve" },
  { num: "05", title: "Brooklyn" },
  { num: "06", title: "Innkeeper" }
];

export function RhondasBnbBrooklyn() {
  const [stage, setStage] = useState<"loading" | "unfolding" | "open">("loading");
  const [activePage, setActivePage] = useState<number>(0);
  const [islandOpen, setIslandOpen] = useState<boolean>(false);

  const [suiteIdx, setSuiteIdx] = useState<number>(0);
  const [pickerOpen, setPickerOpen] = useState<boolean>(false);
  const [isWeekend, setIsWeekend] = useState<boolean>(false);
  const [nights, setNights] = useState<number>(3);
  const [adults, setAdults] = useState<number>(2);

  const [exploreTab, setExploreTab] = useState<"brownstone" | "brooklyn">("brownstone");
  const [reviewIdx, setReviewIdx] = useState<number>(0);
  const [reelIdx, setReelIdx] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const pageRefs = useRef<(HTMLElement | null)[]>([]);
  const railRef = useRef<HTMLDivElement | null>(null);
  const tabBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pickerRef = useRef<HTMLDivElement | null>(null);
  const islandRef = useRef<HTMLDivElement | null>(null);

  const activeSuite = SUITES[suiteIdx] ?? SUITES[0];
  const activeReel = REEL_FRAMES[reelIdx] ?? REEL_FRAMES[0];

  useEffect(() => {
    const t1 = window.setTimeout(() => setStage("unfolding"), 860);
    const t2 = window.setTimeout(() => setStage("open"), 1480);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    const iv = window.setInterval(() => {
      setReviewIdx((i) => (i + 1) % REVIEWS.length);
      setReelIdx((i) => (i + 1) % REEL_FRAMES.length);
    }, 4300);
    return () => window.clearInterval(iv);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (pickerRef.current && !pickerRef.current.contains(target)) {
        setPickerOpen(false);
      }
      if (islandRef.current && !islandRef.current.contains(target)) {
        setIslandOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
            const idx = Number((entry.target as HTMLElement).dataset.idx || "0");
            setActivePage(idx);
          }
        }
      },
      { root: null, threshold: [0.55] }
    );

    pageRefs.current.forEach((el) => {
      if (el) io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  const jumpToPage = (idx: number) => {
    setIslandOpen(false);
    const target = pageRefs.current[idx];
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const selectSuite = (idx: number, goToReserve = false) => {
    const s = SUITES[idx] ?? SUITES[0];
    setSuiteIdx(idx);
    setAdults(s.defaultAdults);
    setPickerOpen(false);
    const rail = railRef.current;
    const btn = tabBtnRefs.current[idx];
    if (rail && btn) {
      const targetLeft = btn.offsetLeft - rail.clientWidth / 2 + btn.offsetWidth / 2;
      rail.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
    if (goToReserve) jumpToPage(3);
  };

  const nightlyUsd = isWeekend ? activeSuite.weekendUsd : activeSuite.weekdayUsd;
  const totalUsd = nightlyUsd * nights + activeSuite.cleaningUsd;
  const adultWord = adults === 1 ? "adult" : "adults";

  const inquirySubject = `Direct Stay Inquiry — ${activeSuite.name} (${nights} Nights)`;
  const inquiryBody = [
    `Hello Rhonda,`,
    ``,
    `I would love to check availability for a direct stay at Rhonda's Bed and Breakfast (26 Van Buren St, Brooklyn):`,
    `• Suite: ${activeSuite.name} (${isWeekend ? "Weekend" : "Weekday"} Rate)`,
    `• Stay: ${nights} ${nights === 1 ? "Night" : "Nights"} · ${adults} ${adults === 1 ? "Adult" : "Adults"}`,
    `• Estimated Total: $${totalUsd.toLocaleString("en-US")} ($${nightlyUsd}/night × ${nights} + $${activeSuite.cleaningUsd} cleaning fee)`,
    ``,
    `Preferred Check-in Date: `,
    `Guest Name & Phone: `
  ].join("\n");

  const directEmailHref = `mailto:rhondasbnb@gmail.com?subject=${encodeURIComponent(
    inquirySubject
  )}&body=${encodeURIComponent(inquiryBody)}`;

  const studioEmailHref =
    "mailto:desk@odinsystems.in?subject=" +
    encodeURIComponent("Rhonda's B&B — Custom Website Preview");

  return (
    <div className="rb-shell">
      <style>{`
        html:has(.rb-shell) {
          scroll-snap-type: y mandatory;
          scrollbar-width: none;
          background: #17120F;
        }
        html:has(.rb-shell)::-webkit-scrollbar {
          display: none;
        }
        .rb-shell {
          --rb-brownstone: #2B1D17;
          --rb-obsidian: #17120F;
          --rb-terracotta: #8D4B32;
          --rb-brass: #C9965B;
          --rb-sandstone: #F6F2EC;
          --rb-parlor: #ECE5DA;
          --rb-card: #FCFBF8;
          --rb-ink: #1B1411;
          --rb-muted: #665A52;
          --rb-line: rgba(43, 29, 23, 0.12);
          position: relative;
          width: 100%;
          min-height: 100svh;
          background: var(--rb-obsidian);
          color: var(--rb-ink);
          line-height: 1.38;
          font-family: var(--font-sans, 'Plus Jakarta Sans', system-ui, sans-serif);
        }

        /* 1. Bespoke 1899 Brooklyn Brownstone Stoop & Arch Windows Preloader */
        .rb-loader {
          position: fixed;
          inset: 0;
          z-index: 200;
          background: #17120F;
          color: #F6F2EC;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 24px;
          transition: opacity 0.36s ease;
        }
        .rb-loader.is-done {
          opacity: 0;
          pointer-events: none;
        }
        .rb-loader-card {
          width: min(300px, 84vw);
          padding: 28px 22px 24px;
          border-radius: 22px;
          background: #221814;
          border: 1px solid rgba(201, 150, 91, 0.32);
          text-align: center;
        }
        .rb-lamp-pulse {
          animation: rbParlorGlow 1.15s ease-in-out infinite alternate;
        }
        @keyframes rbParlorGlow {
          from { opacity: 0.45; }
          to { opacity: 1; }
        }
        .rb-progress-track {
          width: 100%;
          height: 2px;
          border-radius: 999px;
          background: rgba(246, 242, 236, 0.12);
          overflow: hidden;
          margin-top: 18px;
        }
        .rb-progress-bar {
          height: 100%;
          width: 100%;
          background: var(--rb-brass);
          transform-origin: left center;
          animation: rbFillProgress 0.84s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes rbFillProgress {
          from { transform: scaleX(0.06); }
          to { transform: scaleX(1); }
        }

        /* 2. Center-Aperture Unfold */
        .rb-unfold-stage { width: 100%; }
        .rb-unfold-stage.is-folded {
          height: 100svh;
          overflow: hidden;
          clip-path: inset(26% 32% 26% 32% round 24px);
          transform: scale(0.95);
        }
        @media (max-width: 640px) {
          .rb-unfold-stage.is-folded {
            clip-path: inset(24% 12% 24% 12% round 22px);
            transform: scale(0.95);
          }
        }
        .rb-unfold-stage.is-unfolding {
          height: 100svh;
          overflow: hidden;
          clip-path: inset(0% 0% 0% 0% round 0px);
          transform: scale(1);
          transition:
            clip-path 0.6s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .rb-unfold-stage.is-open {
          clip-path: none;
          transform: none;
        }

        /* 3. Espresso Ironwork & Brass Dynamic Island */
        .rb-island-shell {
          position: fixed;
          top: 10px;
          left: 0;
          right: 0;
          z-index: 120;
          display: flex;
          justify-content: center;
          padding: 0 12px;
          pointer-events: none;
        }
        .rb-island {
          pointer-events: auto;
          background: rgba(23, 18, 15, 0.93);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          color: #F6F2EC;
          border: 1px solid rgba(201, 150, 91, 0.34);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.34);
          border-radius: 999px;
          width: fit-content;
          max-width: calc(100vw - 28px);
          overflow: hidden;
        }
        .rb-island.is-expanded {
          border-radius: 22px;
          width: min(326px, calc(100vw - 28px));
        }
        .rb-island-bar {
          min-height: 38px;
          padding: 4px 7px 4px 13px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          cursor: pointer;
          user-select: none;
        }
        .rb-island-dot {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: var(--rb-brass);
          flex-shrink: 0;
        }
        .rb-island-drawer {
          padding: 10px 12px 12px;
          border-top: 1px solid rgba(246, 242, 236, 0.09);
          display: grid;
          gap: 8px;
        }
        .rb-island-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 6px;
        }
        .rb-island-jump {
          appearance: none;
          border: 1px solid rgba(246, 242, 236, 0.1);
          background: rgba(246, 242, 236, 0.04);
          color: #F6F2EC;
          border-radius: 11px;
          padding: 8px 10px;
          text-align: left;
          font-size: 0.74rem;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 7px;
        }
        .rb-island-jump.is-current {
          background: rgba(201, 150, 91, 0.22);
          border-color: rgba(201, 150, 91, 0.56);
          color: #FFF;
        }

        /* 4. 100svh Brownstone Folio Deck */
        .rb-deck { width: 100%; }
        .rb-page {
          position: relative;
          width: 100%;
          height: 100svh;
          min-height: 100svh;
          scroll-snap-align: start;
          padding: 54px clamp(10px, 2.4vw, 28px) 10px;
          box-sizing: border-box;
          display: flex;
        }
        .rb-page-bleed {
          padding: 0 !important;
          overflow: hidden;
        }
        .rb-hero-bleed {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 66px clamp(18px, 4.5vw, 56px) clamp(16px, 3vh, 32px);
          box-sizing: border-box;
          color: #F6F2EC;
          background: #17120F;
        }
        .rb-hero-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 35%;
          z-index: 0;
        }
        .rb-hero-vignette {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            180deg,
            rgba(23, 18, 15, 0.76) 0%,
            rgba(23, 18, 15, 0.22) 45%,
            rgba(23, 18, 15, 0.9) 100%
          );
        }

        .rb-sheet {
          width: 100%;
          max-width: 1080px;
          height: 100%;
          margin: 0 auto;
          background: var(--rb-sandstone);
          border: 1px solid rgba(201, 150, 91, 0.25);
          border-radius: 24px;
          padding: clamp(14px, 2.5vh, 32px) clamp(15px, 3.5vw, 42px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          box-sizing: border-box;
        }
        .rb-sheet-alt { background: var(--rb-parlor); }

        .rb-folio-kicker {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 2px;
          font-family: var(--font-mono, monospace);
          text-transform: uppercase;
          letter-spacing: 0.13em;
        }
        .rb-kicker-num { font-size: 0.58rem; color: var(--rb-muted); font-weight: 500; }
        .rb-kicker-label { font-size: 0.64rem; color: var(--rb-terracotta); font-weight: 700; }

        .rb-page-h {
          font-family: var(--font-serif, 'Instrument Serif', Georgia, serif);
          font-weight: 400;
          font-size: clamp(1.75rem, 3.9vw, 3rem);
          line-height: 1.03;
          letter-spacing: -0.02em;
          margin: 4px 0 0;
          color: var(--rb-ink);
        }
        .rb-page-h em { font-style: italic; color: var(--rb-terracotta); }

        .rb-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 41px;
          padding: 0 20px;
          border-radius: 999px;
          background: var(--rb-brownstone);
          color: #F6F2EC;
          font-weight: 600;
          font-size: 0.82rem;
          text-decoration: none;
          border: none;
          cursor: pointer;
          white-space: nowrap;
        }
        .rb-btn-brass {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 41px;
          padding: 0 20px;
          border-radius: 999px;
          background: var(--rb-brass);
          color: #1A130F;
          font-weight: 700;
          font-size: 0.82rem;
          text-decoration: none;
          border: none;
          cursor: pointer;
          white-space: nowrap;
        }
        .rb-btn-ghost {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-height: 41px;
          padding: 0 17px;
          border-radius: 999px;
          background: transparent;
          color: var(--rb-ink);
          border: 1px solid rgba(43, 29, 23, 0.22);
          font-weight: 600;
          font-size: 0.82rem;
          text-decoration: none;
          cursor: pointer;
          white-space: nowrap;
        }

        .rb-lux-rail {
          position: relative;
          display: flex;
          align-items: center;
          gap: 4px;
          overflow-x: auto;
          scrollbar-width: none;
          margin-top: 8px;
          padding: 4px;
          border-radius: 999px;
          background: rgba(43, 29, 23, 0.06);
          border: 1px solid rgba(43, 29, 23, 0.09);
        }
        .rb-lux-rail::-webkit-scrollbar { display: none; }

        .rb-lux-tab {
          appearance: none;
          border: 1px solid transparent;
          background: transparent;
          color: var(--rb-muted);
          padding: 6px 13px;
          border-radius: 999px;
          font-size: 0.74rem;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition:
            background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1),
            color 0.25s ease,
            transform 0.18s ease,
            box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .rb-lux-tab:active { transform: scale(0.95); }
        .rb-lux-tab.is-active {
          background: var(--rb-brownstone);
          color: #F6F2EC;
          border-color: rgba(201, 150, 91, 0.45);
          box-shadow: 0 6px 16px rgba(23, 18, 15, 0.22);
        }
        .rb-lux-num {
          font-family: var(--font-mono, monospace);
          font-size: 0.63rem;
          color: var(--rb-terracotta);
          opacity: 0.85;
        }
        .rb-lux-tab.is-active .rb-lux-num { color: var(--rb-brass); opacity: 1; }

        .rb-room-stage { animation: rbSlideSettle 0.42s cubic-bezier(0.22, 1, 0.36, 1); }
        .rb-room-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          animation: rbPhotoZoom 0.52s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .rb-reel-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          animation: rbKenBurns 4.3s ease-out forwards;
        }
        @keyframes rbSlideSettle {
          from { opacity: 0.35; transform: translate3d(0, 6px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        @keyframes rbPhotoZoom {
          from { transform: scale(1.045); }
          to { transform: scale(1); }
        }
        @keyframes rbKenBurns {
          from { opacity: 0.55; transform: scale(1.06); }
          to { opacity: 1; transform: scale(1); }
        }
        .rb-quote-fade { animation: rbQuoteIn 0.38s ease; }
        @keyframes rbQuoteIn {
          from { opacity: 0.35; transform: translate3d(0, 4px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }

        .rb-pill-tab {
          appearance: none;
          border: 1px solid var(--rb-line);
          background: var(--rb-card);
          color: var(--rb-ink);
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .rb-pill-tab.is-active {
          background: var(--rb-brownstone);
          border-color: var(--rb-brownstone);
          color: #F6F2EC;
        }

        .rb-picker-wrap { position: relative; width: 100%; }
        .rb-picker-trigger {
          width: 100%;
          appearance: none;
          background: var(--rb-card);
          border: 1px solid rgba(43, 29, 23, 0.2);
          border-radius: 15px;
          padding: 8px 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          text-align: left;
          cursor: pointer;
          color: var(--rb-ink);
        }
        .rb-picker-menu {
          position: absolute;
          top: calc(100% + 5px);
          left: 0;
          right: 0;
          z-index: 70;
          background: #FFFFFF;
          border: 1px solid rgba(43, 29, 23, 0.16);
          border-radius: 16px;
          box-shadow: 0 18px 40px rgba(23, 18, 15, 0.22);
          padding: 5px;
        }
        .rb-picker-opt {
          width: 100%;
          appearance: none;
          border: none;
          background: transparent;
          padding: 6px 9px;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          text-align: left;
          cursor: pointer;
          color: var(--rb-ink);
        }
        .rb-picker-opt.is-picked { background: var(--rb-parlor); }

        .rb-split {
          display: grid;
          grid-template-columns: 0.96fr 1.04fr;
          gap: clamp(14px, 3vw, 36px);
          align-items: center;
        }
        .rb-exp-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        @media (max-width: 820px) {
          .rb-split {
            grid-template-columns: minmax(0, 1fr);
            align-items: start;
            gap: 10px;
          }
          .rb-exp-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 8px;
          }
        }
        @media (max-height: 730px) and (max-width: 820px) {
          .rb-page { padding: 50px 8px 8px; }
          .rb-sheet { padding: 12px 13px; border-radius: 20px; }
          .rb-page-h { font-size: clamp(1.5rem, 3.9vw, 2.4rem); }
        }
        @media (prefers-reduced-motion: reduce) {
          .rb-loader { display: none; }
          .rb-unfold-stage.is-folded { clip-path: none; transform: none; }
          .rb-room-stage, .rb-room-photo, .rb-reel-photo, .rb-quote-fade { animation: none; }
        }
      `}</style>

      {/* STAGE 1: 1899 Brooklyn Brownstone Cornice, Arched Windows & Stoop Preloader */}
      {stage !== "open" && (
        <div className={`rb-loader ${stage !== "loading" ? "is-done" : ""}`} aria-hidden="true">
          <div className="rb-loader-card">
            <svg width="96" height="78" viewBox="0 0 128 102" fill="none" style={{ margin: "0 auto" }}>
              {/* 1899 Brownstone Cornice & Facade */}
              <path d="M34 18H94M38 23H90" stroke="#C9965B" strokeWidth="2.2" strokeLinecap="round" />
              <rect x="38" y="23" width="52" height="56" stroke="#F6F2EC" strokeWidth="2" />
              {/* Arched Parlor Windows */}
              <rect className="rb-lamp-pulse" x="46" y="34" width="11" height="16" rx="5.5" fill="#C9965B" />
              <rect className="rb-lamp-pulse" x="71" y="34" width="11" height="16" rx="5.5" fill="#C9965B" />
              {/* Classic Brooklyn Front Stoop Steps */}
              <path d="M46 79H82M42 84H86M36 89H92" stroke="#C9965B" strokeWidth="2" strokeLinecap="round" />
            </svg>

            <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.46rem", marginTop: 8, letterSpacing: "-0.01em" }}>
              Rhonda&rsquo;s B&amp;B
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", letterSpacing: "0.16em", color: "#C9965B", marginTop: 4 }}>
              1899 BROWNSTONE · 26 VAN BUREN ST, BROOKLYN
            </div>
            <div className="rb-progress-track">
              <div className="rb-progress-bar" />
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: Short Jewel-Like Dynamic Island */}
      <div className="rb-island-shell">
        <div className={`rb-island ${islandOpen ? "is-expanded" : ""}`} ref={islandRef}>
          <div
            className="rb-island-bar"
            role="button"
            tabIndex={0}
            aria-expanded={islandOpen}
            onClick={() => setIslandOpen((o) => !o)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setIslandOpen((o) => !o);
              }
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <span className="rb-island-dot" />
              <span style={{ fontSize: "0.77rem", fontWeight: 600, letterSpacing: "0.01em", whiteSpace: "nowrap" }}>
                Rhonda&rsquo;s B&amp;B
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  jumpToPage(3);
                }}
                style={{
                  appearance: "none",
                  border: "none",
                  borderRadius: 999,
                  background: "#C9965B",
                  color: "#1A130F",
                  padding: "4px 10px",
                  fontSize: "0.69rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  whiteSpace: "nowrap"
                }}
              >
                Reserve
              </button>
              {islandOpen ? (
                <X size={13} style={{ opacity: 0.78, marginRight: 3 }} />
              ) : (
                <ChevronDown size={13} style={{ opacity: 0.78, marginRight: 3 }} />
              )}
            </div>
          </div>

          {islandOpen && (
            <div className="rb-island-drawer">
              <div className="rb-island-grid">
                {CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.num}
                    type="button"
                    className={`rb-island-jump ${activePage === idx ? "is-current" : ""}`}
                    onClick={() => jumpToPage(idx)}
                  >
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.63rem", color: "#C9965B" }}>
                      {ch.num}
                    </span>
                    <span>{ch.title}</span>
                  </button>
                ))}
              </div>

              <div style={{ display: "flex", gap: 6, paddingTop: 2 }}>
                <a
                  href="tel:+13474092450"
                  style={{
                    flex: 1,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                    minHeight: 36,
                    borderRadius: 999,
                    background: "#C9965B",
                    color: "#1A130F",
                    fontSize: "0.73rem",
                    fontWeight: 700,
                    textDecoration: "none"
                  }}
                >
                  <Phone size={13} />
                  <span>347-409-2450</span>
                </a>
                <a
                  href={WIX_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    flex: 1,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 5,
                    minHeight: 36,
                    borderRadius: 999,
                    border: "1px solid rgba(246,242,236,0.22)",
                    color: "#F6F2EC",
                    fontSize: "0.72rem",
                    fontWeight: 500,
                    textDecoration: "none"
                  }}
                >
                  <span>Book Online</span>
                  <ArrowUpRight size={12} />
                </a>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.64rem", opacity: 0.7, padding: "2px 4px 0" }}>
                <Link href="/preview/rhondas-bnb/privacy" style={{ color: "#F6F2EC" }}>
                  House Policy
                </Link>
                <a href={studioEmailHref} style={{ color: "#C9965B", textDecoration: "none" }}>
                  by VISION Studios ↗
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* STAGE 3: 6-Page 1899 Brooklyn Brownstone Folio */}
      <div
        className={`rb-unfold-stage ${
          stage === "loading"
            ? "is-folded"
            : stage === "unfolding"
            ? "is-unfolding"
            : "is-open"
        }`}
      >
        <div className="rb-deck">
          {/* ================= PAGE 01 / 06: FULL-BLEED 1899 BROWNSTONE ARRIVAL ================= */}
          <section
            className="rb-page rb-page-bleed"
            data-idx={0}
            ref={(el) => {
              pageRefs.current[0] = el;
            }}
          >
            <div className="rb-hero-bleed">
              <img
                src="/images/rhondas-bnb/brownstone-facade-hero.webp"
                alt="Rhonda's Bed and Breakfast — Historic 1899 Brownstone at 26 Van Buren St, Brooklyn"
                fetchPriority="high"
                className="rb-hero-bg"
              />
              <div className="rb-hero-vignette" />

              <div style={{ position: "relative", zIndex: 2, maxWidth: 780 }}>
                <div className="rb-folio-kicker">
                  <span style={{ fontSize: "0.6rem", color: "rgba(246,242,236,0.75)" }}>01 / 06</span>
                  <span style={{ fontSize: "0.65rem", color: "#C9965B", fontWeight: 700 }}>
                    1899 BROWNSTONE · 26 VAN BUREN ST, BROOKLYN
                  </span>
                </div>
                <h1
                  style={{
                    fontFamily: "var(--font-serif, 'Instrument Serif', Georgia, serif)",
                    fontWeight: 400,
                    fontSize: "clamp(2.2rem, 5.6vw, 4.3rem)",
                    lineHeight: 0.99,
                    letterSpacing: "-0.02em",
                    margin: "8px 0 0",
                    color: "#F6F2EC"
                  }}
                >
                  Feel at home in <em style={{ fontStyle: "italic", color: "#E2B57B" }}>historic Brooklyn.</em>
                </h1>
              </div>

              <div style={{ position: "relative", zIndex: 2, maxWidth: 680, width: "100%", display: "grid", gap: 12 }}>
                <button
                  type="button"
                  onClick={() => jumpToPage(2)}
                  style={{
                    width: "100%",
                    appearance: "none",
                    border: "1px solid rgba(201,150,91,0.38)",
                    borderRadius: 18,
                    background: "rgba(23, 18, 15, 0.8)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    padding: "11px 15px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 10,
                    textAlign: "left",
                    color: "#F6F2EC",
                    cursor: "pointer"
                  }}
                >
                  <div key={REVIEWS[reviewIdx].by} className="rb-quote-fade" style={{ minWidth: 0 }}>
                    <div style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.08em", color: "#C9965B" }}>
                      4.9★ GOOGLE (100 REVIEWS) · 9.9/10 GUEST SCORE · {REVIEWS[reviewIdx].by.toUpperCase()}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "0.96rem",
                        lineHeight: 1.24,
                        color: "#F6F2EC",
                        marginTop: 3
                      }}
                    >
                      &ldquo;{REVIEWS[reviewIdx].short}&rdquo;
                    </div>
                  </div>
                  <ChevronRight size={15} style={{ flexShrink: 0, color: "#C9965B" }} />
                </button>

                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" className="rb-btn-brass" onClick={() => jumpToPage(1)}>
                      <span>Explore Suites</span>
                      <ArrowDown size={15} />
                    </button>
                    <a
                      href="tel:+13474092450"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        minHeight: 41,
                        padding: "0 17px",
                        borderRadius: 999,
                        border: "1px solid rgba(246,242,236,0.34)",
                        background: "rgba(23,18,15,0.52)",
                        color: "#F6F2EC",
                        fontSize: "0.82rem",
                        fontWeight: 600,
                        textDecoration: "none",
                        whiteSpace: "nowrap"
                      }}
                    >
                      <span>Call Rhonda</span>
                    </a>
                  </div>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.63rem", letterSpacing: "0.08em", color: "rgba(246,242,236,0.82)" }}>
                    25 MINS BY SUBWAY TO MANHATTAN
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* ================= PAGE 02 / 06: BROWNSTONE SUITES ================= */}
          <section
            className="rb-page"
            data-idx={1}
            ref={(el) => {
              pageRefs.current[1] = el;
            }}
          >
            <div className="rb-sheet">
              <div>
                <div className="rb-folio-kicker">
                  <span className="rb-kicker-num">02 / 06</span>
                  <span className="rb-kicker-label">BROWNSTONE ACCOMMODATIONS</span>
                </div>
                <h2 className="rb-page-h">
                  Sunlit brownstone suites &amp; <em>damask parlors.</em>
                </h2>

                <div className="rb-lux-rail" ref={railRef} role="tablist" aria-label="Select suite">
                  {SUITES.map((s, i) => (
                    <button
                      key={s.id}
                      ref={(el) => {
                        tabBtnRefs.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={suiteIdx === i}
                      className={`rb-lux-tab ${suiteIdx === i ? "is-active" : ""}`}
                      onClick={() => selectSuite(i, false)}
                    >
                      <span className="rb-lux-num">{s.num}</span>
                      <span>{s.shortTab}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div
                key={activeSuite.id}
                className="rb-split rb-room-stage"
                style={{
                  background: "var(--rb-card)",
                  border: "1px solid var(--rb-line)",
                  borderRadius: 20,
                  padding: "clamp(12px, 2vw, 22px)"
                }}
              >
                <div style={{ position: "relative", borderRadius: 14, overflow: "hidden", height: "clamp(145px, 23svh, 280px)" }}>
                  <img
                    src={activeSuite.image}
                    alt={activeSuite.name}
                    loading="lazy"
                    decoding="async"
                    className="rb-room-photo"
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      background: "rgba(23,18,15,0.86)",
                      color: "#F6F2EC",
                      border: "1px solid rgba(201,150,91,0.36)",
                      fontSize: "0.64rem",
                      letterSpacing: "0.04em",
                      padding: "4px 10px",
                      borderRadius: 999
                    }}
                  >
                    {activeSuite.tag}
                  </span>
                </div>

                <div style={{ display: "grid", gap: 10 }}>
                  <div>
                    <div style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.4rem, 2.5vw, 1.95rem)", lineHeight: 1.08 }}>
                      {activeSuite.name}
                    </div>
                    <div style={{ fontSize: "0.77rem", color: "var(--rb-muted)", marginTop: 4 }}>
                      {activeSuite.spec}
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                    <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.92rem", lineHeight: 1.04, color: "var(--rb-brownstone)" }}>
                      ${activeSuite.weekdayUsd}
                    </span>
                    <span style={{ fontSize: "0.74rem", color: "var(--rb-muted)" }}>
                      / night weekday (${activeSuite.weekendUsd} weekend)
                    </span>
                  </div>

                  <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" className="rb-btn-primary" style={{ flex: 1 }} onClick={() => jumpToPage(3)}>
                      <span>Reserve Suite</span>
                    </button>
                    <button
                      type="button"
                      className="rb-btn-ghost"
                      style={{ width: 41, padding: 0 }}
                      onClick={() => selectSuite((suiteIdx - 1 + SUITES.length) % SUITES.length)}
                      aria-label="Previous suite"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="rb-btn-ghost"
                      style={{ width: 41, padding: 0 }}
                      onClick={() => selectSuite((suiteIdx + 1) % SUITES.length)}
                      aria-label="Next suite"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 03 / 06: 4.9★ GUEST VOICES & GARDEN REEL ================= */}
          <section
            className="rb-page"
            data-idx={2}
            ref={(el) => {
              pageRefs.current[2] = el;
            }}
          >
            <div className="rb-sheet rb-sheet-alt">
              <div>
                <div className="rb-folio-kicker">
                  <span className="rb-kicker-num">03 / 06</span>
                  <span className="rb-kicker-label">4.9★ GOOGLE (100) · 9.9/10 (197 REVIEWS)</span>
                </div>
                <h2 className="rb-page-h">
                  A gift for <em>gracious NYC hosting.</em>
                </h2>
              </div>

              <div className="rb-split">
                <div
                  style={{
                    background: "var(--rb-card)",
                    border: "1px solid var(--rb-line)",
                    borderRadius: 20,
                    padding: "clamp(14px, 2.5vw, 26px)",
                    display: "grid",
                    gap: 10
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ color: "#8D4B32", fontSize: "0.78rem", letterSpacing: "0.05em", fontWeight: 700 }}>
                      95% FIVE-STAR GOOGLE REVIEWS
                    </span>
                  </div>

                  <p
                    key={REVIEWS[reviewIdx].by}
                    className="rb-quote-fade"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(1.14rem, 2.05vw, 1.5rem)",
                      lineHeight: 1.28,
                      margin: 0,
                      color: "var(--rb-ink)"
                    }}
                  >
                    &ldquo;{REVIEWS[reviewIdx].text}&rdquo;
                  </p>

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 2 }}>
                    <div style={{ fontSize: "0.74rem", fontWeight: 600, color: "var(--rb-brownstone)" }}>
                      {REVIEWS[reviewIdx].by}{" "}
                      <span style={{ fontWeight: 400, color: "var(--rb-muted)" }}>
                        · {REVIEWS[reviewIdx].role}
                      </span>
                    </div>

                    <div style={{ display: "flex", gap: 6 }}>
                      {REVIEWS.map((r, idx) => (
                        <button
                          key={r.by}
                          type="button"
                          onClick={() => setReviewIdx(idx)}
                          aria-label={`Read review by ${r.by}`}
                          style={{
                            width: idx === reviewIdx ? 22 : 8,
                            height: 8,
                            borderRadius: 999,
                            border: "none",
                            background: idx === reviewIdx ? "var(--rb-brownstone)" : "rgba(43,29,23,0.18)",
                            cursor: "pointer",
                            padding: 0,
                            transition: "width 0.25s ease, background-color 0.25s ease"
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    position: "relative",
                    borderRadius: 20,
                    overflow: "hidden",
                    height: "clamp(160px, 24svh, 290px)",
                    background: "#17120F"
                  }}
                >
                  <img
                    key={activeReel.img}
                    src={activeReel.img}
                    alt={activeReel.caption}
                    loading="lazy"
                    decoding="async"
                    className="rb-reel-photo"
                  />
                  <button
                    type="button"
                    onClick={() => setReelIdx((i) => (i + 1) % REEL_FRAMES.length)}
                    style={{
                      position: "absolute",
                      bottom: 10,
                      left: 10,
                      right: 10,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 8,
                      minHeight: 34,
                      padding: "0 13px",
                      borderRadius: 999,
                      border: "1px solid rgba(201,150,91,0.36)",
                      background: "rgba(23,18,15,0.84)",
                      color: "#F6F2EC",
                      fontSize: "0.71rem",
                      fontWeight: 500,
                      cursor: "pointer"
                    }}
                  >
                    <span>{activeReel.caption}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.63rem", color: "#C9965B" }}>
                      0{reelIdx + 1} / 0{REEL_FRAMES.length}
                    </span>
                  </button>
                </div>
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 04 / 06: DIRECT BROWNSTONE RESERVATION ================= */}
          <section
            className="rb-page"
            data-idx={3}
            ref={(el) => {
              pageRefs.current[3] = el;
            }}
          >
            <div className="rb-sheet">
              <div>
                <div className="rb-folio-kicker">
                  <span className="rb-kicker-num">04 / 06</span>
                  <span className="rb-kicker-label">DIRECT RESERVATION · ZERO OTA FEES</span>
                </div>
                <h2 className="rb-page-h">
                  Book directly <em>with Innkeeper Rhonda.</em>
                </h2>
              </div>

              <div className="rb-split">
                <div style={{ display: "grid", gap: 9 }}>
                  <div className="rb-picker-wrap" ref={pickerRef}>
                    <span style={{ display: "block", fontSize: "0.67rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--rb-muted)", marginBottom: 4 }}>
                      Suite Selection
                    </span>
                    <button
                      type="button"
                      className="rb-picker-trigger"
                      onClick={() => setPickerOpen((o) => !o)}
                      aria-expanded={pickerOpen}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: "0.87rem", fontWeight: 600, color: "var(--rb-ink)" }}>
                          {activeSuite.name}
                        </div>
                        <div style={{ fontSize: "0.71rem", color: "var(--rb-muted)", marginTop: 2 }}>
                          ${nightlyUsd}/night · Up to {activeSuite.maxAdults} adults (+$100 cleaning)
                        </div>
                      </div>
                      <ChevronDown
                        size={17}
                        style={{
                          flexShrink: 0,
                          color: "var(--rb-brownstone)",
                          transform: pickerOpen ? "rotate(180deg)" : "none",
                          transition: "transform 0.2s ease"
                        }}
                      />
                    </button>

                    {pickerOpen && (
                      <div className="rb-picker-menu" role="listbox">
                        {SUITES.map((s, i) => (
                          <button
                            key={s.id}
                            type="button"
                            className={`rb-picker-opt ${i === suiteIdx ? "is-picked" : ""}`}
                            onClick={() => selectSuite(i, false)}
                          >
                            <div>
                              <div style={{ fontSize: "0.81rem", fontWeight: 600, color: "var(--rb-ink)" }}>
                                {s.name}
                              </div>
                              <div style={{ fontSize: "0.68rem", color: "var(--rb-muted)" }}>
                                Up to {s.maxAdults} adults · ${s.weekendUsd} weekend
                              </div>
                            </div>
                            <strong style={{ fontSize: "0.81rem", color: "var(--rb-brownstone)", whiteSpace: "nowrap" }}>
                              ${s.weekdayUsd}
                            </strong>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div style={{ display: "flex", gap: 6 }}>
                    <button
                      type="button"
                      className={`rb-pill-tab ${!isWeekend ? "is-active" : ""}`}
                      style={{ flex: 1 }}
                      onClick={() => setIsWeekend(false)}
                    >
                      Weekday Nights
                    </button>
                    <button
                      type="button"
                      className={`rb-pill-tab ${isWeekend ? "is-active" : ""}`}
                      style={{ flex: 1 }}
                      onClick={() => setIsWeekend(true)}
                    >
                      Weekend (Fri–Sat)
                    </button>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 10 }}>
                    <div>
                      <span style={{ display: "block", fontSize: "0.67rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--rb-muted)", marginBottom: 4 }}>
                        Nights
                      </span>
                      <div style={{ display: "flex", gap: 6 }}>
                        {[2, 3, 5, 7].map((n) => (
                          <button
                            key={n}
                            type="button"
                            className={`rb-pill-tab ${nights === n ? "is-active" : ""}`}
                            style={{ flex: 1, padding: "7px 0" }}
                            onClick={() => setNights(n)}
                          >
                            {n}N
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span style={{ display: "block", fontSize: "0.67rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--rb-muted)", marginBottom: 4 }}>
                        Adults
                      </span>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          background: "var(--rb-card)",
                          border: "1px solid var(--rb-line)",
                          borderRadius: 999,
                          padding: "3px 5px"
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => setAdults((a) => Math.max(1, a - 1))}
                          aria-label="Decrease adults"
                          style={{ width: 27, height: 27, borderRadius: 999, border: "none", background: "var(--rb-parlor)", color: "var(--rb-ink)", cursor: "pointer", display: "grid", placeItems: "center" }}
                        >
                          <Minus size={13} />
                        </button>
                        <strong style={{ fontSize: "0.86rem", color: "var(--rb-ink)" }}>{adults}</strong>
                        <button
                          type="button"
                          onClick={() => setAdults((a) => Math.min(activeSuite.maxAdults, a + 1))}
                          aria-label="Increase adults"
                          style={{ width: 27, height: 27, borderRadius: 999, border: "none", background: "var(--rb-parlor)", color: "var(--rb-ink)", cursor: "pointer", display: "grid", placeItems: "center" }}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    background: "var(--rb-brownstone)",
                    color: "#F6F2EC",
                    borderRadius: 20,
                    padding: "clamp(13px, 2.4vw, 24px)",
                    display: "grid",
                    gap: 9,
                    border: "1px solid rgba(201,150,91,0.34)"
                  }}
                >
                  <div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.11em", color: "#C9965B" }}>
                      PUBLISHED DIRECT RATE · 0% AIRBNB FEE
                    </div>
                    <div style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.92rem, 3.8vw, 2.7rem)", lineHeight: 1.04, marginTop: 3 }}>
                      ${totalUsd.toLocaleString("en-US")}
                    </div>
                    <div style={{ fontSize: "0.72rem", opacity: 0.86, marginTop: 3 }}>
                      {nights}N × ${nightlyUsd} + ${activeSuite.cleaningUsd} cleaning · {adults} {adultWord} · {activeSuite.inclusion}
                    </div>
                    <div style={{ fontSize: "0.67rem", opacity: 0.74, marginTop: 3 }}>
                      4:00 PM Check-in · Adults-Only Sanctuary ·{" "}
                      <Link href="/preview/rhondas-bnb/privacy" style={{ color: "#C9965B", textDecoration: "underline", whiteSpace: "nowrap" }}>
                        House Policy
                      </Link>
                    </div>
                  </div>

                  <div style={{ display: "grid", gap: 6 }}>
                    <a
                      href={WIX_BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rb-btn-brass"
                      style={{ width: "100%", minHeight: 39 }}
                    >
                      <Calendar size={14} />
                      <span>Instant Live Availability</span>
                      <ArrowUpRight size={13} />
                    </a>
                    <a
                      href={directEmailHref}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 7,
                        minHeight: 37,
                        borderRadius: 999,
                        border: "1px solid rgba(246,242,236,0.24)",
                        color: "#F6F2EC",
                        textDecoration: "none",
                        fontSize: "0.76rem",
                        fontWeight: 500
                      }}
                    >
                      <Mail size={13} />
                      <span>Email Rhonda (Nightly or Extended)</span>
                    </a>
                  </div>
                </div>
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 05 / 06: BROWNSTONE COMFORTS & BROOKLYN ================= */}
          <section
            className="rb-page"
            data-idx={4}
            ref={(el) => {
              pageRefs.current[4] = el;
            }}
          >
            <div className="rb-sheet rb-sheet-alt">
              <div>
                <div className="rb-folio-kicker">
                  <span className="rb-kicker-num">05 / 06</span>
                  <span className="rb-kicker-label">BEDFORD-STUYVESANT &amp; NYC</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8, marginTop: 4 }}>
                  <h2 className="rb-page-h">
                    Tree-lined calm, <em>minutes to Manhattan.</em>
                  </h2>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button
                      type="button"
                      className={`rb-pill-tab ${exploreTab === "brownstone" ? "is-active" : ""}`}
                      onClick={() => setExploreTab("brownstone")}
                    >
                      At 26 Van Buren
                    </button>
                    <button
                      type="button"
                      className={`rb-pill-tab ${exploreTab === "brooklyn" ? "is-active" : ""}`}
                      onClick={() => setExploreTab("brooklyn")}
                    >
                      Subway &amp; Local Gems
                    </button>
                  </div>
                </div>
              </div>

              <div className="rb-exp-grid">
                {(exploreTab === "brownstone" ? BROWNSTONE_DETAILS : BROOKLYN_GUIDE).map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      style={{
                        background: "var(--rb-card)",
                        border: "1px solid var(--rb-line)",
                        borderRadius: 16,
                        padding: "10px 12px",
                        display: "flex",
                        alignItems: "center",
                        gap: 11
                      }}
                    >
                      {item.img ? (
                        <img
                          src={item.img}
                          alt={item.title}
                          width={50}
                          height={50}
                          loading="lazy"
                          decoding="async"
                          style={{ width: 50, height: 50, borderRadius: 11, objectFit: "cover", flexShrink: 0 }}
                        />
                      ) : (
                        <div
                          style={{
                            width: 44,
                            height: 44,
                            borderRadius: 11,
                            background: "rgba(141, 75, 50, 0.1)",
                            display: "grid",
                            placeItems: "center",
                            flexShrink: 0
                          }}
                        >
                          <Icon size={18} color="#8D4B32" />
                        </div>
                      )}
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.84rem", fontWeight: 600 }}>
                          <Icon size={13} color="#8D4B32" style={{ flexShrink: 0 }} />
                          <span>{item.title}</span>
                        </div>
                        <div style={{ fontSize: "0.73rem", color: "var(--rb-muted)", marginTop: 2 }}>
                          {item.sub}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 06 / 06: INNKEEPER CONCIERGE ================= */}
          <section
            className="rb-page"
            data-idx={5}
            ref={(el) => {
              pageRefs.current[5] = el;
            }}
          >
            <div className="rb-sheet">
              <div>
                <div className="rb-folio-kicker">
                  <span className="rb-kicker-num">06 / 06</span>
                  <span className="rb-kicker-label">INNKEEPER CONCIERGE</span>
                </div>
                <h2 className="rb-page-h">
                  26 Van Buren Street, <em>Brooklyn.</em>
                </h2>
              </div>

              <div className="rb-split">
                <div style={{ display: "grid", gap: 6 }}>
                  {FAQS.map((f, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={f.q}
                        style={{
                          background: "var(--rb-card)",
                          border: "1px solid var(--rb-line)",
                          borderRadius: 14,
                          padding: "8px 12px"
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          style={{
                            width: "100%",
                            appearance: "none",
                            border: "none",
                            background: "none",
                            padding: 0,
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: 8,
                            textAlign: "left",
                            fontSize: "0.8rem",
                            fontWeight: 600,
                            color: "var(--rb-ink)",
                            cursor: "pointer"
                          }}
                        >
                          <span>{f.q}</span>
                          <ChevronDown
                            size={14}
                            style={{
                              flexShrink: 0,
                              transform: isOpen ? "rotate(180deg)" : "none",
                              transition: "transform 0.2s ease"
                            }}
                          />
                        </button>
                        {isOpen && (
                          <p style={{ margin: "4px 0 0", fontSize: "0.73rem", color: "var(--rb-muted)", lineHeight: 1.36 }}>
                            {f.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div
                  style={{
                    background: "var(--rb-brownstone)",
                    color: "#F6F2EC",
                    borderRadius: 20,
                    padding: "clamp(13px, 2.4vw, 24px)",
                    display: "grid",
                    gap: 9,
                    border: "1px solid rgba(201,150,91,0.34)"
                  }}
                >
                  <div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.11em", color: "#C9965B" }}>
                      INNKEEPER RHONDA HALLS · EST. 2015
                    </div>
                    <p style={{ margin: "4px 0 0", fontSize: "0.75rem", opacity: 0.9, lineHeight: 1.38 }}>
                      26 Van Buren Street, Unit 1, Bedford-Stuyvesant, Brooklyn, NY 11221
                    </p>
                  </div>

                  <div style={{ display: "grid", gap: 6 }}>
                    <a
                      href="tel:+13474092450"
                      className="rb-btn-brass"
                      style={{ width: "100%", minHeight: 38 }}
                    >
                      <Phone size={14} />
                      <span>Call · (347) 409-2450</span>
                    </a>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }}>
                      <a
                        href={WIX_BOOKING_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 5,
                          minHeight: 35,
                          borderRadius: 999,
                          border: "1px solid rgba(246,242,236,0.22)",
                          color: "#F6F2EC",
                          textDecoration: "none",
                          fontSize: "0.74rem",
                          fontWeight: 500
                        }}
                      >
                        <Calendar size={12} />
                        <span>Live Rates</span>
                      </a>
                      <a
                        href="https://maps.google.com/?cid=5788578116832447405"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 5,
                          minHeight: 35,
                          borderRadius: 999,
                          border: "1px solid rgba(246,242,236,0.22)",
                          color: "#F6F2EC",
                          textDecoration: "none",
                          fontSize: "0.74rem",
                          fontWeight: 500
                        }}
                      >
                        <MapPin size={12} />
                        <span>Google Maps</span>
                      </a>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 8,
                        fontSize: "0.68rem",
                        opacity: 0.78,
                        paddingTop: 1
                      }}
                    >
                      <a
                        href="mailto:rhondasbnb@gmail.com"
                        style={{
                          color: "#F6F2EC",
                          textDecoration: "none",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 5,
                          whiteSpace: "nowrap"
                        }}
                      >
                        <Mail size={11} />
                        <span>rhondasbnb@gmail.com</span>
                      </a>
                      <Link
                        href="/preview/rhondas-bnb/privacy"
                        style={{ color: "#C9965B", whiteSpace: "nowrap" }}
                      >
                        House Policy
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
