"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Compass,
  Flame,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Sparkles,
  Train,
  Trees,
  Utensils,
  X
} from "lucide-react";

interface BungalowSpace {
  id: string;
  num: string;
  shortTab: string;
  tag: string;
  name: string;
  spec: string;
  image: string;
}

const DIRECT_BOOKING_URL =
  "https://www.fairyglen.co.in/eshb_accomodation/entire-bungalow-in-coonoor-india/";

const BUNGALOW_SPACES: BungalowSpace[] = [
  {
    id: "entire-bungalow",
    num: "01",
    shortTab: "Entire Bungalow",
    tag: "Exclusive 2BHK Colonial Buyout",
    name: "The 2-Bedroom Heritage Bungalow",
    spec: "Private Colonial Cottage & Manicured Nilgiri Lawns · Up to 4 Adults + 2 Kids",
    image: "/images/fairy-glen/hero-colonial-bungalow.webp"
  },
  {
    id: "master-suite",
    num: "02",
    shortTab: "Master Suite",
    tag: "Primary Heritage Bedroom",
    name: "The Master Colonial Suite",
    spec: "Solid-Wood King Bed · Five-Star Linens, Room Heater & En-Suite Bath",
    image: "/images/fairy-glen/master-colonial-suite.webp"
  },
  {
    id: "garden-bedroom",
    num: "03",
    shortTab: "Garden Suite",
    tag: "Second Private Bedroom",
    name: "The Garden-View Twin Suite",
    spec: "Twin / Double Beds · Hill-Facing Windows, Heater & En-Suite Bath",
    image: "/images/fairy-glen/garden-view-bedroom.webp"
  },
  {
    id: "hearth-salon",
    num: "04",
    shortTab: "Hearth & Salon",
    tag: "Private Living & Dining Parlor",
    name: "Colonial Hearth & Dining Salon",
    spec: "Heirloom Timber Furnishings · Reading Nook, Dining Table & Kitchenette",
    image: "/images/fairy-glen/colonial-living-hearth.webp"
  },
  {
    id: "spring-glen-lawns",
    num: "05",
    shortTab: "Verandah & Lawns",
    tag: "Spring Glen · Hatherly Road",
    name: "Sun Terrace & Nilgiri Gardens",
    spec: "Sprawling Flower-Lined Lawns · Garden Swing, Pine Canopy & Misty Views",
    image: "/images/fairy-glen/garden-lawn-verandah.webp"
  }
];

const REEL_FRAMES = [
  {
    img: "/images/fairy-glen/nilgiri-estate-aerial.webp",
    caption: "Spring Glen Amidst Misty Nilgiri Shola Hills"
  },
  {
    img: "/images/fairy-glen/bungalow-garden-walkway.webp",
    caption: "Manicured Hatherly Road Colonial Grounds"
  },
  {
    img: "/images/fairy-glen/bungalow-dining-salon.webp",
    caption: "Private Family-Table Dining Salon"
  },
  {
    img: "/images/fairy-glen/colonial-reading-corner.webp",
    caption: "Heirloom Woodwork & Quiet Reading Corner"
  }
];

const DAY_EXPERIENCES = [
  {
    title: "Sprawling Nilgiri Lawns",
    sub: "Private flower gardens, swing & misty sun terrace",
    img: "/images/fairy-glen/garden-lawn-verandah.webp",
    icon: Trees
  },
  {
    title: "Continental Breakfast",
    sub: "Complimentary eggs to order, toast & Nilgiri tea",
    img: "/images/fairy-glen/heritage-lounge-dining.webp",
    icon: Coffee
  },
  {
    title: "8-Min Walk to Moddy's",
    sub: "Stroll to artisanal chocolaterie & Coonoor cafés",
    img: "/images/fairy-glen/bungalow-garden-walkway.webp",
    icon: Sparkles
  },
  {
    title: "Nilgiri Birdwatching",
    sub: "Verditer flycatchers & wood pigeons in the garden",
    img: "/images/fairy-glen/coonoor-tea-hills.webp",
    icon: Compass
  }
];

const HEARTH_DINING = [
  {
    title: "Chef Regina's Biryanis",
    sub: "Generational mutton & chicken biryani (24h notice)",
    img: "/images/fairy-glen/heirloom-kitchen-feast.webp",
    icon: Utensils
  },
  {
    title: "Hearthside High-Living",
    sub: "Cosy room heating, board games & vintage salon",
    img: "/images/fairy-glen/colonial-living-hearth.webp",
    icon: Flame
  },
  {
    title: "Personalised Care",
    sub: "Dedicated Manager Nivas, Chef Regina & Fathima",
    img: "/images/fairy-glen/bungalow-dining-salon.webp",
    icon: Award
  },
  {
    title: "Heirloom Vegetarian Fare",
    sub: "Fresh home curries, kebabs & house garam masalas",
    img: "/images/fairy-glen/colonial-reading-corner.webp",
    icon: Sparkles
  }
];

const COONOOR_TRAILS = [
  {
    title: "UNESCO Toy Train Station",
    sub: "1.5 km · Scenic heritage railway to Ooty",
    img: "",
    icon: Train
  },
  {
    title: "Sim's Park Botanical Ravine",
    sub: "2.5 km · 1874 heritage 12-hectare garden",
    img: "",
    icon: Trees
  },
  {
    title: "Highfield Tea Estate",
    sub: "3.5 km · Rolling Nilgiri tea slopes & tasting",
    img: "",
    icon: Coffee
  },
  {
    title: "Lamb's Rock & Dolphin's Nose",
    sub: "9–12 km · Dramatic ghat & Catherine Falls vistas",
    img: "",
    icon: Compass
  }
];

