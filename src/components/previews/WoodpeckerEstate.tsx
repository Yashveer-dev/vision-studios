"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Binoculars,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  Sparkles,
  Trees,
  Utensils,
  Waves,
  X
} from "lucide-react";

interface SanctuaryUnit {
  id: string;
  num: string;
  shortTab: string;
  tag: string;
  name: string;
  spec: string;
  baseAdults: number;
  minAdults: number;
  maxAdults: number;
  defaultAdults: number;
  baseInr: number;
  extraAdultInr: number;
  image: string;
}

const ZOTEL_URL = "https://www.zotel.ai/hotels/the-woodpecker-estate-coorg";

const SANCTUARIES: SanctuaryUnit[] = [
  {
    id: "tree-dome",
    num: "01",
    shortTab: "Tree Dome",
    tag: "Coorg's 1st · 20 ft Elevation",
    name: "Tree Dome Luxury Glamping",
    spec: "550 sq ft Geodesic Dome · Mandalpatti Vista · 2–3 Adults",
    baseAdults: 2,
    minAdults: 1,
    maxAdults: 3,
    defaultAdults: 2,
    baseInr: 8500,
    extraAdultInr: 1800,
    image: "/images/woodpecker-estate/tree-dome.webp"
  },
  {
    id: "timber-villa",
    num: "02",
    shortTab: "3BHK Timber Villa",
    tag: "Imported Canadian Spruce · 1,700 sq ft",
    name: "3BHK Canadian Timber Villa",
    spec: "3 Suites + A-Frame Attic · 500-Book Library · Up to 8 Adults + Kids",
    baseAdults: 8,
    minAdults: 1,
    maxAdults: 8,
    defaultAdults: 6,
    baseInr: 16900,
    extraAdultInr: 0,
    image: "/images/woodpecker-estate/villa-exterior.webp"
  },
  {
    id: "treehouse-top",
    num: "03",
    shortTab: "Treehouse Top",
    tag: "60-Year Tree · 20 ft Canopy",
    name: "Tree House — Top Floor",
    spec: "450 sq ft · Private Canopy Balcony & Deck · 2–3 Adults",
    baseAdults: 2,
    minAdults: 1,
    maxAdults: 3,
    defaultAdults: 2,
    baseInr: 5750,
    extraAdultInr: 1800,
    image: "/images/woodpecker-estate/treehouse-top.webp"
  },
  {
    id: "tree-roots",
    num: "04",
    shortTab: "Tree Room · Roots",
    tag: "60-Year Tree · 10 ft Perch",
    name: "Exclusive Tree Room (Roots)",
    spec: "450 sq ft · Indoor Lounge & Balcony · 2–3 Adults",
    baseAdults: 2,
    minAdults: 1,
    maxAdults: 3,
    defaultAdults: 2,
    baseInr: 5900,
    extraAdultInr: 1800,
    image: "/images/woodpecker-estate/tree-roots.webp"
  },
  {
    id: "valley-view",
    num: "05",
    shortTab: "Valley View",
    tag: "180° Mandalpatti Panorama",
    name: "Private Valley View Suite",
    spec: "Open Veranda Seating · Ridge Horizon · 2–3 Adults",
    baseAdults: 2,
    minAdults: 1,
    maxAdults: 3,
    defaultAdults: 2,
    baseInr: 8900,
    extraAdultInr: 1800,
    image: "/images/woodpecker-estate/valley-view.webp"
  },
  {
    id: "stilts-7",
    num: "06",
    shortTab: "Stilted Suite 07",
    tag: "25 ft on Stilts · Pavilion Wing",
    name: "Mountain View Room No. 7",
    spec: "King Cot · Plantation & Ridge View · 2–3 Adults",
    baseAdults: 2,
    minAdults: 1,
    maxAdults: 3,
    defaultAdults: 2,
    baseInr: 5750,
    extraAdultInr: 1800,
    image: "/images/woodpecker-estate/room-7-stilts.webp"
  },
  {
    id: "stilts-8",
    num: "07",
    shortTab: "Stilted Suite 08",
    tag: "25 ft on Stilts · Shuttered Sit-Out",
    name: "Mountain View Room No. 8",
    spec: "Private Entrance · Outdoor Sit-Out · 2–3 Adults",
    baseAdults: 2,
    minAdults: 1,
    maxAdults: 3,
    defaultAdults: 2,
    baseInr: 4900,
    extraAdultInr: 1800,
    image: "/images/woodpecker-estate/room-8-stilts.webp"
  }
];

const REEL_FRAMES = [
  {
    img: "/images/woodpecker-estate/private-waterfall.webp",
    caption: "Guest-Only Private Waterfall · 800m Trail"
  },
  {
    img: "/images/woodpecker-estate/estate-dusk.webp",
    caption: "Valley Dining Pavilion · 4,500 ft Mist"
  },
  {
    img: "/images/woodpecker-estate/machaan-40ft.webp",
    caption: "40-ft Tree-Top Machaan & Canopy"
  },
  {
    img: "/images/woodpecker-estate/attic-timber.webp",
    caption: "Imported Canadian Spruce Craftsmanship"
  }
];

const WILDERNESS_ITEMS = [
  {
    title: "Private Estate Waterfall",
    sub: "800m guided walk · Exclusive to guests",
    img: "/images/woodpecker-estate/private-waterfall.webp",
    icon: Waves
  },
  {
    title: "40-ft Tree-Top Machaan",
    sub: "Canopy lookout & 500-book library",
    img: "/images/woodpecker-estate/machaan-40ft.webp",
    icon: Trees
  },
  {
    title: "Valley Infinity Swing",
    sub: "Suspended above Mandalpatti mist",
    img: "/images/woodpecker-estate/infinity-swing.webp",
    icon: Compass
  },
  {
    title: "150+ Bird Sanctuary",
    sub: "Malabar hornbills & 3 woodpecker species",
    img: "/images/woodpecker-estate/treehouse-top.webp",
    icon: Binoculars
  }
];

const CANDLELIGHT_ITEMS = [
  {
    title: "Private Cabana Dinner",
    sub: "Candlelit table inside the coffee woods",
    img: "/images/woodpecker-estate/dining-pavilion.webp",
    icon: Sparkles
  },
  {
    title: "Kodava & Estate Kitchen",
    sub: "Pure-veg, Coorg specialties & Bella coffee",
    img: "/images/woodpecker-estate/kodava-cuisine.webp",
    icon: Utensils
  },
  {
    title: "Valley Dining Pavilion",
    sub: "Complimentary morning Coorg breakfast",
    img: "/images/woodpecker-estate/estate-dusk.webp",
    icon: Compass
  },
  {
    title: "Starlit Estate Bonfire",
    sub: "1-hr complimentary evening fire circle",
    img: "/images/woodpecker-estate/bonfire-night.webp",
    icon: Flame
  }
];

