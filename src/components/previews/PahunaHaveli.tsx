"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Compass,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Sparkles,
  Sun,
  Utensils,
  X
} from "lucide-react";

interface HaveliSuite {
  id: string;
  num: string;
  shortTab: string;
  tag: string;
  name: string;
  spec: string;
  maxGuests: number;
  defaultGuests: number;
  cpInr: number;
  mapInr: number;
  image: string;
}

const SUITES: HaveliSuite[] = [
  {
    id: "dharti-kaksh",
    num: "01",
    shortTab: "Dharti Kaksh",
    tag: "Flagship Super Suite · First Floor",
    name: "Super Suite — Dharti Kaksh",
    spec: "White Marble Lounge · King Bed & Persian Rugs · 2–3 Guests",
    maxGuests: 3,
    defaultGuests: 2,
    cpInr: 3600,
    mapInr: 4200,
    image: "/images/pahuna-haveli/super-suite-dharti-kaksh.webp"
  },
  {
    id: "canopy-suite",
    num: "02",
    shortTab: "Canopy Suite",
    tag: "Antique Carved Four-Poster",
    name: "Four-Poster Heritage Suite",
    spec: "Carved Canopy Bed · Crimson Diwan & Sitting Parlor · 2–3 Guests",
    maxGuests: 3,
    defaultGuests: 2,
    cpInr: 3400,
    mapInr: 4000,
    image: "/images/pahuna-haveli/suite-four-poster-canopy.webp"
  },
  {
    id: "indradhanush",
    num: "03",
    shortTab: "Indradhanush",
    tag: "Vastu Suite · Jharokha Alcove",
    name: "Indradhanush Heritage Suite",
    spec: "Checkerboard Marble · Sunlit Jharokha Window Seat · 2–3 Guests",
    maxGuests: 3,
    defaultGuests: 2,
    cpInr: 3300,
    mapInr: 3900,
    image: "/images/pahuna-haveli/suite-indradhanush-checkerboard.webp"
  },
  {
    id: "indigo-jharokha",
    num: "04",
    shortTab: "Royal Indigo",
    tag: "Arched Casements & Diwan",
    name: "Royal Indigo Jharokha Suite",
    spec: "Recessed Jharokha Nook · Mewar Textiles · 2–3 Guests",
    maxGuests: 3,
    defaultGuests: 2,
    cpInr: 3200,
    mapInr: 3800,
    image: "/images/pahuna-haveli/suite-royal-indigo-jharokha.webp"
  },
  {
    id: "deluxe-jharokha",
    num: "05",
    shortTab: "Double Deluxe",
    tag: "Intimate First-Floor Chamber",
    name: "Double Deluxe Heritage Room",
    spec: "Cushioned Jharokha Window Seat · AC & Enclosed Bath · 2 Guests",
    maxGuests: 2,
    defaultGuests: 2,
    cpInr: 3000,
    mapInr: 3600,
    image: "/images/pahuna-haveli/deluxe-room-jharokha-nook.webp"
  }
];

const REEL_FRAMES = [
  {
    img: "/images/pahuna-haveli/mewar-surya-jharokha.webp",
    caption: "Suryavanshi Mewar Sun Crest & Stone Jaali"
  },
  {
    img: "/images/pahuna-haveli/courtyard-terrace-seating.webp",
    caption: "Checkerboard Marble Courtyard Terrace"
  },
  {
    img: "/images/pahuna-haveli/garden-twilight-jhoola.webp",
    caption: "Twilight Haveli Lawn & Frangipani Jhoola"
  },
  {
    img: "/images/pahuna-haveli/royal-diwan-lounge.webp",
    caption: "Mewar Family Diwan-Khana Drawing Hall"
  }
];

const HAVELI_LIFE = [
  {
    title: "1559 Mewar Lineage",
    sub: "Hosted by Kunwar Prithviraj & Kuvrani Sangeeta Singh",
    img: "/images/pahuna-haveli/royal-diwan-lounge.webp",
    icon: Sun
  },
  {
    title: "Home-Cooked Mewari Table",
    sub: "Fresh parathas, poha & made-to-order Rajasthani fare",
    img: "/images/pahuna-haveli/home-dining-hall.webp",
    icon: Utensils
  },
  {
    title: "Jharokha Reading Nooks",
    sub: "Sunlit carved stone alcoves & Vastu chambers",
    img: "/images/pahuna-haveli/mewar-surya-jharokha.webp",
    icon: Sparkles
  },
  {
    title: "Courtyard & Garden Jhoola",
    sub: "Peaceful Sardarpura lawn with gated parking",
    img: "/images/pahuna-haveli/garden-twilight-jhoola.webp",
    icon: Coffee
  }
];

const UDAIPUR_PLACES = [
  {
    title: "Saheliyon ki Bari & Hathipole",
    sub: "2.0 km · 6-min drive to royal gardens & crafts",
    img: "",
    icon: Sparkles
  },
  {
    title: "Fateh Sagar Lake",
    sub: "2.3 km · 7-min drive to sunset promenade",
    img: "",
    icon: Compass
  },
  {
    title: "Lake Pichola & Jagdish Temple",
    sub: "3.2 km · 10-min drive to Old City ghats",
    img: "",
    icon: Landmark
  },
  {
    title: "City Palace, Udaipur",
    sub: "3.8 km · 12-min drive to royal palace complex",
    img: "",
    icon: Sun
  }
];

const FAQS = [
  {
    q: "Home-cooked breakfast & Mewari dining",
    a: "Complimentary homemade breakfast (aloo paratha, poha, eggs to order, fruit & chai). Fresh vegetarian & Mewari dinners cooked on advance request."
  },
  {
    q: "Check-in 12:00 PM & quiet Sardarpura lane",
    a: "Check-in 12:00 PM · Check-out 12:00 PM. Tucked 1 lane inside central Sardarpura — peaceful & horn-free yet 6–12 mins from City Palace & lakes."
  },
  {
    q: "Gated car parking, AC & sightseeing help",
    a: "Free private gated car parking inside the haveli compound, AC rooms with enclosed hot-water showers, WiFi, and trusted airport/city cab arrangement."
  }
];