const FAQS = [
  {
    q: "Complimentary breakfast & Chef Regina's meals",
    a: "Daily continental breakfast is included. Generational home-cooked lunches & dinners (signature biryanis, kebabs & vegetarian curries) are prepared fresh with 24-hour advance notice."
  },
  {
    q: "Check-in 12:00 PM & 7-day 100% full refund",
    a: "Check-in 12:00 PM · Check-out 12:00 PM. 100% full refund on cancellations 7+ days prior (50% refund 3–6 days prior). Extra bed ₹500/night; crib free (0–1 yr)."
  },
  {
    q: "Exclusive privacy, 10/10 WiFi, heaters & parking",
    a: "Always booked as one private 2BHK bungalow (never shared). Includes room heaters, 10/10 high-speed WiFi, kitchenette, gated parking & 24/7 CCTV. No pets or indoor smoking."
  }
];

const REVIEWS = [
  {
    by: "Vaishnavi Nayel Talawadekar",
    role: "5.0★ Google · Travellers' Choice",
    short: "Five-star linens, enchanting colonial heritage & heartwarming care from Uzma, Nivas, Regina & Fathima.",
    text: "Spotless, enchanting colonial architecture with five-star bedding. Host Uzma was ever responsive, and Nivas, Chef Regina, and Fathima gave us the most heartwarming home-cooked stay."
  },
  {
    by: "Joel Durairaj",
    role: "5.0★ Family Stay",
    short: "Warmth no hotel can replicate — sprawling gardens for kids & outstanding home-cooked biryani.",
    text: "A warmth no hotel can replicate. The two-bedroom setup and sprawling garden were ideal for our kids, and Regina's chicken biryani and pepper chicken were outstanding."
  },
  {
    by: "Animesh",
    role: "10/10 Verified Stay",
    short: "8-min walk to Moddy's, huge private garden & delicious custom meals.",
    text: "8 minutes' walk to Moddy's with a huge private garden and terrace views. Nivas, Regina, and Fathima accommodated every food preference effortlessly."
  },
  {
    by: "Matthew",
    role: "10/10 Group Stay · Australia",
    short: "Mist rolling over the tea fields & delicious home-cooked meals in total peace.",
    text: "Our group of five loved Fairy Glen from the moment we arrived — waking up to mist over the Nilgiris and enjoying delicious home-cooked meals in complete serenity."
  }
];

const CHAPTERS = [
  { num: "01", title: "Bungalow" },
  { num: "02", title: "Spaces" },
  { num: "03", title: "Guest Voices" },
  { num: "04", title: "Reserve" },
  { num: "05", title: "Coonoor Life" },
  { num: "06", title: "Concierge" }
];