const MADIKERI_ITEMS = [
  {
    title: "Mandalpatti 4×4 Peak",
    sub: "30 min · Off-road jeep cloud ridge",
    img: "/images/woodpecker-estate/mandalpatti-range.webp",
    icon: Compass
  },
  {
    title: "Madikeri & Raja's Seat",
    sub: "15 min · Historic highland town",
    img: "/images/woodpecker-estate/estate-dusk.webp",
    icon: MapPin
  },
  {
    title: "Abbey Falls & Sunny Side",
    sub: "15–20 min · Waterfalls & heritage",
    img: "/images/woodpecker-estate/private-waterfall.webp",
    icon: Waves
  },
  {
    title: "Nishani Wilderness Trek",
    sub: "Guided shola rainforest expedition",
    img: "/images/woodpecker-estate/wilderness-trek.webp",
    icon: Trees
  }
];

const FAQS = [
  {
    q: "Valley Pavilion dining, veg & BYOB",
    a: "Complimentary Coorg breakfast & Bella jaggery coffee (7:30–10 AM). Fresh pure-veg & Kodava meals cooked on pre-order; BYOB welcome."
  },
  {
    q: "Check-in 1:15 PM, kids (+₹750) & pets",
    a: "Check-in 1:15 PM · Check-out 11:00 AM. Kids +₹750/night (3BHK Villa fits 8 adults + kids). Pet-friendly; quiet hours 9:30 PM."
  },
  {
    q: "Maps route, backup, parking & WiFi",
    a: "Search 'Woodpecker Estate Madikeri' on Maps (not WP Homestay). Estate parking, power backup, WiFi & 24/7 CCTV."
  }
];

const REVIEWS = [
  {
    by: "Sanjutha Balashanmugam",
    role: "Google Review · 5★",
    short: "Serenity, bliss & awesome treehouse living with a private waterfall.",
    text: "Serenity, bliss, ecstasy — extraordinary service, awesome treehouse living, a trek to the private waterfall, and unforgettable Coorg cuisine."
  },
  {
    by: "Apurwa Shelar",
    role: "Google Review · 5★",
    short: "Peaceful treehouse stay — caretaker Mr. Jashim treats guests like family.",
    text: "Peaceful, soulful stay in the treehouse with flavoursome local food. Caretaker Mr. Jashim looks after every guest like family."
  },
  {
    by: "Aditya Agnihotri",
    role: "Google Review · 5★",
    short: "Mesmerizing dining pavilion view — Jashim & Arman planned our treks.",
    text: "Spotless rooms, mesmerizing valley views from the dining pavilion, and amazing breakfast. Jashim and Arman arranged every detail seamlessly."
  },
  {
    by: "Sreeram Kollipara",
    role: "Google Review · 5★",
    short: "Caretaker Jashim ensures every need is met — private waterfall is magic.",
    text: "Fantastic stay inside the woods — Jashim ensures every comfort, the freshly cooked food is delicious, and the private waterfall is magical."
  }
];

const CHAPTERS = [
  { num: "01", title: "Arrival" },
  { num: "02", title: "Sanctuaries" },
  { num: "03", title: "Guest Voices" },
  { num: "04", title: "Reserve" },
  { num: "05", title: "Estate" },
  { num: "06", title: "Concierge" }
];