const REVIEWS = [
  {
    by: "Priyanka Tomar",
    role: "Google Review · 5★",
    short: "Spotless, beautiful haveli & amazing food — Sangeeta Ji handles everything with grace.",
    text: "One of the best places I've visited with my family. Beautiful, spotless haveli and amazing food — Sangeeta Ji's warmth makes the stay unforgettable."
  },
  {
    by: "Arif Vora",
    role: "Verified Guest · 5★",
    short: "Scouted 5 homestays & picked Pahuna — peaceful central lane & delicious breakfast.",
    text: "Scouted five Udaipur homestays and chose Pahuna Haveli. Peaceful Sardarpura lane right in the center, wonderful hospitality from Mrs. Sangeeta Ma'am, and delicious breakfast."
  },
  {
    by: "Sharayu Waghapure",
    role: "Google Review · 5★",
    short: "Feels like staying in a dreamy Rajasthani home — spotless & full of Mewar charm.",
    text: "Spotlessly clean, spacious rooms with authentic Rajasthani charm — warm, welcoming hosts who make you feel at home from the moment you arrive."
  },
  {
    by: "Abhishek Shukla",
    role: "Google Review · 5★",
    short: "Posh, peaceful Udaipur location & genuinely humble royal hospitality.",
    text: "Very clean, well-maintained haveli in a posh, easy-to-reach neighborhood. The humble, welcoming hosting puts Pahuna Haveli permanently on my Udaipur list."
  }
];

const CHAPTERS = [
  { num: "01", title: "Haveli" },
  { num: "02", title: "Chambers" },
  { num: "03", title: "Guest Voices" },
  { num: "04", title: "Reserve" },
  { num: "05", title: "Mewar Life" },
  { num: "06", title: "Concierge" }
];