export function FairyGlenCoonoor() {
  const [stage, setStage] = useState<"loading" | "unfolding" | "open">("loading");
  const [activePage, setActivePage] = useState<number>(0);
  const [islandOpen, setIslandOpen] = useState<boolean>(false);

  const [spaceIdx, setSpaceIdx] = useState<number>(0);
  const [nights, setNights] = useState<number>(2);
  const [adults, setAdults] = useState<number>(4);
  const [extraBeds, setExtraBeds] = useState<number>(0);

  const [moodTab, setMoodTab] = useState<"gardens" | "hearth" | "coonoor">("gardens");
  const [reviewIdx, setReviewIdx] = useState<number>(0);
  const [reelIdx, setReelIdx] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const pageRefs = useRef<(HTMLElement | null)[]>([]);
  const railRef = useRef<HTMLDivElement | null>(null);
  const tabBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const islandRef = useRef<HTMLDivElement | null>(null);

  const activeSpace = BUNGALOW_SPACES[spaceIdx] ?? BUNGALOW_SPACES[0];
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
    }, 4400);
    return () => window.clearInterval(iv);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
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

  const selectSpace = (idx: number) => {
    setSpaceIdx(idx);
    const rail = railRef.current;
    const btn = tabBtnRefs.current[idx];
    if (rail && btn) {
      const targetLeft = btn.offsetLeft - rail.clientWidth / 2 + btn.offsetWidth / 2;
      rail.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  };

  const baseBungalowInr = 15500;
  const nightlyInr = baseBungalowInr + extraBeds * 500;
  const totalInr = nightlyInr * nights;
  const adultWord = adults === 1 ? "adult" : "adults";

  const generalWaHref =
    "https://wa.me/919845169609?text=" +
    encodeURIComponent(
      "Hello Fairy Glen Desk, inquiring about dates for the 2-Bedroom Colonial Bungalow in Coonoor."
    );

  const calcWaMessage = [
    `Hello Fairy Glen Desk,`,
    `Requesting direct availability for Fairy Glen (Spring Glen, Hatherly Road, Coonoor):`,
    `• Buyout: Entire 2-Bedroom Colonial Bungalow`,
    `• Stay: ${nights} ${nights === 1 ? "Night" : "Nights"} · ${adults} ${adults === 1 ? "Adult" : "Adults"}${extraBeds > 0 ? ` (+${extraBeds} extra bed)` : ""}`,
    `• Published Tariff: ₹${totalInr.toLocaleString("en-IN")} (Incl. taxes & continental breakfast)`
  ].join("\n");

  const calcWaHref = `https://wa.me/919845169609?text=${encodeURIComponent(calcWaMessage)}`;

  const yashveerWaHref =
    "https://wa.me/917398201362?text=" +
    encodeURIComponent(
      "Hi Yashveer, loved the Fairy Glen Coonoor bespoke preview — let's connect!"
    );

  const isHearth = moodTab === "hearth";

  return (
    <div className="fg-shell">
      <style>{`
        html:has(.fg-shell) {
          scroll-snap-type: y mandatory;
          scrollbar-width: none;
          background: #0F1914;
        }
        html:has(.fg-shell)::-webkit-scrollbar {
          display: none;
        }
        .fg-shell {
          --fg-pine: #14241C;
          --fg-obsidian: #0F1914;
          --fg-sage: #2A4738;
          --fg-brass: #C9A461;
          --fg-parchment: #F7F4EC;
          --fg-linen: #EDE8DC;
          --fg-card: #FCFBF8;
          --fg-ink: #15201A;
          --fg-muted: #5B675F;
          --fg-line: rgba(20, 36, 28, 0.12);
          position: relative;
          width: 100%;
          min-height: 100svh;
          background: var(--fg-obsidian);
          color: var(--fg-ink);
          line-height: 1.38;
          font-family: var(--font-sans, 'Plus Jakarta Sans', system-ui, sans-serif);
        }

        /* 1. Bespoke Nilgiri Colonial Gable & Pine Crest Preloader */
        .fg-loader {
          position: fixed;
          inset: 0;
          z-index: 200;
          background: #0F1914;
          color: #F7F4EC;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 24px;
          transition: opacity 0.36s ease;
        }
        .fg-loader.is-done {
          opacity: 0;
          pointer-events: none;
        }
        .fg-loader-card {
          width: min(296px, 84vw);
          padding: 28px 22px 24px;
          border-radius: 22px;
          background: #15241C;
          border: 1px solid rgba(201, 164, 97, 0.32);
          text-align: center;
        }
        .fg-hearth-glow {
          animation: fgHearthPulse 1.15s ease-in-out infinite alternate;
        }
        @keyframes fgHearthPulse {
          from { opacity: 0.45; }
          to { opacity: 1; }
        }
        .fg-progress-track {
          width: 100%;
          height: 2px;
          border-radius: 999px;
          background: rgba(247, 244, 236, 0.12);
          overflow: hidden;
          margin-top: 18px;
        }
        .fg-progress-bar {
          height: 100%;
          width: 100%;
          background: var(--fg-brass);
          transform-origin: left center;
          animation: fgFillProgress 0.84s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes fgFillProgress {
          from { transform: scaleX(0.06); }
          to { transform: scaleX(1); }
        }

        /* 2. Center-Aperture Unfold */
        .fg-unfold-stage { width: 100%; }
        .fg-unfold-stage.is-folded {
          height: 100svh;
          overflow: hidden;
          clip-path: inset(26% 32% 26% 32% round 24px);
          transform: scale(0.95);
        }
        @media (max-width: 640px) {
          .fg-unfold-stage.is-folded {
            clip-path: inset(24% 12% 24% 12% round 22px);
            transform: scale(0.95);
          }
        }
        .fg-unfold-stage.is-unfolding {
          height: 100svh;
          overflow: hidden;
          clip-path: inset(0% 0% 0% 0% round 0px);
          transform: scale(1);
          transition:
            clip-path 0.6s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .fg-unfold-stage.is-open {
          clip-path: none;
          transform: none;
        }

        /* 3. British Racing Pine & Brass Dynamic Island */
        .fg-island-shell {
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
        .fg-island {
          pointer-events: auto;
          background: rgba(15, 25, 20, 0.93);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          color: #F7F4EC;
          border: 1px solid rgba(201, 164, 97, 0.34);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.32);
          border-radius: 999px;
          width: fit-content;
          max-width: calc(100vw - 28px);
          overflow: hidden;
        }
        .fg-island.is-expanded {
          border-radius: 22px;
          width: min(324px, calc(100vw - 28px));
        }
        .fg-island-bar {
          min-height: 38px;
          padding: 4px 7px 4px 13px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          cursor: pointer;
          user-select: none;
        }
        .fg-island-dot {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: var(--fg-brass);
          flex-shrink: 0;
        }
        .fg-island-drawer {
          padding: 10px 12px 12px;
          border-top: 1px solid rgba(247, 244, 236, 0.09);
          display: grid;
          gap: 8px;
        }
        .fg-island-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 6px;
        }
        .fg-island-jump {
          appearance: none;
          border: 1px solid rgba(247, 244, 236, 0.1);
          background: rgba(247, 244, 236, 0.04);
          color: #F7F4EC;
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
        .fg-island-jump.is-current {
          background: rgba(201, 164, 97, 0.22);
          border-color: rgba(201, 164, 97, 0.56);
          color: #FFF;
        }

        /* 4. 100svh Colonial Bungalow Folio */
        .fg-deck { width: 100%; }
        .fg-page {
          position: relative;
          width: 100%;
          height: 100svh;
          min-height: 100svh;
          scroll-snap-align: start;
          padding: 54px clamp(10px, 2.4vw, 28px) 10px;
          box-sizing: border-box;
          display: flex;
        }
        .fg-page-bleed {
          padding: 0 !important;
          overflow: hidden;
        }
        .fg-hero-bleed {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 66px clamp(18px, 4.5vw, 56px) clamp(16px, 3vh, 32px);
          box-sizing: border-box;
          color: #F7F4EC;
          background: #0F1914;
        }
        .fg-hero-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 44%;
          z-index: 0;
        }
        .fg-hero-vignette {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            180deg,
            rgba(15, 25, 20, 0.74) 0%,
            rgba(15, 25, 20, 0.16) 44%,
            rgba(15, 25, 20, 0.88) 100%
          );
        }

        .fg-sheet {
          width: 100%;
          max-width: 1080px;
          height: 100%;
          margin: 0 auto;
          background: var(--fg-parchment);
          border: 1px solid rgba(201, 164, 97, 0.25);
          border-radius: 24px;
          padding: clamp(14px, 2.5vh, 32px) clamp(15px, 3.5vw, 42px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          box-sizing: border-box;
          transition: background-color 0.45s ease, color 0.45s ease, border-color 0.45s ease;
        }
        .fg-sheet-alt { background: var(--fg-linen); }
        .fg-sheet-hearth {
          background: #142019;
          color: #F7F4EC;
          border-color: rgba(201, 164, 97, 0.44);
        }

        .fg-folio-kicker {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 2px;
          font-family: var(--font-mono, monospace);
          text-transform: uppercase;
          letter-spacing: 0.13em;
        }
        .fg-kicker-num { font-size: 0.58rem; color: var(--fg-muted); font-weight: 500; }
        .fg-kicker-label { font-size: 0.64rem; color: var(--fg-sage); font-weight: 700; }
        .fg-sheet-hearth .fg-kicker-num { color: rgba(247, 244, 236, 0.6); }
        .fg-sheet-hearth .fg-kicker-label { color: var(--fg-brass); }

        .fg-page-h {
          font-family: var(--font-serif, 'Instrument Serif', Georgia, serif);
          font-weight: 400;
          font-size: clamp(1.75rem, 3.9vw, 3rem);
          line-height: 1.03;
          letter-spacing: -0.02em;
          margin: 4px 0 0;
          color: inherit;
        }
        .fg-page-h em { font-style: italic; color: var(--fg-sage); }
        .fg-sheet-hearth .fg-page-h em { color: var(--fg-brass); }

        .fg-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 41px;
          padding: 0 20px;
          border-radius: 999px;
          background: var(--fg-pine);
          color: #F7F4EC;
          font-weight: 600;
          font-size: 0.82rem;
          text-decoration: none;
          border: none;
          cursor: pointer;
          white-space: nowrap;
        }
        .fg-btn-brass {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 41px;
          padding: 0 20px;
          border-radius: 999px;
          background: var(--fg-brass);
          color: #131E18;
          font-weight: 700;
          font-size: 0.82rem;
          text-decoration: none;
          border: none;
          cursor: pointer;
          white-space: nowrap;
        }
        .fg-btn-ghost {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-height: 41px;
          padding: 0 17px;
          border-radius: 999px;
          background: transparent;
          color: var(--fg-ink);
          border: 1px solid rgba(20, 36, 28, 0.22);
          font-weight: 600;
          font-size: 0.82rem;
          text-decoration: none;
          cursor: pointer;
          white-space: nowrap;
        }

        .fg-lux-rail {
          position: relative;
          display: flex;
          align-items: center;
          gap: 4px;
          overflow-x: auto;
          scrollbar-width: none;
          margin-top: 8px;
          padding: 4px;
          border-radius: 999px;
          background: rgba(20, 36, 28, 0.06);
          border: 1px solid rgba(20, 36, 28, 0.09);
        }
        .fg-lux-rail::-webkit-scrollbar { display: none; }

        .fg-lux-tab {
          appearance: none;
          border: 1px solid transparent;
          background: transparent;
          color: var(--fg-muted);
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
        .fg-lux-tab:active { transform: scale(0.95); }
        .fg-lux-tab.is-active {
          background: var(--fg-pine);
          color: #F7F4EC;
          border-color: rgba(201, 164, 97, 0.45);
          box-shadow: 0 6px 16px rgba(15, 25, 20, 0.22);
        }
        .fg-lux-num {
          font-family: var(--font-mono, monospace);
          font-size: 0.63rem;
          color: var(--fg-sage);
          opacity: 0.85;
        }
        .fg-lux-tab.is-active .fg-lux-num { color: var(--fg-brass); opacity: 1; }

        .fg-room-stage { animation: fgSlideSettle 0.42s cubic-bezier(0.22, 1, 0.36, 1); }
        .fg-room-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          animation: fgPhotoZoom 0.52s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .fg-reel-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          animation: fgKenBurns 4.4s ease-out forwards;
        }
        @keyframes fgSlideSettle {
          from { opacity: 0.35; transform: translate3d(0, 6px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        @keyframes fgPhotoZoom {
          from { transform: scale(1.045); }
          to { transform: scale(1); }
        }
        @keyframes fgKenBurns {
          from { opacity: 0.55; transform: scale(1.06); }
          to { opacity: 1; transform: scale(1); }
        }
        .fg-quote-fade { animation: fgQuoteIn 0.38s ease; }
        @keyframes fgQuoteIn {
          from { opacity: 0.35; transform: translate3d(0, 4px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }

        .fg-pill-tab {
          appearance: none;
          border: 1px solid var(--fg-line);
          background: var(--fg-card);
          color: var(--fg-ink);
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .fg-pill-tab.is-active {
          background: var(--fg-pine);
          border-color: var(--fg-pine);
          color: #F7F4EC;
        }
        .fg-sheet-hearth .fg-pill-tab {
          background: rgba(247, 244, 236, 0.06);
          border-color: rgba(247, 244, 236, 0.16);
          color: rgba(247, 244, 236, 0.82);
        }
        .fg-sheet-hearth .fg-pill-tab.is-active {
          background: var(--fg-brass);
          border-color: var(--fg-brass);
          color: #131E18;
        }

        .fg-split {
          display: grid;
          grid-template-columns: 0.96fr 1.04fr;
          gap: clamp(14px, 3vw, 36px);
          align-items: center;
        }
        .fg-exp-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        @media (max-width: 820px) {
          .fg-split {
            grid-template-columns: minmax(0, 1fr);
            align-items: start;
            gap: 10px;
          }
          .fg-exp-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 8px;
          }
        }
        @media (max-height: 730px) and (max-width: 820px) {
          .fg-page { padding: 50px 8px 8px; }
          .fg-sheet { padding: 12px 13px; border-radius: 20px; }
          .fg-page-h { font-size: clamp(1.5rem, 3.9vw, 2.4rem); }
        }
        @media (prefers-reduced-motion: reduce) {
          .fg-loader { display: none; }
          .fg-unfold-stage.is-folded { clip-path: none; transform: none; }
          .fg-room-stage, .fg-room-photo, .fg-reel-photo, .fg-quote-fade { animation: none; }
        }
      `}</style>

      {/* STAGE 1: Colonial Bungalow Gable & Hearth Crest Preloader */}
      {stage !== "open" && (
        <div className={`fg-loader ${stage !== "loading" ? "is-done" : ""}`} aria-hidden="true">
          <div className="fg-loader-card">
            <svg width="96" height="78" viewBox="0 0 128 102" fill="none" style={{ margin: "0 auto" }}>
              {/* Colonial Chimney & Pitched Bungalow Gable */}
              <path d="M80 28V18H88V33" stroke="#C9A461" strokeWidth="1.9" strokeLinejoin="round" />
              <path
                d="M24 54L64 26L104 54H24Z"
                stroke="#F7F4EC"
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              <path
                d="M34 54V76H94V54M22 76H106"
                stroke="rgba(247,244,236,0.68)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Warm Colonial Hearth Window */}
              <rect className="fg-hearth-glow" x="58" y="60" width="12" height="12" rx="1.5" fill="#C9A461" />
            </svg>

            <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.48rem", marginTop: 8, letterSpacing: "-0.01em" }}>
              Fairy Glen
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.56rem", letterSpacing: "0.16em", color: "#C9A461", marginTop: 4 }}>
              SPRING GLEN · HATHERLY ROAD, COONOOR
            </div>
            <div className="fg-progress-track">
              <div className="fg-progress-bar" />
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: British Racing Pine & Brass Dynamic Island */}
      <div className="fg-island-shell">
        <div className={`fg-island ${islandOpen ? "is-expanded" : ""}`} ref={islandRef}>
          <div
            className="fg-island-bar"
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
              <span className="fg-island-dot" />
              <span style={{ fontSize: "0.77rem", fontWeight: 600, letterSpacing: "0.01em", whiteSpace: "nowrap" }}>
                Fairy Glen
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
                  background: "#C9A461",
                  color: "#131E18",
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
            <div className="fg-island-drawer">
              <div className="fg-island-grid">
                {CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.num}
                    type="button"
                    className={`fg-island-jump ${activePage === idx ? "is-current" : ""}`}
                    onClick={() => jumpToPage(idx)}
                  >
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.63rem", color: "#C9A461" }}>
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
                    background: "#C9A461",
                    color: "#131E18",
                    fontSize: "0.73rem",
                    fontWeight: 700,
                    textDecoration: "none"
                  }}
                >
                  <MessageCircle size={13} />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={DIRECT_BOOKING_URL}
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
                    border: "1px solid rgba(247,244,236,0.22)",
                    color: "#F7F4EC",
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
                <Link href="/preview/fairy-glen/privacy" style={{ color: "#F7F4EC" }}>
                  Guest Policy
                </Link>
                <a
                  href={yashveerWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#C9A461", textDecoration: "none" }}
                >
                  by VISION Studios ↗
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* STAGE 3: 6-Page Colonial Heritage Folio */}
      <div
        className={`fg-unfold-stage ${
          stage === "loading"
            ? "is-folded"
            : stage === "unfolding"
            ? "is-unfolding"
            : "is-open"
        }`}
      >
        <div className="fg-deck">
          {/* ================= PAGE 01 / 06: FULL-BLEED COLONIAL BUNGALOW ARRIVAL ================= */}
          <section
            className="fg-page fg-page-bleed"
            data-idx={0}
            ref={(el) => {
              pageRefs.current[0] = el;
            }}
          >
            <div className="fg-hero-bleed">
              <img
                src="/images/fairy-glen/hero-colonial-bungalow.webp"
                alt="Fairy Glen Coonoor — Luxury 2-Bedroom Colonial Bungalow on Hatherly Road"
                fetchPriority="high"
                className="fg-hero-bg"
              />
              <div className="fg-hero-vignette" />

              <div style={{ position: "relative", zIndex: 2, maxWidth: 780 }}>
                <div className="fg-folio-kicker">
                  <span style={{ fontSize: "0.6rem", color: "rgba(247,244,236,0.75)" }}>01 / 06</span>
                  <span style={{ fontSize: "0.65rem", color: "#C9A461", fontWeight: 700 }}>
                    SPRING GLEN · HATHERLY ROAD, COONOOR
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
                    color: "#F7F4EC"
                  }}
                >
                  Built with bricks, <em style={{ fontStyle: "italic", color: "#DEC082" }}>kept with memories.</em>
                </h1>
              </div>

              <div style={{ position: "relative", zIndex: 2, maxWidth: 680, width: "100%", display: "grid", gap: 12 }}>
                <button
                  type="button"
                  onClick={() => jumpToPage(2)}
                  style={{
                    width: "100%",
                    appearance: "none",
                    border: "1px solid rgba(201,164,97,0.38)",
                    borderRadius: 18,
                    background: "rgba(15, 25, 20, 0.78)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    padding: "11px 15px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 10,
                    textAlign: "left",
                    color: "#F7F4EC",
                    cursor: "pointer"
                  }}
                >
                  <div key={REVIEWS[reviewIdx].by} className="fg-quote-fade" style={{ minWidth: 0 }}>
                    <div style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.08em", color: "#C9A461" }}>
                      5.0★ GOOGLE · 9.8 BOOKING.COM · TRAVELLERS&rsquo; CHOICE
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "0.96rem",
                        lineHeight: 1.24,
                        color: "#F7F4EC",
                        marginTop: 3
                      }}
                    >
                      &ldquo;{REVIEWS[reviewIdx].short}&rdquo;
                    </div>
                  </div>
                  <ChevronRight size={15} style={{ flexShrink: 0, color: "#C9A461" }} />
                </button>

                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" className="fg-btn-brass" onClick={() => jumpToPage(1)}>
                      <span>Tour the Bungalow</span>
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
                        border: "1px solid rgba(247,244,236,0.34)",
                        background: "rgba(15,25,20,0.5)",
                        color: "#F7F4EC",
                        fontSize: "0.82rem",
                        fontWeight: 600,
                        textDecoration: "none",
                        whiteSpace: "nowrap"
                      }}
                    >
                      <span>Concierge</span>
                    </a>
                  </div>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.63rem", letterSpacing: "0.08em", color: "rgba(247,244,236,0.82)" }}>
                    EXCLUSIVE 2BHK COLONIAL BUYOUT
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* ================= PAGE 02 / 06: INSIDE THE 2BHK COLONIAL BUNGALOW ================= */}
          <section
            className="fg-page"
            data-idx={1}
            ref={(el) => {
              pageRefs.current[1] = el;
            }}
          >
            <div className="fg-sheet">
              <div>
                <div className="fg-folio-kicker">
                  <span className="fg-kicker-num">02 / 06</span>
                  <span className="fg-kicker-label">PRIVATE 2-BEDROOM HERITAGE COTTAGE</span>
                </div>
                <h2 className="fg-page-h">
                  One private bungalow, <em>never shared.</em>
                </h2>

                <div className="fg-lux-rail" ref={railRef} role="tablist" aria-label="Tour bungalow spaces">
                  {BUNGALOW_SPACES.map((sp, i) => (
                    <button
                      key={sp.id}
                      ref={(el) => {
                        tabBtnRefs.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={spaceIdx === i}
                      className={`fg-lux-tab ${spaceIdx === i ? "is-active" : ""}`}
                      onClick={() => selectSpace(i)}
                    >
                      <span className="fg-lux-num">{sp.num}</span>
                      <span>{sp.shortTab}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div
                key={activeSpace.id}
                className="fg-split fg-room-stage"
                style={{
                  background: "var(--fg-card)",
                  border: "1px solid var(--fg-line)",
                  borderRadius: 20,
                  padding: "clamp(12px, 2vw, 22px)"
                }}
              >
                <div style={{ position: "relative", borderRadius: 14, overflow: "hidden", height: "clamp(145px, 23svh, 280px)" }}>
                  <img
                    src={activeSpace.image}
                    alt={activeSpace.name}
                    loading="lazy"
                    decoding="async"
                    className="fg-room-photo"
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      background: "rgba(15,25,20,0.86)",
                      color: "#F7F4EC",
                      border: "1px solid rgba(201,164,97,0.36)",
                      fontSize: "0.64rem",
                      letterSpacing: "0.04em",
                      padding: "4px 10px",
                      borderRadius: 999
                    }}
                  >
                    {activeSpace.tag}
                  </span>
                </div>

                <div style={{ display: "grid", gap: 10 }}>
                  <div>
                    <div style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.4rem, 2.5vw, 1.95rem)", lineHeight: 1.08 }}>
                      {activeSpace.name}
                    </div>
                    <div style={{ fontSize: "0.77rem", color: "var(--fg-muted)", marginTop: 4 }}>
                      {activeSpace.spec}
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                    <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.92rem", lineHeight: 1.04, color: "var(--fg-pine)" }}>
                      ₹15,500
                    </span>
                    <span style={{ fontSize: "0.74rem", color: "var(--fg-muted)" }}>
                      / night · Entire bungalow · Incl. taxes &amp; breakfast
                    </span>
                  </div>

                  <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" className="fg-btn-primary" style={{ flex: 1 }} onClick={() => jumpToPage(3)}>
                      <span>Reserve Bungalow</span>
                    </button>
                    <button
                      type="button"
                      className="fg-btn-ghost"
                      style={{ width: 41, padding: 0 }}
                      onClick={() => selectSpace((spaceIdx - 1 + BUNGALOW_SPACES.length) % BUNGALOW_SPACES.length)}
                      aria-label="Previous space"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="fg-btn-ghost"
                      style={{ width: 41, padding: 0 }}
                      onClick={() => selectSpace((spaceIdx + 1) % BUNGALOW_SPACES.length)}
                      aria-label="Next space"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 03 / 06: 5.0★ GOOGLE & TRAVELLERS' CHOICE VOICES ================= */}
          <section
            className="fg-page"
            data-idx={2}
            ref={(el) => {
              pageRefs.current[2] = el;
            }}
          >
            <div className="fg-sheet fg-sheet-alt">
              <div>
                <div className="fg-folio-kicker">
                  <span className="fg-kicker-num">03 / 06</span>
                  <span className="fg-kicker-label">5.0★ GOOGLE (64) · 4.9★ TRIPADVISOR (315)</span>
                </div>
                <h2 className="fg-page-h">
                  Top 10% worldwide, <em>felt like home.</em>
                </h2>
              </div>

              <div className="fg-split">
                <div
                  style={{
                    background: "var(--fg-card)",
                    border: "1px solid var(--fg-line)",
                    borderRadius: 20,
                    padding: "clamp(14px, 2.5vw, 26px)",
                    display: "grid",
                    gap: 10
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ color: "#2A4738", fontSize: "0.78rem", letterSpacing: "0.05em", fontWeight: 700 }}>
                      TRAVELLERS&rsquo; CHOICE 2026 · 9.8/10 BOOKING.COM
                    </span>
                  </div>

                  <p
                    key={REVIEWS[reviewIdx].by}
                    className="fg-quote-fade"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(1.14rem, 2.05vw, 1.5rem)",
                      lineHeight: 1.28,
                      margin: 0,
                      color: "var(--fg-ink)"
                    }}
                  >
                    &ldquo;{REVIEWS[reviewIdx].text}&rdquo;
                  </p>

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 2 }}>
                    <div style={{ fontSize: "0.74rem", fontWeight: 600, color: "var(--fg-pine)" }}>
                      {REVIEWS[reviewIdx].by}{" "}
                      <span style={{ fontWeight: 400, color: "var(--fg-muted)" }}>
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
                            background: idx === reviewIdx ? "var(--fg-pine)" : "rgba(20,36,28,0.18)",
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
                    background: "#0F1914"
                  }}
                >
                  <img
                    key={activeReel.img}
                    src={activeReel.img}
                    alt={activeReel.caption}
                    loading="lazy"
                    decoding="async"
                    className="fg-reel-photo"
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
                      border: "1px solid rgba(201,164,97,0.36)",
                      background: "rgba(15,25,20,0.84)",
                      color: "#F7F4EC",
                      fontSize: "0.71rem",
                      fontWeight: 500,
                      cursor: "pointer"
                    }}
                  >
                    <span>{activeReel.caption}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.63rem", color: "#C9A461" }}>
                      0{reelIdx + 1} / 0{REEL_FRAMES.length}
                    </span>
                  </button>
                </div>
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 04 / 06: EXCLUSIVE BUNGALOW RESERVATION ================= */}
          <section
            className="fg-page"
            data-idx={3}
            ref={(el) => {
              pageRefs.current[3] = el;
            }}
          >
            <div className="fg-sheet">
              <div>
                <div className="fg-folio-kicker">
                  <span className="fg-kicker-num">04 / 06</span>
                  <span className="fg-kicker-label">PRIVATE BUNGALOW RESERVATION</span>
                </div>
                <h2 className="fg-page-h">
                  Reserve the entire <em>Coonoor cottage.</em>
                </h2>
              </div>

              <div className="fg-split">
                <div style={{ display: "grid", gap: 11 }}>
                  <div
                    style={{
                      background: "var(--fg-card)",
                      border: "1px solid var(--fg-line)",
                      borderRadius: 15,
                      padding: "10px 13px"
                    }}
                  >
                    <div style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--fg-ink)" }}>
                      Entire 2-Bedroom Colonial Bungalow
                    </div>
                    <div style={{ fontSize: "0.73rem", color: "var(--fg-muted)", marginTop: 2 }}>
                      1 King + 2 Twin/Double Beds · Private Lawns, Salon &amp; Dedicated Staff
                    </div>
                  </div>

                  <div>
                    <span style={{ display: "block", fontSize: "0.67rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--fg-muted)", marginBottom: 4 }}>
                      Nights
                    </span>
                    <div style={{ display: "flex", gap: 6 }}>
                      {[2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          className={`fg-pill-tab ${nights === n ? "is-active" : ""}`}
                          style={{ flex: 1, padding: "7px 0" }}
                          onClick={() => setNights(n)}
                        >
                          {n}N
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    <div>
                      <span style={{ display: "block", fontSize: "0.67rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--fg-muted)", marginBottom: 4 }}>
                        Adults (Max 4)
                      </span>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          background: "var(--fg-card)",
                          border: "1px solid var(--fg-line)",
                          borderRadius: 999,
                          padding: "3px 5px"
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => setAdults((a) => Math.max(1, a - 1))}
                          aria-label="Decrease adults"
                          style={{ width: 27, height: 27, borderRadius: 999, border: "none", background: "var(--fg-linen)", color: "var(--fg-ink)", cursor: "pointer", display: "grid", placeItems: "center" }}
                        >
                          <Minus size={13} />
                        </button>
                        <strong style={{ fontSize: "0.86rem", color: "var(--fg-ink)" }}>{adults}</strong>
                        <button
                          type="button"
                          onClick={() => setAdults((a) => Math.min(4, a + 1))}
                          aria-label="Increase adults"
                          style={{ width: 27, height: 27, borderRadius: 999, border: "none", background: "var(--fg-linen)", color: "var(--fg-ink)", cursor: "pointer", display: "grid", placeItems: "center" }}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>

                    <div>
                      <span style={{ display: "block", fontSize: "0.67rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--fg-muted)", marginBottom: 4 }}>
                        Extra Bed (+₹500)
                      </span>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          background: "var(--fg-card)",
                          border: "1px solid var(--fg-line)",
                          borderRadius: 999,
                          padding: "3px 5px"
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => setExtraBeds((b) => Math.max(0, b - 1))}
                          aria-label="Decrease extra beds"
                          style={{ width: 27, height: 27, borderRadius: 999, border: "none", background: "var(--fg-linen)", color: "var(--fg-ink)", cursor: "pointer", display: "grid", placeItems: "center" }}
                        >
                          <Minus size={13} />
                        </button>
                        <strong style={{ fontSize: "0.86rem", color: "var(--fg-ink)" }}>{extraBeds}</strong>
                        <button
                          type="button"
                          onClick={() => setExtraBeds((b) => Math.min(2, b + 1))}
                          aria-label="Increase extra beds"
                          style={{ width: 27, height: 27, borderRadius: 999, border: "none", background: "var(--fg-linen)", color: "var(--fg-ink)", cursor: "pointer", display: "grid", placeItems: "center" }}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    background: "var(--fg-pine)",
                    color: "#F7F4EC",
                    borderRadius: 20,
                    padding: "clamp(13px, 2.4vw, 24px)",
                    display: "grid",
                    gap: 9,
                    border: "1px solid rgba(201,164,97,0.34)"
                  }}
                >
                  <div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.11em", color: "#C9A461" }}>
                      PUBLISHED BUYOUT TARIFF · INCL. TAXES &amp; BREAKFAST
                    </div>
                    <div style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.92rem, 3.8vw, 2.7rem)", lineHeight: 1.04, marginTop: 3 }}>
                      ₹{totalInr.toLocaleString("en-IN")}
                    </div>
                    <div style={{ fontSize: "0.72rem", opacity: 0.86, marginTop: 3 }}>
                      {nights}N · {adults} {adultWord}
                      {extraBeds > 0 ? ` (+${extraBeds} extra bed)` : ""} · Continental breakfast &amp; private lawns
                    </div>
                    <div style={{ fontSize: "0.67rem", opacity: 0.74, marginTop: 3 }}>
                      7-Day 100% Refund · 12:00 PM Check-in · Baby Crib Free ·{" "}
                      <Link href="/preview/fairy-glen/privacy" style={{ color: "#C9A461", textDecoration: "underline", whiteSpace: "nowrap" }}>
                        Stay Policy
                      </Link>
                    </div>
                  </div>

                  <div style={{ display: "grid", gap: 6 }}>
                    <a
                      href={calcWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="fg-btn-brass"
                      style={{ width: "100%", minHeight: 39 }}
                    >
                      <MessageCircle size={15} />
                      <span>Inquire via WhatsApp</span>
                    </a>
                    <a
                      href={DIRECT_BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 7,
                        minHeight: 37,
                        borderRadius: 999,
                        border: "1px solid rgba(247,244,236,0.24)",
                        color: "#F7F4EC",
                        textDecoration: "none",
                        fontSize: "0.76rem",
                        fontWeight: 500
                      }}
                    >
                      <Calendar size={13} />
                      <span>Direct Bungalow Reservation</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 05 / 06: NILGIRI GARDENS ↔ HEARTHSIDE HEIRLOOM DINING ================= */}
          <section
            className="fg-page"
            data-idx={4}
            ref={(el) => {
              pageRefs.current[4] = el;
            }}
          >
            <div className={`fg-sheet ${isHearth ? "fg-sheet-hearth" : "fg-sheet-alt"}`}>
              <div>
                <div className="fg-folio-kicker">
                  <span className="fg-kicker-num">05 / 06</span>
                  <span className="fg-kicker-label">
                    {isHearth ? "HEIRLOOM FAMILY RECIPES & HEARTH" : "SPRING GLEN & THE NILGIRIS"}
                  </span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8, marginTop: 4 }}>
                  <h2 className="fg-page-h">
                    {isHearth ? (
                      <>
                        Heirloom feasts <em>by Chef Regina.</em>
                      </>
                    ) : (
                      <>
                        Misty lawns &amp; <em>Coonoor walks.</em>
                      </>
                    )}
                  </h2>
                  <div style={{ display: "flex", gap: 5, overflowX: "auto", scrollbarWidth: "none" }}>
                    <button
                      type="button"
                      className={`fg-pill-tab ${moodTab === "gardens" ? "is-active" : ""}`}
                      onClick={() => setMoodTab("gardens")}
                    >
                      Lawns &amp; Walks
                    </button>
                    <button
                      type="button"
                      className={`fg-pill-tab ${moodTab === "hearth" ? "is-active" : ""}`}
                      onClick={() => setMoodTab("hearth")}
                    >
                      Heirloom Dining
                    </button>
                    <button
                      type="button"
                      className={`fg-pill-tab ${moodTab === "coonoor" ? "is-active" : ""}`}
                      onClick={() => setMoodTab("coonoor")}
                    >
                      Coonoor
                    </button>
                  </div>
                </div>
              </div>

              <div className="fg-exp-grid">
                {(moodTab === "gardens"
                  ? DAY_EXPERIENCES
                  : moodTab === "hearth"
                  ? HEARTH_DINING
                  : COONOOR_TRAILS
                ).map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      style={{
                        background: isHearth ? "rgba(247,244,236,0.06)" : "var(--fg-card)",
                        border: isHearth ? "1px solid rgba(201,164,97,0.28)" : "1px solid var(--fg-line)",
                        borderRadius: 16,
                        padding: "10px 12px",
                        display: "flex",
                        alignItems: "center",
                        gap: 11,
                        transition: "background-color 0.35s ease, border-color 0.35s ease"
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
                            background: "rgba(42, 71, 56, 0.09)",
                            display: "grid",
                            placeItems: "center",
                            flexShrink: 0
                          }}
                        >
                          <Icon size={18} color="#2A4738" />
                        </div>
                      )}
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.84rem", fontWeight: 600 }}>
                          <Icon size={13} color={isHearth ? "#C9A461" : "#2A4738"} style={{ flexShrink: 0 }} />
                          <span>{item.title}</span>
                        </div>
                        <div
                          style={{
                            fontSize: "0.73rem",
                            color: isHearth ? "rgba(247,244,236,0.74)" : "var(--fg-muted)",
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
            className="fg-page"
            data-idx={5}
            ref={(el) => {
              pageRefs.current[5] = el;
            }}
          >
            <div className="fg-sheet">
              <div>
                <div className="fg-folio-kicker">
                  <span className="fg-kicker-num">06 / 06</span>
                  <span className="fg-kicker-label">BUNGALOW CONCIERGE</span>
                </div>
                <h2 className="fg-page-h">
                  56 Spring Glen, <em>Hatherly Road.</em>
                </h2>
              </div>

              <div className="fg-split">
                <div style={{ display: "grid", gap: 6 }}>
                  {FAQS.map((f, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={f.q}
                        style={{
                          background: "var(--fg-card)",
                          border: "1px solid var(--fg-line)",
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
                            color: "var(--fg-ink)",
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
                          <p style={{ margin: "4px 0 0", fontSize: "0.73rem", color: "var(--fg-muted)", lineHeight: 1.36 }}>
                            {f.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div
                  style={{
                    background: "var(--fg-pine)",
                    color: "#F7F4EC",
                    borderRadius: 20,
                    padding: "clamp(13px, 2.4vw, 24px)",
                    display: "grid",
                    gap: 9,
                    border: "1px solid rgba(201,164,97,0.34)"
                  }}
                >
                  <div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.11em", color: "#C9A461" }}>
                      HOSTED BY ZAID SADIQ &amp; UZMA IRFAN · MANAGER NIVAS
                    </div>
                    <p style={{ margin: "4px 0 0", fontSize: "0.75rem", opacity: 0.9, lineHeight: 1.38 }}>
                      56, Spring Glen, Hatherly Road, Alwarpet, Coonoor, The Nilgiris,
                      Tamil Nadu 643101
                    </p>
                  </div>

                  <div style={{ display: "grid", gap: 6 }}>
                    <a
                      href={generalWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="fg-btn-brass"
                      style={{ width: "100%", minHeight: 38 }}
                    >
                      <MessageCircle size={14} />
                      <span>WhatsApp · +91 98451 69609</span>
                    </a>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }}>
                      <a
                        href="tel:+919845169609"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 5,
                          minHeight: 35,
                          borderRadius: 999,
                          border: "1px solid rgba(247,244,236,0.22)",
                          color: "#F7F4EC",
                          textDecoration: "none",
                          fontSize: "0.74rem",
                          fontWeight: 500
                        }}
                      >
                        <Phone size={12} />
                        <span>Call Desk</span>
                      </a>
                      <a
                        href="https://www.google.com/maps?cid=1159979098116623925"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 5,
                          minHeight: 35,
                          borderRadius: 999,
                          border: "1px solid rgba(247,244,236,0.22)",
                          color: "#F7F4EC",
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
                        href="mailto:uzma@prestigeconstructions.com"
                        style={{
                          color: "#F7F4EC",
                          textDecoration: "none",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 5,
                          whiteSpace: "nowrap"
                        }}
                      >
                        <Mail size={11} />
                        <span>Email Host Desk</span>
                      </a>
                      <Link
                        href="/preview/fairy-glen/privacy"
                        style={{ color: "#C9A461", whiteSpace: "nowrap" }}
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