export function WoodpeckerEstate() {
  const [stage, setStage] = useState<"loading" | "unfolding" | "open">("loading");
  const [activePage, setActivePage] = useState<number>(0);
  const [islandOpen, setIslandOpen] = useState<boolean>(false);

  const [unitIdx, setUnitIdx] = useState<number>(0);
  const [pickerOpen, setPickerOpen] = useState<boolean>(false);
  const [nights, setNights] = useState<number>(2);
  const [suiteAdults, setSuiteAdults] = useState<number>(2);
  const [villaAdults, setVillaAdults] = useState<number>(6);

  const [moodTab, setMoodTab] = useState<"wilderness" | "candlelight" | "madikeri">("wilderness");
  const [reviewIdx, setReviewIdx] = useState<number>(0);
  const [reelIdx, setReelIdx] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const pageRefs = useRef<(HTMLElement | null)[]>([]);
  const railRef = useRef<HTMLDivElement | null>(null);
  const tabBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pickerRef = useRef<HTMLDivElement | null>(null);
  const islandRef = useRef<HTMLDivElement | null>(null);

  const activeUnit = SANCTUARIES[unitIdx] ?? SANCTUARIES[0];
  const isVilla = activeUnit.id === "timber-villa";
  const adults = isVilla ? villaAdults : suiteAdults;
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

  const selectUnit = (idx: number, goToReserve = false) => {
    setUnitIdx(idx);
    setPickerOpen(false);
    const rail = railRef.current;
    const btn = tabBtnRefs.current[idx];
    if (rail && btn) {
      const targetLeft = btn.offsetLeft - rail.clientWidth / 2 + btn.offsetWidth / 2;
      rail.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
    if (goToReserve) jumpToPage(3);
  };

  const adjustAdults = (delta: number) => {
    if (isVilla) {
      setVillaAdults((a) => Math.min(activeUnit.maxAdults, Math.max(activeUnit.minAdults, a + delta)));
    } else {
      setSuiteAdults((a) => Math.min(activeUnit.maxAdults, Math.max(activeUnit.minAdults, a + delta)));
    }
  };

  const extraAdults = Math.max(0, adults - activeUnit.baseAdults);
  const nightlyInr = activeUnit.baseInr + extraAdults * activeUnit.extraAdultInr;
  const totalBaseInr = nightlyInr * nights;
  const adultWord = adults === 1 ? "adult" : "adults";

  const generalWaHref =
    "https://wa.me/918217670210?text=" +
    encodeURIComponent(
      "Hello Woodpecker Estate Desk, messaging on WhatsApp to check availability in Madikeri, Coorg."
    );

  const calcWaMessage = [
    `Hello Woodpecker Estate Desk,`,
    `Requesting direct availability (Madikeri, Coorg):`,
    `• Sanctuary: ${activeUnit.name}`,
    `• Stay: ${nights} ${nights === 1 ? "Night" : "Nights"} · ${adults} ${adults === 1 ? "Adult" : "Adults"}`,
    `• Published Tariff: ₹${totalBaseInr.toLocaleString("en-IN")} (+ applicable GST · Breakfast included)`
  ].join("\n");

  const calcWaHref = `https://wa.me/918217670210?text=${encodeURIComponent(calcWaMessage)}`;

  const yashveerWaHref =
    "https://wa.me/917398201362?text=" +
    encodeURIComponent(
      "Hi Yashveer, loved The Woodpecker Estate flagship preview — let's connect!"
    );

  const isCandlelight = moodTab === "candlelight";

  return (
    <div className="wp-shell">
      <style>{`
        html:has(.wp-shell) {
          scroll-snap-type: y mandatory;
          scrollbar-width: none;
          background: #120E0B;
        }
        html:has(.wp-shell)::-webkit-scrollbar {
          display: none;
        }
        .wp-shell {
          --wp-cedar: #16110D;
          --wp-obsidian: #120E0B;
          --wp-timber: #261D16;
          --wp-copper: #C8955A;
          --wp-stone: #F4EFE7;
          --wp-stone-alt: #ECE5DA;
          --wp-card: #FAF7F2;
          --wp-ink: #18130F;
          --wp-muted: #655B52;
          --wp-line: rgba(24, 19, 15, 0.12);
          position: relative;
          width: 100%;
          min-height: 100svh;
          background: var(--wp-obsidian);
          color: var(--wp-ink);
          line-height: 1.38;
          font-family: var(--font-sans, 'Plus Jakarta Sans', system-ui, sans-serif);
        }

        /* 1. Bespoke Canadian Spruce A-Frame & 4,500 ft Cloud Crest Preloader */
        .wp-loader {
          position: fixed;
          inset: 0;
          z-index: 200;
          background: #120E0B;
          color: #F4EFE7;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 24px;
          transition: opacity 0.36s ease;
        }
        .wp-loader.is-done {
          opacity: 0;
          pointer-events: none;
        }
        .wp-loader-card {
          width: min(296px, 84vw);
          padding: 28px 22px 24px;
          border-radius: 22px;
          background: #1A1410;
          border: 1px solid rgba(200, 149, 90, 0.28);
          text-align: center;
        }
        .wp-cloud-drift {
          animation: wpCloudGlide 1.4s ease-in-out infinite alternate;
        }
        .wp-glow-pulse {
          animation: wpWindowGlow 1.1s ease-in-out infinite alternate;
        }
        @keyframes wpCloudGlide {
          from { transform: translate3d(-5px, 0, 0); opacity: 0.5; }
          to { transform: translate3d(5px, 0, 0); opacity: 0.95; }
        }
        @keyframes wpWindowGlow {
          from { opacity: 0.45; }
          to { opacity: 1; }
        }
        .wp-progress-track {
          width: 100%;
          height: 2px;
          border-radius: 999px;
          background: rgba(244, 239, 231, 0.12);
          overflow: hidden;
          margin-top: 18px;
        }
        .wp-progress-bar {
          height: 100%;
          width: 100%;
          background: var(--wp-copper);
          transform-origin: left center;
          animation: wpFillProgress 0.84s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes wpFillProgress {
          from { transform: scaleX(0.06); }
          to { transform: scaleX(1); }
        }

        /* 2. Center-Aperture Unfold (Zero Scroll Lock Once Open!) */
        .wp-unfold-stage {
          width: 100%;
        }
        .wp-unfold-stage.is-folded {
          height: 100svh;
          overflow: hidden;
          clip-path: inset(26% 32% 26% 32% round 24px);
          transform: scale(0.95);
        }
        @media (max-width: 640px) {
          .wp-unfold-stage.is-folded {
            clip-path: inset(24% 12% 24% 12% round 22px);
            transform: scale(0.95);
          }
        }
        .wp-unfold-stage.is-unfolding {
          height: 100svh;
          overflow: hidden;
          clip-path: inset(0% 0% 0% 0% round 0px);
          transform: scale(1);
          transition:
            clip-path 0.6s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .wp-unfold-stage.is-open {
          clip-path: none;
          transform: none;
        }

        /* 3. Jewel-Like Obsidian & Burnished Copper Dynamic Island */
        .wp-island-shell {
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
        .wp-island {
          pointer-events: auto;
          background: rgba(18, 14, 11, 0.92);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          color: #F4EFE7;
          border: 1px solid rgba(200, 149, 90, 0.32);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.34);
          border-radius: 999px;
          width: fit-content;
          max-width: calc(100vw - 28px);
          overflow: hidden;
        }
        .wp-island.is-expanded {
          border-radius: 22px;
          width: min(324px, calc(100vw - 28px));
        }
        .wp-island-bar {
          min-height: 38px;
          padding: 4px 7px 4px 13px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          cursor: pointer;
          user-select: none;
        }
        .wp-island-dot {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: var(--wp-copper);
          flex-shrink: 0;
        }
        .wp-island-drawer {
          padding: 10px 12px 12px;
          border-top: 1px solid rgba(244, 239, 231, 0.09);
          display: grid;
          gap: 8px;
        }
        .wp-island-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 6px;
        }
        .wp-island-jump {
          appearance: none;
          border: 1px solid rgba(244, 239, 231, 0.1);
          background: rgba(244, 239, 231, 0.04);
          color: #F4EFE7;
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
        .wp-island-jump.is-current {
          background: rgba(200, 149, 90, 0.2);
          border-color: rgba(200, 149, 90, 0.55);
          color: #FFF;
        }

        /* 4. Native Window 100svh Bidirectional Deck */
        .wp-deck {
          width: 100%;
        }
        .wp-page {
          position: relative;
          width: 100%;
          height: 100svh;
          min-height: 100svh;
          scroll-snap-align: start;
          padding: 54px clamp(10px, 2.4vw, 28px) 10px;
          box-sizing: border-box;
          display: flex;
        }
        .wp-page-bleed {
          padding: 0 !important;
          overflow: hidden;
        }
        .wp-hero-bleed {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 66px clamp(18px, 4.5vw, 56px) clamp(16px, 3vh, 32px);
          box-sizing: border-box;
          color: #F4EFE7;
          background: #120E0B;
        }
        .wp-hero-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 42%;
          z-index: 0;
        }
        .wp-hero-vignette {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            180deg,
            rgba(18, 14, 11, 0.72) 0%,
            rgba(18, 14, 11, 0.18) 44%,
            rgba(18, 14, 11, 0.86) 100%
          );
        }

        .wp-sheet {
          width: 100%;
          max-width: 1080px;
          height: 100%;
          margin: 0 auto;
          background: var(--wp-stone);
          border: 1px solid rgba(200, 149, 90, 0.2);
          border-radius: 24px;
          padding: clamp(14px, 2.5vh, 32px) clamp(15px, 3.5vw, 42px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          box-sizing: border-box;
          transition: background-color 0.45s ease, color 0.45s ease, border-color 0.45s ease;
        }
        .wp-sheet-alt {
          background: var(--wp-stone-alt);
        }
        .wp-sheet-candle {
          background: #18120E;
          color: #F4EFE7;
          border-color: rgba(200, 149, 90, 0.42);
        }

        .wp-folio-kicker {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 2px;
          font-family: var(--font-mono, monospace);
          text-transform: uppercase;
          letter-spacing: 0.13em;
        }
        .wp-kicker-num {
          font-size: 0.58rem;
          color: var(--wp-muted);
          font-weight: 500;
        }
        .wp-kicker-label {
          font-size: 0.64rem;
          color: #8C5B2B;
          font-weight: 700;
        }
        .wp-sheet-candle .wp-kicker-num {
          color: rgba(244, 239, 231, 0.58);
        }
        .wp-sheet-candle .wp-kicker-label {
          color: var(--wp-copper);
        }

        .wp-page-h {
          font-family: var(--font-serif, 'Instrument Serif', Georgia, serif);
          font-weight: 400;
          font-size: clamp(1.75rem, 3.9vw, 3rem);
          line-height: 1.03;
          letter-spacing: -0.02em;
          margin: 4px 0 0;
          color: inherit;
        }
        .wp-page-h em {
          font-style: italic;
          color: #8C5B2B;
        }
        .wp-sheet-candle .wp-page-h em {
          color: var(--wp-copper);
        }

        .wp-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 41px;
          padding: 0 20px;
          border-radius: 999px;
          background: var(--wp-cedar);
          color: #F4EFE7;
          font-weight: 600;
          font-size: 0.82rem;
          letter-spacing: 0.01em;
          text-decoration: none;
          border: none;
          cursor: pointer;
          white-space: nowrap;
          transition: transform 0.18s ease, background-color 0.2s ease;
        }
        .wp-btn-primary:active {
          transform: scale(0.97);
        }
        .wp-btn-copper {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 41px;
          padding: 0 20px;
          border-radius: 999px;
          background: var(--wp-copper);
          color: #140F0B;
          font-weight: 700;
          font-size: 0.82rem;
          text-decoration: none;
          border: none;
          cursor: pointer;
          white-space: nowrap;
          transition: transform 0.18s ease;
        }
        .wp-btn-copper:active {
          transform: scale(0.97);
        }
        .wp-btn-ghost {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-height: 41px;
          padding: 0 17px;
          border-radius: 999px;
          background: transparent;
          color: var(--wp-ink);
          border: 1px solid rgba(24, 19, 15, 0.22);
          font-weight: 600;
          font-size: 0.82rem;
          text-decoration: none;
          cursor: pointer;
          white-space: nowrap;
          transition: transform 0.18s ease, background-color 0.2s ease;
        }
        .wp-btn-ghost:active {
          transform: scale(0.94);
        }

        /* Architectural Copper-Accent Gallery Index Rail */
        .wp-arch-rail {
          position: relative;
          display: flex;
          align-items: center;
          gap: 4px;
          overflow-x: auto;
          scrollbar-width: none;
          margin-top: 8px;
          padding: 4px;
          border-radius: 14px;
          background: rgba(24, 19, 15, 0.06);
          border: 1px solid rgba(24, 19, 15, 0.09);
        }
        .wp-arch-rail::-webkit-scrollbar { display: none; }

        .wp-arch-tab {
          appearance: none;
          border: 1px solid transparent;
          background: transparent;
          color: var(--wp-muted);
          padding: 6px 12px;
          border-radius: 10px;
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
        .wp-arch-tab:active {
          transform: scale(0.95);
        }
        .wp-arch-tab.is-active {
          background: var(--wp-cedar);
          color: #F4EFE7;
          border-color: rgba(200, 149, 90, 0.45);
          box-shadow: 0 6px 16px rgba(18, 14, 11, 0.22);
        }
        .wp-arch-num {
          font-family: var(--font-mono, monospace);
          font-size: 0.63rem;
          color: #8C5B2B;
          opacity: 0.85;
        }
        .wp-arch-tab.is-active .wp-arch-num {
          color: var(--wp-copper);
          opacity: 1;
        }

        .wp-room-stage {
          animation: wpSlideSettle 0.42s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .wp-room-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          animation: wpPhotoZoom 0.52s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .wp-reel-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          animation: wpKenBurns 4.3s ease-out forwards;
        }
        @keyframes wpSlideSettle {
          from { opacity: 0.35; transform: translate3d(0, 6px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        @keyframes wpPhotoZoom {
          from { transform: scale(1.045); }
          to { transform: scale(1); }
        }
        @keyframes wpKenBurns {
          from { opacity: 0.55; transform: scale(1.06); }
          to { opacity: 1; transform: scale(1); }
        }

        .wp-quote-fade {
          animation: wpQuoteIn 0.38s ease;
        }
        @keyframes wpQuoteIn {
          from { opacity: 0.35; transform: translate3d(0, 4px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }

        .wp-pill-tab {
          appearance: none;
          border: 1px solid var(--wp-line);
          background: var(--wp-card);
          color: var(--wp-ink);
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 0.73rem;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
          transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease, transform 0.16s ease;
        }
        .wp-pill-tab:active { transform: scale(0.95); }
        .wp-pill-tab.is-active {
          background: var(--wp-cedar);
          border-color: var(--wp-cedar);
          color: #F4EFE7;
        }
        .wp-sheet-candle .wp-pill-tab {
          background: rgba(244, 239, 231, 0.06);
          border-color: rgba(244, 239, 231, 0.16);
          color: rgba(244, 239, 231, 0.8);
        }
        .wp-sheet-candle .wp-pill-tab.is-active {
          background: var(--wp-copper);
          border-color: var(--wp-copper);
          color: #140F0B;
        }

        .wp-picker-wrap {
          position: relative;
          width: 100%;
        }
        .wp-picker-trigger {
          width: 100%;
          appearance: none;
          background: var(--wp-card);
          border: 1px solid rgba(24, 19, 15, 0.2);
          border-radius: 15px;
          padding: 8px 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          text-align: left;
          cursor: pointer;
          color: var(--wp-ink);
        }
        .wp-picker-menu {
          position: absolute;
          top: calc(100% + 5px);
          left: 0;
          right: 0;
          z-index: 70;
          background: #FFFFFF;
          border: 1px solid rgba(24, 19, 15, 0.16);
          border-radius: 16px;
          box-shadow: 0 18px 40px rgba(18, 14, 11, 0.22);
          max-height: 275px;
          overflow-y: auto;
          overscroll-behavior: contain;
          padding: 5px;
        }
        .wp-picker-opt {
          width: 100%;
          appearance: none;
          border: none;
          background: transparent;
          padding: 5px 9px;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          text-align: left;
          cursor: pointer;
          color: var(--wp-ink);
        }
        .wp-picker-opt.is-picked {
          background: #EFE7DA;
        }

        .wp-split {
          display: grid;
          grid-template-columns: 0.96fr 1.04fr;
          gap: clamp(14px, 3vw, 36px);
          align-items: center;
        }
        .wp-exp-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        @media (max-width: 820px) {
          .wp-split {
            grid-template-columns: minmax(0, 1fr);
            align-items: start;
            gap: 10px;
          }
          .wp-exp-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 8px;
          }
        }
        @media (max-height: 730px) and (max-width: 820px) {
          .wp-page {
            padding: 50px 8px 8px;
          }
          .wp-sheet {
            padding: 12px 13px;
            border-radius: 20px;
          }
          .wp-page-h {
            font-size: clamp(1.52rem, 3.9vw, 2.4rem);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .wp-loader { display: none; }
          .wp-unfold-stage.is-folded { clip-path: none; transform: none; }
          .wp-room-stage, .wp-room-photo, .wp-reel-photo, .wp-quote-fade { animation: none; }
        }
      `}</style>

      {/* STAGE 1: Bespoke Canadian Spruce A-Frame & 4,500 ft Cloud Crest Preloader */}
      {stage !== "open" && (
        <div className={`wp-loader ${stage !== "loading" ? "is-done" : ""}`} aria-hidden="true">
          <div className="wp-loader-card">
            <svg width="96" height="78" viewBox="0 0 128 102" fill="none" style={{ margin: "0 auto" }}>
              <path
                d="M32 68L64 20L96 68H32Z"
                stroke="#F4EFE7"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path
                d="M46 68L64 38L82 68"
                stroke="rgba(200,149,90,0.65)"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <rect
                className="wp-glow-pulse"
                x="59"
                y="51"
                width="10"
                height="11"
                rx="1.5"
                fill="#C8955A"
              />
              <path
                className="wp-cloud-drift"
                d="M18 76C36 72 52 80 70 76C88 72 100 79 112 75"
                stroke="#C8955A"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M28 85C48 82 76 88 100 84"
                stroke="rgba(244,239,231,0.36)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>

            <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.45rem", marginTop: 8, letterSpacing: "-0.01em" }}>
              The Woodpecker Estate
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.56rem", letterSpacing: "0.16em", color: "#C8955A", marginTop: 4 }}>
              4,500 FT · MADIKERI, COORG
            </div>
            <div className="wp-progress-track">
              <div className="wp-progress-bar" />
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: Short Obsidian & Burnished Copper Dynamic Island */}
      <div className="wp-island-shell">
        <div className={`wp-island ${islandOpen ? "is-expanded" : ""}`} ref={islandRef}>
          <div
            className="wp-island-bar"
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
              <span className="wp-island-dot" />
              <span style={{ fontSize: "0.77rem", fontWeight: 600, letterSpacing: "0.01em", whiteSpace: "nowrap" }}>
                Woodpecker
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
                  background: "#C8955A",
                  color: "#140F0B",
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
            <div className="wp-island-drawer">
              <div className="wp-island-grid">
                {CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.num}
                    type="button"
                    className={`wp-island-jump ${activePage === idx ? "is-current" : ""}`}
                    onClick={() => jumpToPage(idx)}
                  >
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.63rem", color: "#C8955A" }}>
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
                    background: "#C8955A",
                    color: "#140F0B",
                    fontSize: "0.73rem",
                    fontWeight: 700,
                    textDecoration: "none"
                  }}
                >
                  <MessageCircle size={13} />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={ZOTEL_URL}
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
                    border: "1px solid rgba(244,239,231,0.22)",
                    color: "#F4EFE7",
                    fontSize: "0.72rem",
                    fontWeight: 500,
                    textDecoration: "none"
                  }}
                >
                  <span>Live Zotel</span>
                  <ArrowUpRight size={12} />
                </a>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.64rem", opacity: 0.68, padding: "2px 4px 0" }}>
                <Link href="/preview/woodpecker-estate/privacy" style={{ color: "#F4EFE7" }}>
                  Guest Policy
                </Link>
                <a
                  href={yashveerWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#C8955A", textDecoration: "none" }}
                >
                  by VISION Studios ↗
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* STAGE 3: 6-Page Architectural Folio */}
      <div
        className={`wp-unfold-stage ${
          stage === "loading"
            ? "is-folded"
            : stage === "unfolding"
            ? "is-unfolding"
            : "is-open"
        }`}
      >
        <div className="wp-deck">
          {/* ================= PAGE 01 / 06: FULL-BLEED MUSEUM ARRIVAL ================= */}
          <section
            className="wp-page wp-page-bleed"
            data-idx={0}
            ref={(el) => {
              pageRefs.current[0] = el;
            }}
          >
            <div className="wp-hero-bleed">
              <img
                src="/images/woodpecker-estate/timber-villa.webp"
                alt="The Woodpecker Estate — Canadian Timber Cabin in Misty Coorg Rainforest"
                fetchPriority="high"
                className="wp-hero-bg"
              />
              <div className="wp-hero-vignette" />

              <div style={{ position: "relative", zIndex: 2, maxWidth: 780 }}>
                <div className="wp-folio-kicker">
                  <span style={{ fontSize: "0.6rem", color: "rgba(244,239,231,0.7)" }}>01 / 06</span>
                  <span style={{ fontSize: "0.65rem", color: "#C8955A", fontWeight: 700 }}>
                    4,500 FT · MANDALPATTI RANGE, COORG
                  </span>
                </div>
                <h1
                  style={{
                    fontFamily: "var(--font-serif, 'Instrument Serif', Georgia, serif)",
                    fontWeight: 400,
                    fontSize: "clamp(2.25rem, 5.8vw, 4.4rem)",
                    lineHeight: 0.99,
                    letterSpacing: "-0.02em",
                    margin: "8px 0 0",
                    color: "#F4EFE7"
                  }}
                >
                  Canadian timber <em style={{ fontStyle: "italic", color: "#DFB07A" }}>above the clouds.</em>
                </h1>
              </div>

              <div style={{ position: "relative", zIndex: 2, maxWidth: 680, width: "100%", display: "grid", gap: 12 }}>
                <button
                  type="button"
                  onClick={() => jumpToPage(2)}
                  style={{
                    width: "100%",
                    appearance: "none",
                    border: "1px solid rgba(200,149,90,0.34)",
                    borderRadius: 18,
                    background: "rgba(18, 14, 11, 0.76)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    padding: "11px 15px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 10,
                    textAlign: "left",
                    color: "#F4EFE7",
                    cursor: "pointer"
                  }}
                >
                  <div key={REVIEWS[reviewIdx].by} className="wp-quote-fade" style={{ minWidth: 0 }}>
                    <div style={{ fontSize: "0.64rem", fontWeight: 700, letterSpacing: "0.09em", color: "#C8955A" }}>
                      4.4★ GOOGLE · 460 REVIEWS · {REVIEWS[reviewIdx].by.toUpperCase()}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "0.97rem",
                        lineHeight: 1.24,
                        color: "#F4EFE7",
                        marginTop: 3
                      }}
                    >
                      &ldquo;{REVIEWS[reviewIdx].short}&rdquo;
                    </div>
                  </div>
                  <ChevronRight size={15} style={{ flexShrink: 0, color: "#C8955A" }} />
                </button>

                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" className="wp-btn-copper" onClick={() => jumpToPage(1)}>
                      <span>Explore 7 Sanctuaries</span>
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
                        border: "1px solid rgba(244,239,231,0.32)",
                        background: "rgba(18,14,11,0.48)",
                        color: "#F4EFE7",
                        fontSize: "0.82rem",
                        fontWeight: 600,
                        textDecoration: "none",
                        whiteSpace: "nowrap"
                      }}
                    >
                      <span>WhatsApp Desk</span>
                    </a>
                  </div>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", letterSpacing: "0.09em", color: "rgba(244,239,231,0.78)" }}>
                    9-ACRE COFFEE WOODS · PRIVATE FALLS
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* ================= PAGE 02 / 06: THE 7 SANCTUARIES ================= */}
          <section
            className="wp-page"
            data-idx={1}
            ref={(el) => {
              pageRefs.current[1] = el;
            }}
          >
            <div className="wp-sheet">
              <div>
                <div className="wp-folio-kicker">
                  <span className="wp-kicker-num">02 / 06</span>
                  <span className="wp-kicker-label">ARCHITECTURAL SANCTUARIES</span>
                </div>
                <h2 className="wp-page-h">
                  Tree domes, stilted suites &amp; <em>spruce cabins.</em>
                </h2>

                <div className="wp-arch-rail" ref={railRef} role="tablist" aria-label="Select sanctuary">
                  {SANCTUARIES.map((u, i) => (
                    <button
                      key={u.id}
                      ref={(el) => {
                        tabBtnRefs.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={unitIdx === i}
                      className={`wp-arch-tab ${unitIdx === i ? "is-active" : ""}`}
                      onClick={() => selectUnit(i, false)}
                    >
                      <span className="wp-arch-num">{u.num}</span>
                      <span>{u.shortTab}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div
                key={activeUnit.id}
                className="wp-split wp-room-stage"
                style={{
                  background: "var(--wp-card)",
                  border: "1px solid var(--wp-line)",
                  borderRadius: 20,
                  padding: "clamp(12px, 2vw, 22px)"
                }}
              >
                <div style={{ position: "relative", borderRadius: 14, overflow: "hidden", height: "clamp(145px, 23svh, 280px)" }}>
                  <img
                    src={activeUnit.image}
                    alt={activeUnit.name}
                    loading="lazy"
                    decoding="async"
                    className="wp-room-photo"
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      background: "rgba(18,14,11,0.84)",
                      color: "#F4EFE7",
                      border: "1px solid rgba(200,149,90,0.35)",
                      fontSize: "0.64rem",
                      letterSpacing: "0.04em",
                      padding: "4px 10px",
                      borderRadius: 999
                    }}
                  >
                    {activeUnit.tag}
                  </span>
                </div>

                <div style={{ display: "grid", gap: 10 }}>
                  <div>
                    <div style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.4rem, 2.5vw, 1.95rem)", lineHeight: 1.08 }}>
                      {activeUnit.name}
                    </div>
                    <div style={{ fontSize: "0.77rem", color: "var(--wp-muted)", marginTop: 4 }}>
                      {activeUnit.spec}
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                    <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.92rem", lineHeight: 1.04, color: "var(--wp-cedar)" }}>
                      ₹{activeUnit.baseInr.toLocaleString("en-IN")}
                    </span>
                    <span style={{ fontSize: "0.74rem", color: "var(--wp-muted)" }}>
                      {activeUnit.extraAdultInr === 0
                        ? "/ night (flat 1–8 adults) · Breakfast"
                        : "/ night (2 adults) · Breakfast"}
                    </span>
                  </div>

                  <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" className="wp-btn-primary" style={{ flex: 1 }} onClick={() => jumpToPage(3)}>
                      <span>Reserve Sanctuary</span>
                    </button>
                    <button
                      type="button"
                      className="wp-btn-ghost"
                      style={{ width: 41, padding: 0 }}
                      onClick={() => selectUnit((unitIdx - 1 + SANCTUARIES.length) % SANCTUARIES.length)}
                      aria-label="Previous sanctuary"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="wp-btn-ghost"
                      style={{ width: 41, padding: 0 }}
                      onClick={() => selectUnit((unitIdx + 1) % SANCTUARIES.length)}
                      aria-label="Next sanctuary"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 03 / 06: GUEST VOICES & REAL WATERFALL REEL ================= */}
          <section
            className="wp-page"
            data-idx={2}
            ref={(el) => {
              pageRefs.current[2] = el;
            }}
          >
            <div className="wp-sheet wp-sheet-alt">
              <div>
                <div className="wp-folio-kicker">
                  <span className="wp-kicker-num">03 / 06</span>
                  <span className="wp-kicker-label">GUEST VOICES · 4.4★ (460 GOOGLE REVIEWS)</span>
                </div>
                <h2 className="wp-page-h">
                  For the traveller, <em>not the tourist.</em>
                </h2>
              </div>

              <div className="wp-split">
                <div
                  style={{
                    background: "var(--wp-card)",
                    border: "1px solid var(--wp-line)",
                    borderRadius: 20,
                    padding: "clamp(14px, 2.5vw, 26px)",
                    display: "grid",
                    gap: 10
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ color: "#9C6428", fontSize: "0.8rem", letterSpacing: "0.06em", fontWeight: 700 }}>
                      4.4★ GOOGLE · 4.58★ AIRBNB
                    </span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--wp-muted)" }}>
                      460 REVIEWS
                    </span>
                  </div>

                  <p
                    key={REVIEWS[reviewIdx].by}
                    className="wp-quote-fade"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(1.15rem, 2.05vw, 1.52rem)",
                      lineHeight: 1.28,
                      margin: 0,
                      color: "var(--wp-ink)"
                    }}
                  >
                    &ldquo;{REVIEWS[reviewIdx].text}&rdquo;
                  </p>

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 2 }}>
                    <div style={{ fontSize: "0.74rem", fontWeight: 600, color: "var(--wp-cedar)" }}>
                      {REVIEWS[reviewIdx].by}{" "}
                      <span style={{ fontWeight: 400, color: "var(--wp-muted)" }}>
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
                            background: idx === reviewIdx ? "var(--wp-cedar)" : "rgba(24,19,15,0.18)",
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
                    background: "#120E0B"
                  }}
                >
                  <img
                    key={activeReel.img}
                    src={activeReel.img}
                    alt={activeReel.caption}
                    loading="lazy"
                    decoding="async"
                    className="wp-reel-photo"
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
                      border: "1px solid rgba(200,149,90,0.34)",
                      background: "rgba(18,14,11,0.84)",
                      color: "#F4EFE7",
                      fontSize: "0.71rem",
                      fontWeight: 500,
                      cursor: "pointer"
                    }}
                  >
                    <span>{activeReel.caption}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.63rem", color: "#C8955A" }}>
                      0{reelIdx + 1} / 0{REEL_FRAMES.length}
                    </span>
                  </button>
                </div>
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 04 / 06: DIRECT RESERVATION + LIVE ZOTEL ================= */}
          <section
            className="wp-page"
            data-idx={3}
            ref={(el) => {
              pageRefs.current[3] = el;
            }}
          >
            <div className="wp-sheet">
              <div>
                <div className="wp-folio-kicker">
                  <span className="wp-kicker-num">04 / 06</span>
                  <span className="wp-kicker-label">PRIVATE RESERVATION</span>
                </div>
                <h2 className="wp-page-h">
                  Reserve directly <em>with the estate.</em>
                </h2>
              </div>

              <div className="wp-split">
                <div style={{ display: "grid", gap: 9 }}>
                  <div className="wp-picker-wrap" ref={pickerRef}>
                    <span style={{ display: "block", fontSize: "0.68rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--wp-muted)", marginBottom: 4 }}>
                      Sanctuary
                    </span>
                    <button
                      type="button"
                      className="wp-picker-trigger"
                      onClick={() => setPickerOpen((o) => !o)}
                      aria-expanded={pickerOpen}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--wp-ink)" }}>
                          {activeUnit.name}
                        </div>
                        <div style={{ fontSize: "0.72rem", color: "var(--wp-muted)", marginTop: 2 }}>
                          ₹{activeUnit.baseInr.toLocaleString("en-IN")} / night ·{" "}
                          {activeUnit.extraAdultInr === 0
                            ? "Flat 1–8 adults + kids"
                            : "2 adults (+₹1,800 3rd)"}
                        </div>
                      </div>
                      <ChevronDown
                        size={17}
                        style={{
                          flexShrink: 0,
                          color: "var(--wp-cedar)",
                          transform: pickerOpen ? "rotate(180deg)" : "none",
                          transition: "transform 0.2s ease"
                        }}
                      />
                    </button>

                    {pickerOpen && (
                      <div className="wp-picker-menu" role="listbox">
                        {SANCTUARIES.map((u, i) => (
                          <button
                            key={u.id}
                            type="button"
                            className={`wp-picker-opt ${i === unitIdx ? "is-picked" : ""}`}
                            onClick={() => selectUnit(i, false)}
                          >
                            <div>
                              <div style={{ fontSize: "0.81rem", fontWeight: 600, color: "var(--wp-ink)" }}>
                                {u.name}
                              </div>
                              <div style={{ fontSize: "0.68rem", color: "var(--wp-muted)" }}>
                                {u.extraAdultInr === 0
                                  ? "Flat 1–8 adults + kids · Breakfast"
                                  : "Base 2 adults (+₹1,800 3rd) · Breakfast"}
                              </div>
                            </div>
                            <strong style={{ fontSize: "0.81rem", color: "var(--wp-cedar)", whiteSpace: "nowrap" }}>
                              ₹{u.baseInr.toLocaleString("en-IN")}
                            </strong>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 10 }}>
                    <div>
                      <span style={{ display: "block", fontSize: "0.68rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--wp-muted)", marginBottom: 4 }}>
                        Nights
                      </span>
                      <div style={{ display: "flex", gap: 6 }}>
                        {[1, 2, 3, 4].map((n) => (
                          <button
                            key={n}
                            type="button"
                            className={`wp-pill-tab ${nights === n ? "is-active" : ""}`}
                            style={{ flex: 1, padding: "7px 0" }}
                            onClick={() => setNights(n)}
                          >
                            {n}N
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span style={{ display: "block", fontSize: "0.68rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--wp-muted)", marginBottom: 4 }}>
                        Adults
                      </span>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          background: "var(--wp-card)",
                          border: "1px solid var(--wp-line)",
                          borderRadius: 999,
                          padding: "3px 5px"
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => adjustAdults(-1)}
                          aria-label="Decrease adults"
                          style={{ width: 27, height: 27, borderRadius: 999, border: "none", background: "#ECE5DA", color: "var(--wp-ink)", cursor: "pointer", display: "grid", placeItems: "center" }}
                        >
                          <Minus size={13} />
                        </button>
                        <strong style={{ fontSize: "0.86rem", color: "var(--wp-ink)" }}>{adults}</strong>
                        <button
                          type="button"
                          onClick={() => adjustAdults(1)}
                          aria-label="Increase adults"
                          style={{ width: 27, height: 27, borderRadius: 999, border: "none", background: "#ECE5DA", color: "var(--wp-ink)", cursor: "pointer", display: "grid", placeItems: "center" }}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    background: "var(--wp-cedar)",
                    color: "#F4EFE7",
                    borderRadius: 20,
                    padding: "clamp(13px, 2.4vw, 24px)",
                    display: "grid",
                    gap: 9,
                    border: "1px solid rgba(200,149,90,0.3)"
                  }}
                >
                  <div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.11em", color: "#C8955A" }}>
                      DIRECT TARIFF · BED &amp; BREAKFAST
                    </div>
                    <div style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.92rem, 3.8vw, 2.7rem)", lineHeight: 1.04, marginTop: 3 }}>
                      ₹{totalBaseInr.toLocaleString("en-IN")}{" "}
                      <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-sans)", opacity: 0.72 }}>
                        + GST
                      </span>
                    </div>
                    <div style={{ fontSize: "0.72rem", opacity: 0.85, marginTop: 3 }}>
                      {nights}N · {adults} {adultWord}
                      {extraAdults > 0 ? " (+₹1,800 3rd adult)" : ""} · Breakfast &amp; Bella coffee
                    </div>
                    <div style={{ fontSize: "0.67rem", opacity: 0.7, marginTop: 3 }}>
                      Kids +₹750/N · Pure-Veg &amp; Kodava Menu · 1:15 PM ·{" "}
                      <Link href="/preview/woodpecker-estate/privacy" style={{ color: "#C8955A", textDecoration: "underline", whiteSpace: "nowrap" }}>
                        Stay Policy
                      </Link>
                    </div>
                  </div>

                  <div style={{ display: "grid", gap: 6 }}>
                    <a
                      href={calcWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="wp-btn-copper"
                      style={{ width: "100%", minHeight: 39 }}
                    >
                      <MessageCircle size={15} />
                      <span>WhatsApp Estate Desk</span>
                    </a>
                    <a
                      href={ZOTEL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 7,
                        minHeight: 37,
                        borderRadius: 999,
                        border: "1px solid rgba(244,239,231,0.24)",
                        color: "#F4EFE7",
                        textDecoration: "none",
                        fontSize: "0.76rem",
                        fontWeight: 500
                      }}
                    >
                      <Calendar size={13} />
                      <span>Instant Zotel Live Calendar</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 05 / 06: DAYLIGHT WILDERNESS ↔ CANDLELIGHT CABANA ================= */}
          <section
            className="wp-page"
            data-idx={4}
            ref={(el) => {
              pageRefs.current[4] = el;
            }}
          >
            <div className={`wp-sheet ${isCandlelight ? "wp-sheet-candle" : "wp-sheet-alt"}`}>
              <div>
                <div className="wp-folio-kicker">
                  <span className="wp-kicker-num">05 / 06</span>
                  <span className="wp-kicker-label">
                    {isCandlelight ? "STARLIT DINING & BONFIRE" : "9-ACRE COFFEE & SPICE WOODS"}
                  </span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8, marginTop: 4 }}>
                  <h2 className="wp-page-h">
                    {isCandlelight ? (
                      <>
                        Candlelit nights <em>in the woods.</em>
                      </>
                    ) : (
                      <>
                        Private falls &amp; <em>highland trails.</em>
                      </>
                    )}
                  </h2>
                  <div style={{ display: "flex", gap: 5, overflowX: "auto", scrollbarWidth: "none" }}>
                    <button
                      type="button"
                      className={`wp-pill-tab ${moodTab === "wilderness" ? "is-active" : ""}`}
                      onClick={() => setMoodTab("wilderness")}
                    >
                      Wilderness
                    </button>
                    <button
                      type="button"
                      className={`wp-pill-tab ${moodTab === "candlelight" ? "is-active" : ""}`}
                      onClick={() => setMoodTab("candlelight")}
                    >
                      Candlelit Dining
                    </button>
                    <button
                      type="button"
                      className={`wp-pill-tab ${moodTab === "madikeri" ? "is-active" : ""}`}
                      onClick={() => setMoodTab("madikeri")}
                    >
                      Madikeri
                    </button>
                  </div>
                </div>
              </div>

              <div className="wp-exp-grid">
                {(moodTab === "wilderness"
                  ? WILDERNESS_ITEMS
                  : moodTab === "candlelight"
                  ? CANDLELIGHT_ITEMS
                  : MADIKERI_ITEMS
                ).map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      style={{
                        background: isCandlelight ? "rgba(244,239,231,0.06)" : "var(--wp-card)",
                        border: isCandlelight ? "1px solid rgba(200,149,90,0.28)" : "1px solid var(--wp-line)",
                        borderRadius: 16,
                        padding: "10px 12px",
                        display: "flex",
                        alignItems: "center",
                        gap: 11,
                        transition: "background-color 0.35s ease, border-color 0.35s ease"
                      }}
                    >
                      <img
                        src={item.img}
                        alt={item.title}
                        width={50}
                        height={50}
                        loading="lazy"
                        decoding="async"
                        style={{ width: 50, height: 50, borderRadius: 11, objectFit: "cover", flexShrink: 0 }}
                      />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.84rem", fontWeight: 600 }}>
                          <Icon size={13} color={isCandlelight ? "#C8955A" : "#8C5B2B"} style={{ flexShrink: 0 }} />
                          <span>{item.title}</span>
                        </div>
                        <div
                          style={{
                            fontSize: "0.73rem",
                            color: isCandlelight ? "rgba(244,239,231,0.72)" : "var(--wp-muted)",
                            marginTop: 2
                          }}
                        >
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
            className="wp-page"
            data-idx={5}
            ref={(el) => {
              pageRefs.current[5] = el;
            }}
          >
            <div className="wp-sheet">
              <div>
                <div className="wp-folio-kicker">
                  <span className="wp-kicker-num">06 / 06</span>
                  <span className="wp-kicker-label">ESTATE CONCIERGE</span>
                </div>
                <h2 className="wp-page-h">
                  Galibeedu–Kaloor Road, <em>Madikeri.</em>
                </h2>
              </div>

              <div className="wp-split">
                <div style={{ display: "grid", gap: 6 }}>
                  {FAQS.map((f, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={f.q}
                        style={{
                          background: "var(--wp-card)",
                          border: "1px solid var(--wp-line)",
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
                            color: "var(--wp-ink)",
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
                          <p style={{ margin: "4px 0 0", fontSize: "0.73rem", color: "var(--wp-muted)", lineHeight: 1.36 }}>
                            {f.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div
                  style={{
                    background: "var(--wp-cedar)",
                    color: "#F4EFE7",
                    borderRadius: 20,
                    padding: "clamp(13px, 2.4vw, 24px)",
                    display: "grid",
                    gap: 9,
                    border: "1px solid rgba(200,149,90,0.3)"
                  }}
                >
                  <div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.11em", color: "#C8955A" }}>
                      CARETAKERS JASHIM &amp; ARMAN · ESTATE DESK
                    </div>
                    <p style={{ margin: "4px 0 0", fontSize: "0.75rem", opacity: 0.88, lineHeight: 1.38 }}>
                      Galibeedu–Kaloor Rd, Paati Bus Stop, Madikeri 571201 ·{" "}
                      <span style={{ color: "#DFB07A" }}>
                        Maps: Search &ldquo;Woodpecker Estate Madikeri&rdquo; (not WP Homestay)
                      </span>
                    </p>
                  </div>

                  <div style={{ display: "grid", gap: 6 }}>
                    <a
                      href={generalWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="wp-btn-copper"
                      style={{ width: "100%", minHeight: 38 }}
                    >
                      <MessageCircle size={14} />
                      <span>WhatsApp · +91 82176 70210</span>
                    </a>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }}>
                      <a
                        href={ZOTEL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 5,
                          minHeight: 35,
                          borderRadius: 999,
                          border: "1px solid rgba(244,239,231,0.22)",
                          color: "#F4EFE7",
                          textDecoration: "none",
                          fontSize: "0.74rem",
                          fontWeight: 500
                        }}
                      >
                        <Calendar size={12} />
                        <span>Zotel Rates</span>
                      </a>
                      <a
                        href="https://maps.google.com/?cid=13419078035284666501"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 5,
                          minHeight: 35,
                          borderRadius: 999,
                          border: "1px solid rgba(244,239,231,0.22)",
                          color: "#F4EFE7",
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
                        href="mailto:the.woodpecker.estate.coorg@gmail.com"
                        style={{
                          color: "#F4EFE7",
                          textDecoration: "none",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 5,
                          whiteSpace: "nowrap"
                        }}
                      >
                        <Mail size={11} />
                        <span>Email Estate Desk · WhatsApp Preferred</span>
                      </a>
                      <Link
                        href="/preview/woodpecker-estate/privacy"
                        style={{ color: "#C8955A", whiteSpace: "nowrap" }}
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