export function PahunaHaveli() {
  const [stage, setStage] = useState<"loading" | "unfolding" | "open">("loading");
  const [activePage, setActivePage] = useState<number>(0);
  const [islandOpen, setIslandOpen] = useState<boolean>(false);

  const [suiteIdx, setSuiteIdx] = useState<number>(0);
  const [pickerOpen, setPickerOpen] = useState<boolean>(false);
  const [withDinner, setWithDinner] = useState<boolean>(false);
  const [nights, setNights] = useState<number>(2);
  const [guests, setGuests] = useState<number>(2);

  const [exploreTab, setExploreTab] = useState<"haveli" | "udaipur">("haveli");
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
    setGuests((g) => Math.min(s.maxGuests, Math.max(1, g)));
    setPickerOpen(false);
    const rail = railRef.current;
    const btn = tabBtnRefs.current[idx];
    if (rail && btn) {
      const targetLeft = btn.offsetLeft - rail.clientWidth / 2 + btn.offsetWidth / 2;
      rail.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
    if (goToReserve) jumpToPage(3);
  };

  const nightlyInr = withDinner ? activeSuite.mapInr : activeSuite.cpInr;
  const totalInr = nightlyInr * nights;
  const guestWord = guests === 1 ? "guest" : "guests";

  const generalWaHref =
    "https://wa.me/918003383887?text=" +
    encodeURIComponent(
      "Namaste Sangeeta Ji & Prithviraj Ji, inquiring about room availability at Pahuna Haveli, Udaipur."
    );

  const calcWaMessage = [
    `Namaste Sangeeta Ji & Prithviraj Ji,`,
    `Requesting a direct reservation at Pahuna Haveli (Sardarpura, Udaipur):`,
    `• Chamber: ${activeSuite.name}`,
    `• Plan: ${withDinner ? "Breakfast + Home-Cooked Dinner" : "Stay + Homemade Breakfast"}`,
    `• Stay: ${nights} ${nights === 1 ? "Night" : "Nights"} · ${guests} ${guests === 1 ? "Guest" : "Guests"}`,
    `• Published Tariff: ₹${totalInr.toLocaleString("en-IN")}`
  ].join("\n");

  const calcWaHref = `https://wa.me/918003383887?text=${encodeURIComponent(calcWaMessage)}`;

  const yashveerWaHref =
    "https://wa.me/917398201362?text=" +
    encodeURIComponent(
      "Hi Yashveer, loved the Pahuna Haveli Udaipur preview — let's connect!"
    );

  return (
    <div className="ph-shell">
      <style>{`
        html:has(.ph-shell) {
          scroll-snap-type: y mandatory;
          scrollbar-width: none;
          background: #1A1110;
        }
        html:has(.ph-shell)::-webkit-scrollbar {
          display: none;
        }
        .ph-shell {
          --ph-maroon: #4A181B;
          --ph-obsidian: #1A1110;
          --ph-crimson: #7B262B;
          --ph-surya: #D4A253;
          --ph-chuna: #FAF7F1;
          --ph-sand: #F1EAE0;
          --ph-card: #FFFFFF;
          --ph-ink: #1E1413;
          --ph-muted: #6C5D58;
          --ph-line: rgba(74, 24, 27, 0.12);
          position: relative;
          width: 100%;
          min-height: 100svh;
          background: var(--ph-obsidian);
          color: var(--ph-ink);
          line-height: 1.38;
          font-family: var(--font-sans, 'Plus Jakarta Sans', system-ui, sans-serif);
        }

        /* 1. Suryavanshi Mewar Sun & Cusped Jharokha Preloader */
        .ph-loader {
          position: fixed;
          inset: 0;
          z-index: 200;
          background: #1A1110;
          color: #FAF7F1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 24px;
          transition: opacity 0.36s ease;
        }
        .ph-loader.is-done {
          opacity: 0;
          pointer-events: none;
        }
        .ph-loader-card {
          width: min(296px, 84vw);
          padding: 28px 22px 24px;
          border-radius: 22px;
          background: #261615;
          border: 1px solid rgba(212, 162, 83, 0.34);
          text-align: center;
        }
        .ph-surya-pulse {
          animation: phSunGlow 1.15s ease-in-out infinite alternate;
          transform-origin: 64px 48px;
        }
        @keyframes phSunGlow {
          from { opacity: 0.55; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1.04); }
        }
        .ph-progress-track {
          width: 100%;
          height: 2px;
          border-radius: 999px;
          background: rgba(250, 247, 241, 0.12);
          overflow: hidden;
          margin-top: 18px;
        }
        .ph-progress-bar {
          height: 100%;
          width: 100%;
          background: var(--ph-surya);
          transform-origin: left center;
          animation: phFillProgress 0.84s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes phFillProgress {
          from { transform: scaleX(0.06); }
          to { transform: scaleX(1); }
        }

        /* 2. Center-Aperture Unfold */
        .ph-unfold-stage {
          width: 100%;
        }
        .ph-unfold-stage.is-folded {
          height: 100svh;
          overflow: hidden;
          clip-path: inset(26% 32% 26% 32% round 24px);
          transform: scale(0.95);
        }
        @media (max-width: 640px) {
          .ph-unfold-stage.is-folded {
            clip-path: inset(24% 12% 24% 12% round 22px);
            transform: scale(0.95);
          }
        }
        .ph-unfold-stage.is-unfolding {
          height: 100svh;
          overflow: hidden;
          clip-path: inset(0% 0% 0% 0% round 0px);
          transform: scale(1);
          transition:
            clip-path 0.6s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ph-unfold-stage.is-open {
          clip-path: none;
          transform: none;
        }

        /* 3. Mewar Maroon & Surya Gold Dynamic Island */
        .ph-island-shell {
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
        .ph-island {
          pointer-events: auto;
          background: rgba(34, 17, 17, 0.94);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          color: #FAF7F1;
          border: 1px solid rgba(212, 162, 83, 0.35);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.32);
          border-radius: 999px;
          width: fit-content;
          max-width: calc(100vw - 28px);
          overflow: hidden;
        }
        .ph-island.is-expanded {
          border-radius: 22px;
          width: min(324px, calc(100vw - 28px));
        }
        .ph-island-bar {
          min-height: 38px;
          padding: 4px 7px 4px 13px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          cursor: pointer;
          user-select: none;
        }
        .ph-island-dot {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: var(--ph-surya);
          flex-shrink: 0;
        }
        .ph-island-drawer {
          padding: 10px 12px 12px;
          border-top: 1px solid rgba(250, 247, 241, 0.1);
          display: grid;
          gap: 8px;
        }
        .ph-island-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 6px;
        }
        .ph-island-jump {
          appearance: none;
          border: 1px solid rgba(250, 247, 241, 0.1);
          background: rgba(250, 247, 241, 0.04);
          color: #FAF7F1;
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
        .ph-island-jump.is-current {
          background: rgba(212, 162, 83, 0.22);
          border-color: rgba(212, 162, 83, 0.56);
          color: #FFF;
        }

        /* 4. 100svh Royal Haveli Folio Pages */
        .ph-deck {
          width: 100%;
        }
        .ph-page {
          position: relative;
          width: 100%;
          height: 100svh;
          min-height: 100svh;
          scroll-snap-align: start;
          padding: 54px clamp(10px, 2.4vw, 28px) 10px;
          box-sizing: border-box;
          display: flex;
        }
        .ph-page-bleed {
          padding: 0 !important;
          overflow: hidden;
        }
        .ph-hero-bleed {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 66px clamp(18px, 4.5vw, 56px) clamp(16px, 3vh, 32px);
          box-sizing: border-box;
          color: #FAF7F1;
          background: #1A1110;
        }
        .ph-hero-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 38%;
          z-index: 0;
        }
        .ph-hero-vignette {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            180deg,
            rgba(26, 17, 16, 0.72) 0%,
            rgba(26, 17, 16, 0.18) 45%,
            rgba(26, 17, 16, 0.88) 100%
          );
        }

        .ph-sheet {
          width: 100%;
          max-width: 1080px;
          height: 100%;
          margin: 0 auto;
          background: var(--ph-chuna);
          border: 1px solid rgba(212, 162, 83, 0.28);
          border-radius: 24px;
          padding: clamp(14px, 2.5vh, 32px) clamp(15px, 3.5vw, 42px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          box-sizing: border-box;
        }
        .ph-sheet-alt {
          background: var(--ph-sand);
        }

        .ph-folio-kicker {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 2px;
          font-family: var(--font-mono, monospace);
          text-transform: uppercase;
          letter-spacing: 0.13em;
        }
        .ph-kicker-num {
          font-size: 0.58rem;
          color: var(--ph-muted);
          font-weight: 500;
        }
        .ph-kicker-label {
          font-size: 0.64rem;
          color: var(--ph-crimson);
          font-weight: 700;
        }
        .ph-page-h {
          font-family: var(--font-serif, 'Instrument Serif', Georgia, serif);
          font-weight: 400;
          font-size: clamp(1.75rem, 3.9vw, 3rem);
          line-height: 1.03;
          letter-spacing: -0.02em;
          margin: 4px 0 0;
          color: var(--ph-ink);
        }
        .ph-page-h em {
          font-style: italic;
          color: var(--ph-crimson);
        }

        .ph-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 41px;
          padding: 0 20px;
          border-radius: 999px;
          background: var(--ph-maroon);
          color: #FAF7F1;
          font-weight: 600;
          font-size: 0.82rem;
          text-decoration: none;
          border: none;
          cursor: pointer;
          white-space: nowrap;
          transition: transform 0.18s ease;
        }
        .ph-btn-primary:active { transform: scale(0.97); }

        .ph-btn-surya {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 41px;
          padding: 0 20px;
          border-radius: 999px;
          background: var(--ph-surya);
          color: #1E1413;
          font-weight: 700;
          font-size: 0.82rem;
          text-decoration: none;
          border: none;
          cursor: pointer;
          white-space: nowrap;
          transition: transform 0.18s ease;
        }
        .ph-btn-surya:active { transform: scale(0.97); }

        .ph-btn-ghost {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-height: 41px;
          padding: 0 17px;
          border-radius: 999px;
          background: transparent;
          color: var(--ph-ink);
          border: 1px solid rgba(74, 24, 27, 0.22);
          font-weight: 600;
          font-size: 0.82rem;
          text-decoration: none;
          cursor: pointer;
          white-space: nowrap;
        }

        .ph-lux-rail {
          position: relative;
          display: flex;
          align-items: center;
          gap: 4px;
          overflow-x: auto;
          scrollbar-width: none;
          margin-top: 8px;
          padding: 4px;
          border-radius: 999px;
          background: rgba(74, 24, 27, 0.06);
          border: 1px solid rgba(74, 24, 27, 0.1);
        }
        .ph-lux-rail::-webkit-scrollbar { display: none; }

        .ph-lux-tab {
          appearance: none;
          border: 1px solid transparent;
          background: transparent;
          color: var(--ph-muted);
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
        .ph-lux-tab:active { transform: scale(0.95); }
        .ph-lux-tab.is-active {
          background: var(--ph-maroon);
          color: #FAF7F1;
          border-color: rgba(212, 162, 83, 0.45);
          box-shadow: 0 6px 16px rgba(74, 24, 27, 0.22);
        }
        .ph-lux-num {
          font-family: var(--font-mono, monospace);
          font-size: 0.63rem;
          color: var(--ph-crimson);
          opacity: 0.85;
        }
        .ph-lux-tab.is-active .ph-lux-num {
          color: var(--ph-surya);
          opacity: 1;
        }

        .ph-room-stage {
          animation: phSlideSettle 0.42s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ph-room-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          animation: phPhotoZoom 0.52s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ph-reel-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          animation: phKenBurns 4.3s ease-out forwards;
        }
        @keyframes phSlideSettle {
          from { opacity: 0.35; transform: translate3d(0, 6px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        @keyframes phPhotoZoom {
          from { transform: scale(1.045); }
          to { transform: scale(1); }
        }
        @keyframes phKenBurns {
          from { opacity: 0.55; transform: scale(1.06); }
          to { opacity: 1; transform: scale(1); }
        }
        .ph-quote-fade {
          animation: phQuoteIn 0.38s ease;
        }
        @keyframes phQuoteIn {
          from { opacity: 0.35; transform: translate3d(0, 4px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }

        .ph-pill-tab {
          appearance: none;
          border: 1px solid var(--ph-line);
          background: var(--ph-card);
          color: var(--ph-ink);
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .ph-pill-tab.is-active {
          background: var(--ph-maroon);
          border-color: var(--ph-maroon);
          color: #FAF7F1;
        }

        .ph-picker-wrap { position: relative; width: 100%; }
        .ph-picker-trigger {
          width: 100%;
          appearance: none;
          background: var(--ph-card);
          border: 1px solid rgba(74, 24, 27, 0.2);
          border-radius: 15px;
          padding: 8px 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          text-align: left;
          cursor: pointer;
          color: var(--ph-ink);
        }
        .ph-picker-menu {
          position: absolute;
          top: calc(100% + 5px);
          left: 0;
          right: 0;
          z-index: 70;
          background: #FFFFFF;
          border: 1px solid rgba(74, 24, 27, 0.16);
          border-radius: 16px;
          box-shadow: 0 18px 40px rgba(26, 17, 16, 0.22);
          max-height: 260px;
          overflow-y: auto;
          overscroll-behavior: contain;
          padding: 5px;
        }
        .ph-picker-opt {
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
          color: var(--ph-ink);
        }
        .ph-picker-opt.is-picked { background: var(--ph-sand); }

        .ph-split {
          display: grid;
          grid-template-columns: 0.96fr 1.04fr;
          gap: clamp(14px, 3vw, 36px);
          align-items: center;
        }
        .ph-exp-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        @media (max-width: 820px) {
          .ph-split {
            grid-template-columns: minmax(0, 1fr);
            align-items: start;
            gap: 10px;
          }
          .ph-exp-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 8px;
          }
        }
        @media (max-height: 730px) and (max-width: 820px) {
          .ph-page { padding: 50px 8px 8px; }
          .ph-sheet { padding: 12px 13px; border-radius: 20px; }
          .ph-page-h { font-size: clamp(1.5rem, 3.9vw, 2.4rem); }
        }
        @media (prefers-reduced-motion: reduce) {
          .ph-loader { display: none; }
          .ph-unfold-stage.is-folded { clip-path: none; transform: none; }
          .ph-room-stage, .ph-room-photo, .ph-reel-photo, .ph-quote-fade { animation: none; }
        }
      `}</style>

      {/* STAGE 1: Suryavanshi Mewar Sun & Cusped Jharokha Arch Preloader */}
      {stage !== "open" && (
        <div className={`ph-loader ${stage !== "loading" ? "is-done" : ""}`} aria-hidden="true">
          <div className="ph-loader-card">
            <svg width="96" height="78" viewBox="0 0 128 102" fill="none" style={{ margin: "0 auto" }}>
              {/* Cusped Mewar Jharokha Arch */}
              <path
                d="M34 80V48C34 34 48 26 64 16C80 26 94 34 94 48V80"
                stroke="#FAF7F1"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M26 80H102"
                stroke="rgba(212,162,83,0.6)"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              {/* Suryavanshi Mewar Sun Crest */}
              <g className="ph-surya-pulse">
                <circle cx="64" cy="50" r="10" fill="#D4A253" />
                <path
                  d="M64 33V36M64 64V67M47 50H50M78 50H81M52 38L54 40M74 60L76 62M76 38L74 40M54 60L52 62"
                  stroke="#D4A253"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>
            </svg>

            <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.48rem", marginTop: 8, letterSpacing: "-0.01em" }}>
              Pahuna Haveli
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.56rem", letterSpacing: "0.16em", color: "#D4A253", marginTop: 4 }}>
              1940s MEWAR ROYAL HOMESTAY · UDAIPUR
            </div>
            <div className="ph-progress-track">
              <div className="ph-progress-bar" />
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: Short Jewel-Like Dynamic Island */}
      <div className="ph-island-shell">
        <div className={`ph-island ${islandOpen ? "is-expanded" : ""}`} ref={islandRef}>
          <div
            className="ph-island-bar"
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
              <span className="ph-island-dot" />
              <span style={{ fontSize: "0.77rem", fontWeight: 600, letterSpacing: "0.01em", whiteSpace: "nowrap" }}>
                Pahuna Haveli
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
                  background: "#D4A253",
                  color: "#1E1413",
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
            <div className="ph-island-drawer">
              <div className="ph-island-grid">
                {CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.num}
                    type="button"
                    className={`ph-island-jump ${activePage === idx ? "is-current" : ""}`}
                    onClick={() => jumpToPage(idx)}
                  >
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.63rem", color: "#D4A253" }}>
                      {ch.num}
                    </span>
                    <span>{ch.title}</span>
                  </button>
                ))}
              </div>

              <div style={{ display: "flex", gap: 6, paddingTop: 2 }}>
                <a
                  href={generalWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    flex: 1,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                    minHeight: 36,
                    borderRadius: 999,
                    background: "#D4A253",
                    color: "#1E1413",
                    fontSize: "0.73rem",
                    fontWeight: 700,
                    textDecoration: "none"
                  }}
                >
                  <MessageCircle size={13} />
                  <span>WhatsApp Hosts</span>
                </a>
                <a
                  href="https://maps.google.com/?cid=26663844399725360"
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
                    border: "1px solid rgba(250,247,241,0.22)",
                    color: "#FAF7F1",
                    fontSize: "0.72rem",
                    fontWeight: 500,
                    textDecoration: "none"
                  }}
                >
                  <span>Directions</span>
                  <ArrowUpRight size={12} />
                </a>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.64rem", opacity: 0.7, padding: "2px 4px 0" }}>
                <Link href="/preview/pahuna-haveli/privacy" style={{ color: "#FAF7F1" }}>
                  Guest Policy
                </Link>
                <a
                  href={yashveerWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#D4A253", textDecoration: "none" }}
                >
                  by VISION Studios ↗
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* STAGE 3: 6-Page Royal Mewar Folio */}
      <div
        className={`ph-unfold-stage ${
          stage === "loading"
            ? "is-folded"
            : stage === "unfolding"
            ? "is-unfolding"
            : "is-open"
        }`}
      >
        <div className="ph-deck">
          {/* ================= PAGE 01 / 06: FULL-BLEED GOLDEN HAVELI ARRIVAL ================= */}
          <section
            className="ph-page ph-page-bleed"
            data-idx={0}
            ref={(el) => {
              pageRefs.current[0] = el;
            }}
          >
            <div className="ph-hero-bleed">
              <img
                src="/images/pahuna-haveli/hero-facade-golden.webp"
                alt="Pahuna Haveli Udaipur — 1940s Mewar Rajput Royal Homestay"
                fetchPriority="high"
                className="ph-hero-bg"
              />
              <div className="ph-hero-vignette" />

              <div style={{ position: "relative", zIndex: 2, maxWidth: 780 }}>
                <div className="ph-folio-kicker">
                  <span style={{ fontSize: "0.6rem", color: "rgba(250,247,241,0.75)" }}>01 / 06</span>
                  <span style={{ fontSize: "0.65rem", color: "#D4A253", fontWeight: 700 }}>
                    1940s MEWAR RAJPUT HAVELI · SARDARPURA, UDAIPUR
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
                    color: "#FAF7F1"
                  }}
                >
                  Where every guest is <em style={{ fontStyle: "italic", color: "#E6BC73" }}>a cherished Pahuna.</em>
                </h1>
              </div>

              <div style={{ position: "relative", zIndex: 2, maxWidth: 680, width: "100%", display: "grid", gap: 12 }}>
                <button
                  type="button"
                  onClick={() => jumpToPage(2)}
                  style={{
                    width: "100%",
                    appearance: "none",
                    border: "1px solid rgba(212,162,83,0.38)",
                    borderRadius: 18,
                    background: "rgba(26, 17, 16, 0.78)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    padding: "11px 15px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 10,
                    textAlign: "left",
                    color: "#FAF7F1",
                    cursor: "pointer"
                  }}
                >
                  <div key={REVIEWS[reviewIdx].by} className="ph-quote-fade" style={{ minWidth: 0 }}>
                    <div style={{ fontSize: "0.63rem", fontWeight: 700, letterSpacing: "0.08em", color: "#D4A253" }}>
                      4.5★ GOOGLE · BEST HOMESTAY IN MEWAR · {REVIEWS[reviewIdx].by.toUpperCase()}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "0.96rem",
                        lineHeight: 1.24,
                        color: "#FAF7F1",
                        marginTop: 3
                      }}
                    >
                      &ldquo;{REVIEWS[reviewIdx].short}&rdquo;
                    </div>
                  </div>
                  <ChevronRight size={15} style={{ flexShrink: 0, color: "#D4A253" }} />
                </button>

                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" className="ph-btn-surya" onClick={() => jumpToPage(1)}>
                      <span>View 7 Vastu Chambers</span>
                      <ArrowDown size={15} />
                    </button>
                    <a
                      href={generalWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        minHeight: 41,
                        padding: "0 17px",
                        borderRadius: 999,
                        border: "1px solid rgba(250,247,241,0.34)",
                        background: "rgba(26,17,16,0.5)",
                        color: "#FAF7F1",
                        fontSize: "0.82rem",
                        fontWeight: 600,
                        textDecoration: "none",
                        whiteSpace: "nowrap"
                      }}
                    >
                      <span>Hosts Desk</span>
                    </a>
                  </div>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.63rem", letterSpacing: "0.08em", color: "rgba(250,247,241,0.82)" }}>
                    10 MINS TO LAKE PICHOLA &amp; CITY PALACE
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* ================= PAGE 02 / 06: 7 VASTU HERITAGE CHAMBERS ================= */}
          <section
            className="ph-page"
            data-idx={1}
            ref={(el) => {
              pageRefs.current[1] = el;
            }}
          >
            <div className="ph-sheet">
              <div>
                <div className="ph-folio-kicker">
                  <span className="ph-kicker-num">02 / 06</span>
                  <span className="ph-kicker-label">7 VASTU-DESIGNED CHAMBERS</span>
                </div>
                <h2 className="ph-page-h">
                  Jharokha alcoves, marble &amp; <em>canopy beds.</em>
                </h2>

                <div className="ph-lux-rail" ref={railRef} role="tablist" aria-label="Select chamber">
                  {SUITES.map((s, i) => (
                    <button
                      key={s.id}
                      ref={(el) => {
                        tabBtnRefs.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={suiteIdx === i}
                      className={`ph-lux-tab ${suiteIdx === i ? "is-active" : ""}`}
                      onClick={() => selectSuite(i, false)}
                    >
                      <span className="ph-lux-num">{s.num}</span>
                      <span>{s.shortTab}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div
                key={activeSuite.id}
                className="ph-split ph-room-stage"
                style={{
                  background: "var(--ph-card)",
                  border: "1px solid var(--ph-line)",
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
                    className="ph-room-photo"
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      background: "rgba(34,17,17,0.86)",
                      color: "#FAF7F1",
                      border: "1px solid rgba(212,162,83,0.36)",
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
                    <div style={{ fontSize: "0.77rem", color: "var(--ph-muted)", marginTop: 4 }}>
                      {activeSuite.spec}
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                    <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.92rem", lineHeight: 1.04, color: "var(--ph-maroon)" }}>
                      ₹{activeSuite.cpInr.toLocaleString("en-IN")}
                    </span>
                    <span style={{ fontSize: "0.74rem", color: "var(--ph-muted)" }}>
                      / night · Homemade breakfast included
                    </span>
                  </div>

                  <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" className="ph-btn-primary" style={{ flex: 1 }} onClick={() => jumpToPage(3)}>
                      <span>Reserve Chamber</span>
                    </button>
                    <button
                      type="button"
                      className="ph-btn-ghost"
                      style={{ width: 41, padding: 0 }}
                      onClick={() => selectSuite((suiteIdx - 1 + SUITES.length) % SUITES.length)}
                      aria-label="Previous chamber"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="ph-btn-ghost"
                      style={{ width: 41, padding: 0 }}
                      onClick={() => selectSuite((suiteIdx + 1) % SUITES.length)}
                      aria-label="Next chamber"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 03 / 06: GUEST VOICES & HAVELI REEL ================= */}
          <section
            className="ph-page"
            data-idx={2}
            ref={(el) => {
              pageRefs.current[2] = el;
            }}
          >
            <div className="ph-sheet ph-sheet-alt">
              <div>
                <div className="ph-folio-kicker">
                  <span className="ph-kicker-num">03 / 06</span>
                  <span className="ph-kicker-label">GUEST VOICES · 4.5★ GOOGLE</span>
                </div>
                <h2 className="ph-page-h">
                  Gracious Mewar <em>family hosting.</em>
                </h2>
              </div>

              <div className="ph-split">
                <div
                  style={{
                    background: "var(--ph-card)",
                    border: "1px solid var(--ph-line)",
                    borderRadius: 20,
                    padding: "clamp(14px, 2.5vw, 26px)",
                    display: "grid",
                    gap: 10
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ color: "#9C671E", fontSize: "0.8rem", letterSpacing: "0.05em", fontWeight: 700 }}>
                      4.5★ GOOGLE · BEST MEWAR HOMESTAY
                    </span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--ph-muted)" }}>
                      VERIFIED STAY
                    </span>
                  </div>

                  <p
                    key={REVIEWS[reviewIdx].by}
                    className="ph-quote-fade"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(1.15rem, 2.05vw, 1.52rem)",
                      lineHeight: 1.28,
                      margin: 0,
                      color: "var(--ph-ink)"
                    }}
                  >
                    &ldquo;{REVIEWS[reviewIdx].text}&rdquo;
                  </p>

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 2 }}>
                    <div style={{ fontSize: "0.74rem", fontWeight: 600, color: "var(--ph-maroon)" }}>
                      {REVIEWS[reviewIdx].by}{" "}
                      <span style={{ fontWeight: 400, color: "var(--ph-muted)" }}>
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
                            background: idx === reviewIdx ? "var(--ph-maroon)" : "rgba(74,24,27,0.18)",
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
                    background: "#1A1110"
                  }}
                >
                  <img
                    key={activeReel.img}
                    src={activeReel.img}
                    alt={activeReel.caption}
                    loading="lazy"
                    decoding="async"
                    className="ph-reel-photo"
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
                      border: "1px solid rgba(212,162,83,0.36)",
                      background: "rgba(26,17,16,0.84)",
                      color: "#FAF7F1",
                      fontSize: "0.71rem",
                      fontWeight: 500,
                      cursor: "pointer"
                    }}
                  >
                    <span>{activeReel.caption}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.63rem", color: "#D4A253" }}>
                      0{reelIdx + 1} / 0{REEL_FRAMES.length}
                    </span>
                  </button>
                </div>
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 04 / 06: DIRECT RESERVATION ================= */}
          <section
            className="ph-page"
            data-idx={3}
            ref={(el) => {
              pageRefs.current[3] = el;
            }}
          >
            <div className="ph-sheet">
              <div>
                <div className="ph-folio-kicker">
                  <span className="ph-kicker-num">04 / 06</span>
                  <span className="ph-kicker-label">PRIVATE RESERVATION</span>
                </div>
                <h2 className="ph-page-h">
                  Reserve directly <em>with the family.</em>
                </h2>
              </div>

              <div className="ph-split">
                <div style={{ display: "grid", gap: 9 }}>
                  <div className="ph-picker-wrap" ref={pickerRef}>
                    <span style={{ display: "block", fontSize: "0.67rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ph-muted)", marginBottom: 4 }}>
                      Vastu Chamber
                    </span>
                    <button
                      type="button"
                      className="ph-picker-trigger"
                      onClick={() => setPickerOpen((o) => !o)}
                      aria-expanded={pickerOpen}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: "0.87rem", fontWeight: 600, color: "var(--ph-ink)" }}>
                          {activeSuite.name}
                        </div>
                        <div style={{ fontSize: "0.71rem", color: "var(--ph-muted)", marginTop: 2 }}>
                          ₹{nightlyInr.toLocaleString("en-IN")} / night · Up to {activeSuite.maxGuests} guests
                        </div>
                      </div>
                      <ChevronDown
                        size={17}
                        style={{
                          flexShrink: 0,
                          color: "var(--ph-maroon)",
                          transform: pickerOpen ? "rotate(180deg)" : "none",
                          transition: "transform 0.2s ease"
                        }}
                      />
                    </button>

                    {pickerOpen && (
                      <div className="ph-picker-menu" role="listbox">
                        {SUITES.map((s, i) => (
                          <button
                            key={s.id}
                            type="button"
                            className={`ph-picker-opt ${i === suiteIdx ? "is-picked" : ""}`}
                            onClick={() => selectSuite(i, false)}
                          >
                            <div>
                              <div style={{ fontSize: "0.81rem", fontWeight: 600, color: "var(--ph-ink)" }}>
                                {s.name}
                              </div>
                              <div style={{ fontSize: "0.68rem", color: "var(--ph-muted)" }}>
                                Up to {s.maxGuests} guests · Homemade breakfast
                              </div>
                            </div>
                            <strong style={{ fontSize: "0.81rem", color: "var(--ph-maroon)", whiteSpace: "nowrap" }}>
                              ₹{s.cpInr.toLocaleString("en-IN")}
                            </strong>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div style={{ display: "flex", gap: 6 }}>
                    <button
                      type="button"
                      className={`ph-pill-tab ${!withDinner ? "is-active" : ""}`}
                      style={{ flex: 1 }}
                      onClick={() => setWithDinner(false)}
                    >
                      Stay + Breakfast
                    </button>
                    <button
                      type="button"
                      className={`ph-pill-tab ${withDinner ? "is-active" : ""}`}
                      style={{ flex: 1 }}
                      onClick={() => setWithDinner(true)}
                    >
                      + Mewari Dinner
                    </button>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 10 }}>
                    <div>
                      <span style={{ display: "block", fontSize: "0.67rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ph-muted)", marginBottom: 4 }}>
                        Nights
                      </span>
                      <div style={{ display: "flex", gap: 6 }}>
                        {[1, 2, 3, 4].map((n) => (
                          <button
                            key={n}
                            type="button"
                            className={`ph-pill-tab ${nights === n ? "is-active" : ""}`}
                            style={{ flex: 1, padding: "7px 0" }}
                            onClick={() => setNights(n)}
                          >
                            {n}N
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span style={{ display: "block", fontSize: "0.67rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ph-muted)", marginBottom: 4 }}>
                        Guests
                      </span>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          background: "var(--ph-card)",
                          border: "1px solid var(--ph-line)",
                          borderRadius: 999,
                          padding: "3px 5px"
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.max(1, g - 1))}
                          aria-label="Decrease guests"
                          style={{ width: 27, height: 27, borderRadius: 999, border: "none", background: "var(--ph-sand)", color: "var(--ph-ink)", cursor: "pointer", display: "grid", placeItems: "center" }}
                        >
                          <Minus size={13} />
                        </button>
                        <strong style={{ fontSize: "0.86rem", color: "var(--ph-ink)" }}>{guests}</strong>
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.min(activeSuite.maxGuests, g + 1))}
                          aria-label="Increase guests"
                          style={{ width: 27, height: 27, borderRadius: 999, border: "none", background: "var(--ph-sand)", color: "var(--ph-ink)", cursor: "pointer", display: "grid", placeItems: "center" }}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    background: "var(--ph-maroon)",
                    color: "#FAF7F1",
                    borderRadius: 20,
                    padding: "clamp(13px, 2.4vw, 24px)",
                    display: "grid",
                    gap: 9,
                    border: "1px solid rgba(212,162,83,0.34)"
                  }}
                >
                  <div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.11em", color: "#D4A253" }}>
                      PUBLISHED HAVELI TARIFF · ZERO OTA FEE
                    </div>
                    <div style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.92rem, 3.8vw, 2.7rem)", lineHeight: 1.04, marginTop: 3 }}>
                      ₹{totalInr.toLocaleString("en-IN")}
                    </div>
                    <div style={{ fontSize: "0.72rem", opacity: 0.86, marginTop: 3 }}>
                      {nights}N · {guests} {guestWord} · {withDinner ? "Breakfast & home-cooked dinner" : "Homemade breakfast included"}
                    </div>
                    <div style={{ fontSize: "0.67rem", opacity: 0.74, marginTop: 3 }}>
                      12:00 PM Check-in · Gated Car Parking · AC &amp; WiFi ·{" "}
                      <Link href="/preview/pahuna-haveli/privacy" style={{ color: "#D4A253", textDecoration: "underline", whiteSpace: "nowrap" }}>
                        Stay Policy
                      </Link>
                    </div>
                  </div>

                  <div style={{ display: "grid", gap: 6 }}>
                    <a
                      href={calcWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ph-btn-surya"
                      style={{ width: "100%", minHeight: 39 }}
                    >
                      <MessageCircle size={15} />
                      <span>Confirm with Sangeeta Ji</span>
                    </a>
                    <a
                      href="tel:+918003383887"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 7,
                        minHeight: 37,
                        borderRadius: 999,
                        border: "1px solid rgba(250,247,241,0.24)",
                        color: "#FAF7F1",
                        textDecoration: "none",
                        fontSize: "0.76rem",
                        fontWeight: 500
                      }}
                    >
                      <Phone size={13} />
                      <span>Call +91 80033 83887</span>
                    </a>
                  </div>
                </div>
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 05 / 06: MEWAR LIFE & AROUND UDAIPUR ================= */}
          <section
            className="ph-page"
            data-idx={4}
            ref={(el) => {
              pageRefs.current[4] = el;
            }}
          >
            <div className="ph-sheet ph-sheet-alt">
              <div>
                <div className="ph-folio-kicker">
                  <span className="ph-kicker-num">05 / 06</span>
                  <span className="ph-kicker-label">MEWAR HERITAGE &amp; UDAIPUR</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8, marginTop: 4 }}>
                  <h2 className="ph-page-h">
                    Royal warmth in <em>the City of Lakes.</em>
                  </h2>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button
                      type="button"
                      className={`ph-pill-tab ${exploreTab === "haveli" ? "is-active" : ""}`}
                      onClick={() => setExploreTab("haveli")}
                    >
                      Inside Haveli
                    </button>
                    <button
                      type="button"
                      className={`ph-pill-tab ${exploreTab === "udaipur" ? "is-active" : ""}`}
                      onClick={() => setExploreTab("udaipur")}
                    >
                      Udaipur (6–12 Min)
                    </button>
                  </div>
                </div>
              </div>

              <div className="ph-exp-grid">
                {(exploreTab === "haveli" ? HAVELI_LIFE : UDAIPUR_PLACES).map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      style={{
                        background: "var(--ph-card)",
                        border: "1px solid var(--ph-line)",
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
                            background: "rgba(74, 24, 27, 0.08)",
                            display: "grid",
                            placeItems: "center",
                            flexShrink: 0
                          }}
                        >
                          <Icon size={18} color="#7B262B" />
                        </div>
                      )}
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.84rem", fontWeight: 600 }}>
                          <Icon size={13} color="#7B262B" style={{ flexShrink: 0 }} />
                          <span>{item.title}</span>
                        </div>
                        <div style={{ fontSize: "0.73rem", color: "var(--ph-muted)", marginTop: 2 }}>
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

          {/* ================= PAGE 06 / 06: CONCIERGE ================= */}
          <section
            className="ph-page"
            data-idx={5}
            ref={(el) => {
              pageRefs.current[5] = el;
            }}
          >
            <div className="ph-sheet">
              <div>
                <div className="ph-folio-kicker">
                  <span className="ph-kicker-num">06 / 06</span>
                  <span className="ph-kicker-label">HAVELI CONCIERGE</span>
                </div>
                <h2 className="ph-page-h">
                  211 Sardarpura, <em>Udaipur.</em>
                </h2>
              </div>

              <div className="ph-split">
                <div style={{ display: "grid", gap: 6 }}>
                  {FAQS.map((f, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={f.q}
                        style={{
                          background: "var(--ph-card)",
                          border: "1px solid var(--ph-line)",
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
                            color: "var(--ph-ink)",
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
                          <p style={{ margin: "4px 0 0", fontSize: "0.73rem", color: "var(--ph-muted)", lineHeight: 1.36 }}>
                            {f.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div
                  style={{
                    background: "var(--ph-maroon)",
                    color: "#FAF7F1",
                    borderRadius: 20,
                    padding: "clamp(13px, 2.4vw, 24px)",
                    display: "grid",
                    gap: 9,
                    border: "1px solid rgba(212,162,83,0.34)"
                  }}
                >
                  <div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.11em", color: "#D4A253" }}>
                      KUNWAR PRITHVIRAJ &amp; KUVRANI SANGEETA SINGH
                    </div>
                    <p style={{ margin: "4px 0 0", fontSize: "0.75rem", opacity: 0.9, lineHeight: 1.38 }}>
                      211, Sardarpura, Near Hanuman Mandir, Udaipur, Rajasthan 313001
                    </p>
                  </div>

                  <div style={{ display: "grid", gap: 6 }}>
                    <a
                      href={generalWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ph-btn-surya"
                      style={{ width: "100%", minHeight: 38 }}
                    >
                      <MessageCircle size={14} />
                      <span>WhatsApp · +91 80033 83887</span>
                    </a>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }}>
                      <a
                        href="tel:+919810878855"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 5,
                          minHeight: 35,
                          borderRadius: 999,
                          border: "1px solid rgba(250,247,241,0.22)",
                          color: "#FAF7F1",
                          textDecoration: "none",
                          fontSize: "0.74rem",
                          fontWeight: 500
                        }}
                      >
                        <Phone size={12} />
                        <span>+91 98108 78855</span>
                      </a>
                      <a
                        href="https://maps.google.com/?cid=26663844399725360"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 5,
                          minHeight: 35,
                          borderRadius: 999,
                          border: "1px solid rgba(250,247,241,0.22)",
                          color: "#FAF7F1",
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
                        href="mailto:sangeetakush74@gmail.com"
                        style={{
                          color: "#FAF7F1",
                          textDecoration: "none",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 5,
                          whiteSpace: "nowrap"
                        }}
                      >
                        <Mail size={11} />
                        <span>sangeetakush74@gmail.com</span>
                      </a>
                      <Link
                        href="/preview/pahuna-haveli/privacy"
                        style={{ color: "#D4A253", whiteSpace: "nowrap" }}
                      >
                        Stay Policy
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
