"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Bike,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Sparkles,
  Trees,
  Utensils,
  Waves,
  X
} from "lucide-react";

interface WaterfrontStay {
  id: string;
  num: string;
  shortTab: string;
  tag: string;
  name: string;
  spec: string;
  pricingMode: "per_guest" | "whole_villa";
  minGuests: number;
  maxGuests: number;
  defaultGuests: number;
  directInr: number;
  image: string;
}

const AIRBNB_URL = "https://www.airbnb.co.in/rooms/849166615897381688";

const STAYS: WaterfrontStay[] = [
  {
    id: "couple-room",
    num: "01",
    shortTab: "Couple Suite",
    tag: "2 Heritage Units · Lake & Estate View",
    name: "Four-Poster Couple Suite",
    spec: "Carved Four-Poster King Bed · Athangudi Tiles · 2 Adults",
    pricingMode: "per_guest",
    minGuests: 2,
    maxGuests: 4,
    defaultGuests: 2,
    directInr: 3000,
    image: "/images/susanj-villa/couple-four-poster-room.webp"
  },
  {
    id: "premium-room",
    num: "02",
    shortTab: "Premium Family",
    tag: "2 Spacious Units · Dressing Room",
    name: "Premium Lake & Garden Suite",
    spec: "Solid-Wood Double + Single Daybed · Pitched Timber Roof · 3–4 Guests",
    pricingMode: "per_guest",
    minGuests: 2,
    maxGuests: 8,
    defaultGuests: 3,
    directInr: 3000,
    image: "/images/susanj-villa/premium-family-room.webp"
  },
  {
    id: "loft-attic",
    num: "03",
    shortTab: "Attic Loft (10 Pax)",
    tag: "Double-Height Group Suite · 2 Baths",
    name: "Timber Mezzanine Loft Suite",
    spec: "Private Staircase · Upper Attic + Bunk & Double Beds · Up to 10 Guests",
    pricingMode: "per_guest",
    minGuests: 4,
    maxGuests: 10,
    defaultGuests: 6,
    directInr: 3000,
    image: "/images/susanj-villa/loft-attic-group-room.webp"
  },
  {
    id: "whole-villa",
    num: "04",
    shortTab: "Exclusive Villa (20+)",
    tag: "All 5 Suites · Private Lakefront Estate",
    name: "Exclusive Whole-Villa Buyout",
    spec: "5 Suites (6 Baths) · Glass Verandah, Lake & Bonfire · 20–22+ Guests",
    pricingMode: "whole_villa",
    minGuests: 16,
    maxGuests: 24,
    defaultGuests: 20,
    directInr: 3000,
    image: "/images/susanj-villa/villa-facade-daylight.webp"
  }
];

const REEL_FRAMES = [
  {
    img: "/images/susanj-villa/private-lake-sunrise.webp",
    caption: "Misty Sunrise Over Our Private Estate Lake"
  },
  {
    img: "/images/susanj-villa/glass-lounge-verandah.webp",
    caption: "Wrap-Around Glass Lounge & Timber Rafters"
  },
  {
    img: "/images/susanj-villa/koi-pond-cascade.webp",
    caption: "Rock-Garden Waterfall & Koi Pond"
  },
  {
    img: "/images/susanj-villa/lakeview-dining-pavilion.webp",
    caption: "Open-Air Waterfront Dining Pavilion"
  }
];

const LAKEFRONT_DAY = [
  {
    title: "Private Lake Boating",
    sub: "Pedal boats & fish feeding inside the estate",
    img: "/images/susanj-villa/lake-pedal-boating.webp",
    icon: Waves
  },
  {
    title: "Rock-Garden Waterfall",
    sub: "Boulder cascade & koi pond beside verandah",
    img: "/images/susanj-villa/rock-garden-waterfall.webp",
    icon: Sparkles
  },
  {
    title: "Fern Tunnel & Coffee Walk",
    sub: "Guided estate, tunnel & river bridge trail",
    img: "/images/susanj-villa/waterfront-lawn-panorama.webp",
    icon: Trees
  },
  {
    title: "Bykere Lanes Cycling",
    sub: "Estate bicycles, badminton, volleyball & games",
    img: "/images/susanj-villa/vintage-bicycle-lake-deck.webp",
    icon: Bike
  }
];

const LAKESIDE_EVENING = [
  {
    title: "Homegrown Malnad Kitchen",
    sub: "Fresh veg & non-veg meals + estate filter coffee",
    img: "/images/susanj-villa/lakeview-dining-pavilion.webp",
    icon: Utensils
  },
  {
    title: "Stone Bonfire Amphitheater",
    sub: "Curved masonry fire-pit under starry skies",
    img: "/images/susanj-villa/lakeside-bonfire-pit.webp",
    icon: Flame
  },
  {
    title: "Fairy-Lit Lake Gazebo",
    sub: "Vine-draped stone pergola beside the water",
    img: "/images/susanj-villa/fairy-lit-garden-gazebo.webp",
    icon: Sparkles
  },
  {
    title: "Glass Verandah Lounge",
    sub: "Woven pendant warmth & peaceful garden views",
    img: "/images/susanj-villa/glass-lounge-verandah.webp",
    icon: Compass
  }
];

const AROUND_SAKLESHPUR = [
  {
    title: "Sakleshpur & Manjarabad Fort",
    sub: "5–11 km · Tipu Sultan's 1792 star-shaped fort",
    img: "",
    icon: MapPin
  },
  {
    title: "Magajahalli (Abbi) Falls",
    sub: "28 km · Scenic Western Ghats waterfall",
    img: "",
    icon: Waves
  },
  {
    title: "Belur Temple & Yagachi",
    sub: "31–37 km · UNESCO Hoysala craft & water sports",
    img: "",
    icon: Compass
  },
  {
    title: "Shettihalli & Bisle Ghat",
    sub: "42–53 km · Floating church ruins & ghat vista",
    img: "",
    icon: Trees
  }
];

const FAQS = [
  {
    q: "All-meals Malnad kitchen & pre-orders",
    a: "Homestyle Malnad breakfast, lunch, evening snacks/estate coffee & dinner (veg & non-veg) cooked fresh. Extra starters available with advance notice."
  },
  {
    q: "Check-in 12:00 PM, kids (<5 free) & buyout",
    a: "Check-in 12:00 PM · Check-out 11:00 AM. Kids under 5 stay free (5–10 yrs 50%). Exclusive whole-villa access for groups of 20–22+ guests."
  },
  {
    q: "Private lake safety, 50 Mbps WiFi & parking",
    a: "Fenced private lake with supervised life-jacket pedal boating (no swimming). 50 Mbps WiFi, estate parking & two friendly resident dogs."
  }
];

const REVIEWS = [
  {
    by: "Hemant Agarwal",
    role: "Google Review · 5★",
    short: "Exceptional homemade food, Sindhura's lush gardens & a peaceful private lake.",
    text: "The food here was exceptional — fresh, homely, and delicious. Special mention to Sindhura's lush gardens and the peaceful private lake right on the property."
  },
  {
    by: "Priyanka Rawat",
    role: "Google Review · 5★",
    short: "Boating on the private lake, cycling scenic lanes & two adorable resident dogs.",
    text: "Boating on the property's private lake, cycling outside, walking the coffee trail, and delicious homemade food made it the exact peaceful getaway we wanted."
  },
  {
    by: "Prakhar Sharma",
    role: "Google Review · 5★",
    short: "Three delicious homemade meals a day, lakeside boating & morning walk with the host.",
    text: "Incredibly calm and relaxing — delicious homemade meals three times a day, relaxing lake boating, and a memorable morning plantation walk with the host."
  },
  {
    by: "Mounika Adepu",
    role: "Google Review · 5★",
    short: "Birdsong mornings, coffee estate walks, pedal boating & koi fish feeding.",
    text: "Peaceful mornings with birdsong, homemade food, evening coffee estate walks, a relaxing pedal-boat ride on the lake, and fish feeding."
  }
];

const CHAPTERS = [
  { num: "01", title: "Waterfront" },
  { num: "02", title: "Suites" },
  { num: "03", title: "Guest Voices" },
  { num: "04", title: "Reserve" },
  { num: "05", title: "Lake & Estate" },
  { num: "06", title: "Concierge" }
];

export function SusanjWaterfrontVilla() {
  const [stage, setStage] = useState<"loading" | "unfolding" | "open">("loading");
  const [activePage, setActivePage] = useState<number>(0);
  const [islandOpen, setIslandOpen] = useState<boolean>(false);

  const [stayIdx, setStayIdx] = useState<number>(0);
  const [pickerOpen, setPickerOpen] = useState<boolean>(false);
  const [nights, setNights] = useState<number>(2);
  const [roomGuests, setRoomGuests] = useState<number>(2);
  const [loftGuests, setLoftGuests] = useState<number>(6);
  const [villaGuests, setVillaGuests] = useState<number>(20);

  const [moodTab, setMoodTab] = useState<"day" | "evening" | "nearby">("day");
  const [reviewIdx, setReviewIdx] = useState<number>(0);
  const [reelIdx, setReelIdx] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const pageRefs = useRef<(HTMLElement | null)[]>([]);
  const railRef = useRef<HTMLDivElement | null>(null);
  const tabBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pickerRef = useRef<HTMLDivElement | null>(null);
  const islandRef = useRef<HTMLDivElement | null>(null);

  const activeStay = STAYS[stayIdx] ?? STAYS[0];
  const isWholeVilla = activeStay.pricingMode === "whole_villa";
  const isLoft = activeStay.id === "loft-attic";
  const rawGuests = isWholeVilla ? villaGuests : isLoft ? loftGuests : roomGuests;
  const guests = Math.min(activeStay.maxGuests, Math.max(activeStay.minGuests, rawGuests));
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

  const selectStay = (idx: number, goToReserve = false) => {
    setStayIdx(idx);
    setPickerOpen(false);
    const rail = railRef.current;
    const btn = tabBtnRefs.current[idx];
    if (rail && btn) {
      const targetLeft = btn.offsetLeft - rail.clientWidth / 2 + btn.offsetWidth / 2;
      rail.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
    if (goToReserve) jumpToPage(3);
  };

  const adjustGuests = (delta: number) => {
    const next = Math.min(activeStay.maxGuests, Math.max(activeStay.minGuests, guests + delta));
    if (isWholeVilla) {
      setVillaGuests(next);
    } else if (isLoft) {
      setLoftGuests(next);
    } else {
      setRoomGuests(next);
    }
  };

  const estTotalInr = activeStay.directInr * guests * nights;
  const guestWord = guests === 1 ? "adult" : "adults";

  const generalWaHref =
    "https://wa.me/919449285888?text=" +
    encodeURIComponent(
      "Hello Sindhura & Sachin, checking availability at Susanj Waterfront Villa, Sakleshpur."
    );

  const calcWaMessage = [
    `Hello Sindhura & Sachin,`,
    `Requesting direct availability at Susanj Waterfront Villa (Bykere, Sakleshpur):`,
    `• Stay: ${activeStay.name}`,
    `• Dates / Duration: ${nights} ${nights === 1 ? "Night" : "Nights"} · ${guests} ${guests === 1 ? "Adult" : "Adults"}`,
    isWholeVilla
      ? `• Inquiry: Requesting exclusive whole-villa all-meals group tariff`
      : `• Reference All-Meals Tariff: ~₹${estTotalInr.toLocaleString("en-IN")} (from ₹3,000/adult · please confirm seasonal quote)`
  ].join("\n");

  const calcWaHref = `https://wa.me/919449285888?text=${encodeURIComponent(calcWaMessage)}`;

  const yashveerWaHref =
    "https://wa.me/917398201362?text=" +
    encodeURIComponent(
      "Hi Yashveer, loved the Susanj Waterfront Villa preview — let's connect!"
    );

  const isEvening = moodTab === "evening";

  return (
    <div className="sv-shell">
      <style>{`
        html:has(.sv-shell) {
          scroll-snap-type: y mandatory;
          scrollbar-width: none;
          background: #0B1717;
        }
        html:has(.sv-shell)::-webkit-scrollbar {
          display: none;
        }
        .sv-shell {
          --sv-lake: #102524;
          --sv-obsidian: #0B1717;
          --sv-teal: #1E4946;
          --sv-brass: #CEAA6B;
          --sv-stone: #F3F5F2;
          --sv-stone-alt: #E8ECE7;
          --sv-card: #FAFBFA;
          --sv-ink: #11201F;
          --sv-muted: #556664;
          --sv-line: rgba(16, 37, 36, 0.12);
          position: relative;
          width: 100%;
          min-height: 100svh;
          background: var(--sv-obsidian);
          color: var(--sv-ink);
          line-height: 1.38;
          font-family: var(--font-sans, 'Plus Jakarta Sans', system-ui, sans-serif);
        }

        /* 1. Bespoke Glass Villa & Lake Ripple Preloader */
        .sv-loader {
          position: fixed;
          inset: 0;
          z-index: 200;
          background: #0B1717;
          color: #F3F5F2;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 24px;
          transition: opacity 0.36s ease;
        }
        .sv-loader.is-done {
          opacity: 0;
          pointer-events: none;
        }
        .sv-loader-card {
          width: min(296px, 84vw);
          padding: 28px 22px 24px;
          border-radius: 22px;
          background: #112322;
          border: 1px solid rgba(206, 170, 107, 0.3);
          text-align: center;
        }
        .sv-wave-glide {
          animation: svWaveSlide 1.25s ease-in-out infinite alternate;
        }
        @keyframes svWaveSlide {
          from { transform: translate3d(-4px, 0, 0); opacity: 0.5; }
          to { transform: translate3d(4px, 0, 0); opacity: 1; }
        }
        .sv-progress-track {
          width: 100%;
          height: 2px;
          border-radius: 999px;
          background: rgba(243, 245, 242, 0.12);
          overflow: hidden;
          margin-top: 18px;
        }
        .sv-progress-bar {
          height: 100%;
          width: 100%;
          background: var(--sv-brass);
          transform-origin: left center;
          animation: svFillProgress 0.84s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes svFillProgress {
          from { transform: scaleX(0.06); }
          to { transform: scaleX(1); }
        }

        /* 2. Center-Card Unfold */
        .sv-unfold-stage { width: 100%; }
        .sv-unfold-stage.is-folded {
          height: 100svh;
          overflow: hidden;
          clip-path: inset(26% 32% 26% 32% round 24px);
          transform: scale(0.95);
        }
        @media (max-width: 640px) {
          .sv-unfold-stage.is-folded {
            clip-path: inset(24% 12% 24% 12% round 22px);
            transform: scale(0.95);
          }
        }
        .sv-unfold-stage.is-unfolding {
          height: 100svh;
          overflow: hidden;
          clip-path: inset(0% 0% 0% 0% round 0px);
          transform: scale(1);
          transition:
            clip-path 0.6s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .sv-unfold-stage.is-open {
          clip-path: none;
          transform: none;
        }

        /* 3. Jewel-Like Lake Teal & Brass Dynamic Island */
        .sv-island-shell {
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
        .sv-island {
          pointer-events: auto;
          background: rgba(11, 23, 23, 0.93);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          color: #F3F5F2;
          border: 1px solid rgba(206, 170, 107, 0.32);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.32);
          border-radius: 999px;
          width: fit-content;
          max-width: calc(100vw - 28px);
          overflow: hidden;
        }
        .sv-island.is-expanded {
          border-radius: 22px;
          width: min(324px, calc(100vw - 28px));
        }
        .sv-island-bar {
          min-height: 38px;
          padding: 4px 7px 4px 13px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          cursor: pointer;
          user-select: none;
        }
        .sv-island-dot {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: var(--sv-brass);
          flex-shrink: 0;
        }
        .sv-island-drawer {
          padding: 10px 12px 12px;
          border-top: 1px solid rgba(243, 245, 242, 0.09);
          display: grid;
          gap: 8px;
        }
        .sv-island-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 6px;
        }
        .sv-island-jump {
          appearance: none;
          border: 1px solid rgba(243, 245, 242, 0.1);
          background: rgba(243, 245, 242, 0.04);
          color: #F3F5F2;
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
        .sv-island-jump.is-current {
          background: rgba(206, 170, 107, 0.22);
          border-color: rgba(206, 170, 107, 0.56);
          color: #FFF;
        }

        /* 4. 100svh Waterfront Folio Deck */
        .sv-deck { width: 100%; }
        .sv-page {
          position: relative;
          width: 100%;
          height: 100svh;
          min-height: 100svh;
          scroll-snap-align: start;
          padding: 54px clamp(10px, 2.4vw, 28px) 10px;
          box-sizing: border-box;
          display: flex;
        }
        .sv-page-bleed {
          padding: 0 !important;
          overflow: hidden;
        }
        .sv-hero-bleed {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 66px clamp(18px, 4.5vw, 56px) clamp(16px, 3vh, 32px);
          box-sizing: border-box;
          color: #F3F5F2;
          background: #0B1717;
        }
        .sv-hero-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 45%;
          z-index: 0;
        }
        .sv-hero-vignette {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            180deg,
            rgba(11, 23, 23, 0.74) 0%,
            rgba(11, 23, 23, 0.18) 44%,
            rgba(11, 23, 23, 0.88) 100%
          );
        }

        .sv-sheet {
          width: 100%;
          max-width: 1080px;
          height: 100%;
          margin: 0 auto;
          background: var(--sv-stone);
          border: 1px solid rgba(206, 170, 107, 0.24);
          border-radius: 24px;
          padding: clamp(14px, 2.5vh, 32px) clamp(15px, 3.5vw, 42px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          box-sizing: border-box;
          transition: background-color 0.45s ease, color 0.45s ease, border-color 0.45s ease;
        }
        .sv-sheet-alt { background: var(--sv-stone-alt); }
        .sv-sheet-evening {
          background: #0F201F;
          color: #F3F5F2;
          border-color: rgba(206, 170, 107, 0.44);
        }

        .sv-folio-kicker {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 2px;
          font-family: var(--font-mono, monospace);
          text-transform: uppercase;
          letter-spacing: 0.13em;
        }
        .sv-kicker-num { font-size: 0.58rem; color: var(--sv-muted); font-weight: 500; }
        .sv-kicker-label { font-size: 0.64rem; color: var(--sv-teal); font-weight: 700; }
        .sv-sheet-evening .sv-kicker-num { color: rgba(243, 245, 242, 0.6); }
        .sv-sheet-evening .sv-kicker-label { color: var(--sv-brass); }

        .sv-page-h {
          font-family: var(--font-serif, 'Instrument Serif', Georgia, serif);
          font-weight: 400;
          font-size: clamp(1.75rem, 3.9vw, 3rem);
          line-height: 1.03;
          letter-spacing: -0.02em;
          margin: 4px 0 0;
          color: inherit;
        }
        .sv-page-h em { font-style: italic; color: var(--sv-teal); }
        .sv-sheet-evening .sv-page-h em { color: var(--sv-brass); }

        .sv-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 41px;
          padding: 0 20px;
          border-radius: 999px;
          background: var(--sv-lake);
          color: #F3F5F2;
          font-weight: 600;
          font-size: 0.82rem;
          text-decoration: none;
          border: none;
          cursor: pointer;
          white-space: nowrap;
        }
        .sv-btn-brass {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 41px;
          padding: 0 20px;
          border-radius: 999px;
          background: var(--sv-brass);
          color: #0E1C1B;
          font-weight: 700;
          font-size: 0.82rem;
          text-decoration: none;
          border: none;
          cursor: pointer;
          white-space: nowrap;
        }
        .sv-btn-ghost {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-height: 41px;
          padding: 0 17px;
          border-radius: 999px;
          background: transparent;
          color: var(--sv-ink);
          border: 1px solid rgba(16, 37, 36, 0.22);
          font-weight: 600;
          font-size: 0.82rem;
          text-decoration: none;
          cursor: pointer;
          white-space: nowrap;
        }

        .sv-lux-rail {
          position: relative;
          display: flex;
          align-items: center;
          gap: 4px;
          overflow-x: auto;
          scrollbar-width: none;
          margin-top: 8px;
          padding: 4px;
          border-radius: 999px;
          background: rgba(16, 37, 36, 0.06);
          border: 1px solid rgba(16, 37, 36, 0.09);
        }
        .sv-lux-rail::-webkit-scrollbar { display: none; }

        .sv-lux-tab {
          appearance: none;
          border: 1px solid transparent;
          background: transparent;
          color: var(--sv-muted);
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
        .sv-lux-tab:active { transform: scale(0.95); }
        .sv-lux-tab.is-active {
          background: var(--sv-lake);
          color: #F3F5F2;
          border-color: rgba(206, 170, 107, 0.45);
          box-shadow: 0 6px 16px rgba(11, 23, 23, 0.22);
        }
        .sv-lux-num {
          font-family: var(--font-mono, monospace);
          font-size: 0.63rem;
          color: var(--sv-teal);
          opacity: 0.85;
        }
        .sv-lux-tab.is-active .sv-lux-num { color: var(--sv-brass); opacity: 1; }

        .sv-room-stage { animation: svSlideSettle 0.42s cubic-bezier(0.22, 1, 0.36, 1); }
        .sv-room-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          animation: svPhotoZoom 0.52s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .sv-reel-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          animation: svKenBurns 4.3s ease-out forwards;
        }
        @keyframes svSlideSettle {
          from { opacity: 0.35; transform: translate3d(0, 6px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        @keyframes svPhotoZoom {
          from { transform: scale(1.045); }
          to { transform: scale(1); }
        }
        @keyframes svKenBurns {
          from { opacity: 0.55; transform: scale(1.06); }
          to { opacity: 1; transform: scale(1); }
        }
        .sv-quote-fade { animation: svQuoteIn 0.38s ease; }
        @keyframes svQuoteIn {
          from { opacity: 0.35; transform: translate3d(0, 4px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }

        .sv-pill-tab {
          appearance: none;
          border: 1px solid var(--sv-line);
          background: var(--sv-card);
          color: var(--sv-ink);
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .sv-pill-tab.is-active {
          background: var(--sv-lake);
          border-color: var(--sv-lake);
          color: #F3F5F2;
        }
        .sv-sheet-evening .sv-pill-tab {
          background: rgba(243, 245, 242, 0.06);
          border-color: rgba(243, 245, 242, 0.16);
          color: rgba(243, 245, 242, 0.82);
        }
        .sv-sheet-evening .sv-pill-tab.is-active {
          background: var(--sv-brass);
          border-color: var(--sv-brass);
          color: #0E1C1B;
        }

        .sv-picker-wrap { position: relative; width: 100%; }
        .sv-picker-trigger {
          width: 100%;
          appearance: none;
          background: var(--sv-card);
          border: 1px solid rgba(16, 37, 36, 0.2);
          border-radius: 15px;
          padding: 8px 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          text-align: left;
          cursor: pointer;
          color: var(--sv-ink);
        }
        .sv-picker-menu {
          position: absolute;
          top: calc(100% + 5px);
          left: 0;
          right: 0;
          z-index: 70;
          background: #FFFFFF;
          border: 1px solid rgba(16, 37, 36, 0.16);
          border-radius: 16px;
          box-shadow: 0 18px 40px rgba(11, 23, 23, 0.22);
          padding: 5px;
        }
        .sv-picker-opt {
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
          color: var(--sv-ink);
        }
        .sv-picker-opt.is-picked { background: var(--sv-stone-alt); }

        .sv-split {
          display: grid;
          grid-template-columns: 0.96fr 1.04fr;
          gap: clamp(14px, 3vw, 36px);
          align-items: center;
        }
        .sv-exp-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        @media (max-width: 820px) {
          .sv-split {
            grid-template-columns: minmax(0, 1fr);
            align-items: start;
            gap: 10px;
          }
          .sv-exp-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 8px;
          }
        }
        @media (max-height: 730px) and (max-width: 820px) {
          .sv-page { padding: 50px 8px 8px; }
          .sv-sheet { padding: 12px 13px; border-radius: 20px; }
          .sv-page-h { font-size: clamp(1.5rem, 3.9vw, 2.4rem); }
        }
        @media (prefers-reduced-motion: reduce) {
          .sv-loader { display: none; }
          .sv-unfold-stage.is-folded { clip-path: none; transform: none; }
          .sv-room-stage, .sv-room-photo, .sv-reel-photo, .sv-quote-fade { animation: none; }
        }
      `}</style>

      {/* STAGE 1: Glass Villa & Private Lake Ripple Preloader */}
      {stage !== "open" && (
        <div className={`sv-loader ${stage !== "loading" ? "is-done" : ""}`} aria-hidden="true">
          <div className="sv-loader-card">
            <svg width="96" height="78" viewBox="0 0 128 102" fill="none" style={{ margin: "0 auto" }}>
              {/* Glass-Wrapped Mangalore-Tile Villa Roof */}
              <path
                d="M28 52L64 26L100 52H28Z"
                stroke="#F3F5F2"
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              <path
                d="M40 52V66H88V52"
                stroke="rgba(206,170,107,0.75)"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              {/* Private Lake Ripples */}
              <path
                className="sv-wave-glide"
                d="M18 76C34 72 50 80 66 76C82 72 96 80 110 76"
                stroke="#CEAA6B"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <path
                d="M28 85C46 82 74 88 98 84"
                stroke="rgba(243,245,242,0.42)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>

            <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.45rem", marginTop: 8, letterSpacing: "-0.01em" }}>
              Susanj Waterfront Villa
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", letterSpacing: "0.15em", color: "#CEAA6B", marginTop: 4 }}>
              PRIVATE LAKE &amp; COFFEE ESTATE · SAKLESHPUR
            </div>
            <div className="sv-progress-track">
              <div className="sv-progress-bar" />
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: Short Jewel-Like Dynamic Island */}
      <div className="sv-island-shell">
        <div className={`sv-island ${islandOpen ? "is-expanded" : ""}`} ref={islandRef}>
          <div
            className="sv-island-bar"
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
              <span className="sv-island-dot" />
              <span style={{ fontSize: "0.77rem", fontWeight: 600, letterSpacing: "0.01em", whiteSpace: "nowrap" }}>
                Susanj Villa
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
                  background: "#CEAA6B",
                  color: "#0E1C1B",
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
            <div className="sv-island-drawer">
              <div className="sv-island-grid">
                {CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.num}
                    type="button"
                    className={`sv-island-jump ${activePage === idx ? "is-current" : ""}`}
                    onClick={() => jumpToPage(idx)}
                  >
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.63rem", color: "#CEAA6B" }}>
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
                    background: "#CEAA6B",
                    color: "#0E1C1B",
                    fontSize: "0.73rem",
                    fontWeight: 700,
                    textDecoration: "none"
                  }}
                >
                  <MessageCircle size={13} />
                  <span>Hosts WhatsApp</span>
                </a>
                <a
                  href={AIRBNB_URL}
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
                    border: "1px solid rgba(243,245,242,0.22)",
                    color: "#F3F5F2",
                    fontSize: "0.72rem",
                    fontWeight: 500,
                    textDecoration: "none"
                  }}
                >
                  <span>Airbnb 5.0★</span>
                  <ArrowUpRight size={12} />
                </a>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.64rem", opacity: 0.7, padding: "2px 4px 0" }}>
                <Link href="/preview/susanj-villa/privacy" style={{ color: "#F3F5F2" }}>
                  Guest Policy
                </Link>
                <a
                  href={yashveerWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#CEAA6B", textDecoration: "none" }}
                >
                  by VISION Studios ↗
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* STAGE 3: 6-Page Waterfront Estate Folio */}
      <div
        className={`sv-unfold-stage ${
          stage === "loading"
            ? "is-folded"
            : stage === "unfolding"
            ? "is-unfolding"
            : "is-open"
        }`}
      >
        <div className="sv-deck">
          {/* ================= PAGE 01 / 06: FULL-BLEED TWILIGHT GLASS VILLA ARRIVAL ================= */}
          <section
            className="sv-page sv-page-bleed"
            data-idx={0}
            ref={(el) => {
              pageRefs.current[0] = el;
            }}
          >
            <div className="sv-hero-bleed">
              <img
                src="/images/susanj-villa/hero-villa-twilight.webp"
                alt="Susanj Waterfront Villa — Glass-Wrapped Lakefront Villa in Sakleshpur"
                fetchPriority="high"
                className="sv-hero-bg"
              />
              <div className="sv-hero-vignette" />

              <div style={{ position: "relative", zIndex: 2, maxWidth: 780 }}>
                <div className="sv-folio-kicker">
                  <span style={{ fontSize: "0.6rem", color: "rgba(243,245,242,0.74)" }}>01 / 06</span>
                  <span style={{ fontSize: "0.65rem", color: "#CEAA6B", fontWeight: 700 }}>
                    PRIVATE LAKE &amp; COFFEE ESTATE · SAKLESHPUR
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
                    color: "#F3F5F2"
                  }}
                >
                  A glass-wrapped villa <em style={{ fontStyle: "italic", color: "#E0BE80" }}>on its own lake.</em>
                </h1>
              </div>

              <div style={{ position: "relative", zIndex: 2, maxWidth: 680, width: "100%", display: "grid", gap: 12 }}>
                <button
                  type="button"
                  onClick={() => jumpToPage(2)}
                  style={{
                    width: "100%",
                    appearance: "none",
                    border: "1px solid rgba(206,170,107,0.36)",
                    borderRadius: 18,
                    background: "rgba(11, 23, 23, 0.78)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    padding: "11px 15px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 10,
                    textAlign: "left",
                    color: "#F3F5F2",
                    cursor: "pointer"
                  }}
                >
                  <div key={REVIEWS[reviewIdx].by} className="sv-quote-fade" style={{ minWidth: 0 }}>
                    <div style={{ fontSize: "0.63rem", fontWeight: 700, letterSpacing: "0.08em", color: "#CEAA6B" }}>
                      4.7★ GOOGLE (200 REVIEWS) · 5.0★ AIRBNB · {REVIEWS[reviewIdx].by.toUpperCase()}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "0.96rem",
                        lineHeight: 1.24,
                        color: "#F3F5F2",
                        marginTop: 3
                      }}
                    >
                      &ldquo;{REVIEWS[reviewIdx].short}&rdquo;
                    </div>
                  </div>
                  <ChevronRight size={15} style={{ flexShrink: 0, color: "#CEAA6B" }} />
                </button>

                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" className="sv-btn-brass" onClick={() => jumpToPage(1)}>
                      <span>Explore Suites</span>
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
                        border: "1px solid rgba(243,245,242,0.34)",
                        background: "rgba(11,23,23,0.5)",
                        color: "#F3F5F2",
                        fontSize: "0.82rem",
                        fontWeight: 600,
                        textDecoration: "none",
                        whiteSpace: "nowrap"
                      }}
                    >
                      <span>Sindhura &amp; Sachin</span>
                    </a>
                  </div>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.63rem", letterSpacing: "0.08em", color: "rgba(243,245,242,0.8)" }}>
                    PEDAL BOATING · KOI WATERFALL
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* ================= PAGE 02 / 06: SUITES, LOFT & WHOLE VILLA ================= */}
          <section
            className="sv-page"
            data-idx={1}
            ref={(el) => {
              pageRefs.current[1] = el;
            }}
          >
            <div className="sv-sheet">
              <div>
                <div className="sv-folio-kicker">
                  <span className="sv-kicker-num">02 / 06</span>
                  <span className="sv-kicker-label">5 LAKEFRONT SUITES (UP TO 22+ GUESTS)</span>
                </div>
                <h2 className="sv-page-h">
                  Four-poster suites, attic loft &amp; <em>whole villa.</em>
                </h2>

                <div className="sv-lux-rail" ref={railRef} role="tablist" aria-label="Select stay">
                  {STAYS.map((st, i) => (
                    <button
                      key={st.id}
                      ref={(el) => {
                        tabBtnRefs.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={stayIdx === i}
                      className={`sv-lux-tab ${stayIdx === i ? "is-active" : ""}`}
                      onClick={() => selectStay(i, false)}
                    >
                      <span className="sv-lux-num">{st.num}</span>
                      <span>{st.shortTab}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div
                key={activeStay.id}
                className="sv-split sv-room-stage"
                style={{
                  background: "var(--sv-card)",
                  border: "1px solid var(--sv-line)",
                  borderRadius: 20,
                  padding: "clamp(12px, 2vw, 22px)"
                }}
              >
                <div style={{ position: "relative", borderRadius: 14, overflow: "hidden", height: "clamp(145px, 23svh, 280px)" }}>
                  <img
                    src={activeStay.image}
                    alt={activeStay.name}
                    loading="lazy"
                    decoding="async"
                    className="sv-room-photo"
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      background: "rgba(11,23,23,0.84)",
                      color: "#F3F5F2",
                      border: "1px solid rgba(206,170,107,0.35)",
                      fontSize: "0.64rem",
                      letterSpacing: "0.04em",
                      padding: "4px 10px",
                      borderRadius: 999
                    }}
                  >
                    {activeStay.tag}
                  </span>
                </div>

                <div style={{ display: "grid", gap: 10 }}>
                  <div>
                    <div style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.4rem, 2.5vw, 1.95rem)", lineHeight: 1.08 }}>
                      {activeStay.name}
                    </div>
                    <div style={{ fontSize: "0.77rem", color: "var(--sv-muted)", marginTop: 4 }}>
                      {activeStay.spec}
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                    <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.92rem", lineHeight: 1.04, color: "var(--sv-lake)" }}>
                      {isWholeVilla ? "Group Buyout" : `From ₹${activeStay.directInr.toLocaleString("en-IN")}`}
                    </span>
                    <span style={{ fontSize: "0.74rem", color: "var(--sv-muted)" }}>
                      {isWholeVilla
                        ? "· Exclusive villa for 20–22+ guests"
                        : "/ adult · All Malnad meals & boating"}
                    </span>
                  </div>

                  <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" className="sv-btn-primary" style={{ flex: 1 }} onClick={() => jumpToPage(3)}>
                      <span>Reserve Stay</span>
                    </button>
                    <button
                      type="button"
                      className="sv-btn-ghost"
                      style={{ width: 41, padding: 0 }}
                      onClick={() => selectStay((stayIdx - 1 + STAYS.length) % STAYS.length)}
                      aria-label="Previous stay"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="sv-btn-ghost"
                      style={{ width: 41, padding: 0 }}
                      onClick={() => selectStay((stayIdx + 1) % STAYS.length)}
                      aria-label="Next stay"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 03 / 06: 4.7★ GUEST VOICES & LAKE REEL ================= */}
          <section
            className="sv-page"
            data-idx={2}
            ref={(el) => {
              pageRefs.current[2] = el;
            }}
          >
            <div className="sv-sheet sv-sheet-alt">
              <div>
                <div className="sv-folio-kicker">
                  <span className="sv-kicker-num">03 / 06</span>
                  <span className="sv-kicker-label">GUEST VOICES · 4.7★ (200 GOOGLE REVIEWS)</span>
                </div>
                <h2 className="sv-page-h">
                  Loved for <em>food, gardens &amp; lake calm.</em>
                </h2>
              </div>

              <div className="sv-split">
                <div
                  style={{
                    background: "var(--sv-card)",
                    border: "1px solid var(--sv-line)",
                    borderRadius: 20,
                    padding: "clamp(14px, 2.5vw, 26px)",
                    display: "grid",
                    gap: 10
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ color: "#1E4946", fontSize: "0.8rem", letterSpacing: "0.05em", fontWeight: 700 }}>
                      4.7★ GOOGLE · 5.0★ AIRBNB
                    </span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--sv-muted)" }}>
                      200 REVIEWS
                    </span>
                  </div>

                  <p
                    key={REVIEWS[reviewIdx].by}
                    className="sv-quote-fade"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(1.15rem, 2.05vw, 1.52rem)",
                      lineHeight: 1.28,
                      margin: 0,
                      color: "var(--sv-ink)"
                    }}
                  >
                    &ldquo;{REVIEWS[reviewIdx].text}&rdquo;
                  </p>

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 2 }}>
                    <div style={{ fontSize: "0.74rem", fontWeight: 600, color: "var(--sv-lake)" }}>
                      {REVIEWS[reviewIdx].by}{" "}
                      <span style={{ fontWeight: 400, color: "var(--sv-muted)" }}>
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
                            background: idx === reviewIdx ? "var(--sv-lake)" : "rgba(16,37,36,0.18)",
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
                    background: "#0B1717"
                  }}
                >
                  <img
                    key={activeReel.img}
                    src={activeReel.img}
                    alt={activeReel.caption}
                    loading="lazy"
                    decoding="async"
                    className="sv-reel-photo"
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
                      border: "1px solid rgba(206,170,107,0.34)",
                      background: "rgba(11,23,23,0.84)",
                      color: "#F3F5F2",
                      fontSize: "0.71rem",
                      fontWeight: 500,
                      cursor: "pointer"
                    }}
                  >
                    <span>{activeReel.caption}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.63rem", color: "#CEAA6B" }}>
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
            className="sv-page"
            data-idx={3}
            ref={(el) => {
              pageRefs.current[3] = el;
            }}
          >
            <div className="sv-sheet">
              <div>
                <div className="sv-folio-kicker">
                  <span className="sv-kicker-num">04 / 06</span>
                  <span className="sv-kicker-label">PRIVATE RESERVATION</span>
                </div>
                <h2 className="sv-page-h">
                  Book directly <em>with Sindhura &amp; Sachin.</em>
                </h2>
              </div>

              <div className="sv-split">
                <div style={{ display: "grid", gap: 9 }}>
                  <div className="sv-picker-wrap" ref={pickerRef}>
                    <span style={{ display: "block", fontSize: "0.67rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--sv-muted)", marginBottom: 4 }}>
                      Suite / Villa Option
                    </span>
                    <button
                      type="button"
                      className="sv-picker-trigger"
                      onClick={() => setPickerOpen((o) => !o)}
                      aria-expanded={pickerOpen}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: "0.87rem", fontWeight: 600, color: "var(--sv-ink)" }}>
                          {activeStay.name}
                        </div>
                        <div style={{ fontSize: "0.71rem", color: "var(--sv-muted)", marginTop: 2 }}>
                          {isWholeVilla
                            ? "Exclusive 5-suite lakefront buyout · 20–22+ guests"
                            : `From ₹${activeStay.directInr.toLocaleString("en-IN")} / adult · Up to ${activeStay.maxGuests} guests`}
                        </div>
                      </div>
                      <ChevronDown
                        size={17}
                        style={{
                          flexShrink: 0,
                          color: "var(--sv-lake)",
                          transform: pickerOpen ? "rotate(180deg)" : "none",
                          transition: "transform 0.2s ease"
                        }}
                      />
                    </button>

                    {pickerOpen && (
                      <div className="sv-picker-menu" role="listbox">
                        {STAYS.map((st, i) => (
                          <button
                            key={st.id}
                            type="button"
                            className={`sv-picker-opt ${i === stayIdx ? "is-picked" : ""}`}
                            onClick={() => selectStay(i, false)}
                          >
                            <div>
                              <div style={{ fontSize: "0.81rem", fontWeight: 600, color: "var(--sv-ink)" }}>
                                {st.name}
                              </div>
                              <div style={{ fontSize: "0.68rem", color: "var(--sv-muted)" }}>
                                {st.pricingMode === "whole_villa"
                                  ? "Exclusive whole-villa group stay"
                                  : `Up to ${st.maxGuests} guests · All meals & boating`}
                              </div>
                            </div>
                            <strong style={{ fontSize: "0.81rem", color: "var(--sv-lake)", whiteSpace: "nowrap" }}>
                              {st.pricingMode === "whole_villa" ? "Group" : `₹${st.directInr.toLocaleString("en-IN")}`}
                            </strong>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 10 }}>
                    <div>
                      <span style={{ display: "block", fontSize: "0.67rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--sv-muted)", marginBottom: 4 }}>
                        Nights
                      </span>
                      <div style={{ display: "flex", gap: 6 }}>
                        {[1, 2, 3, 4].map((n) => (
                          <button
                            key={n}
                            type="button"
                            className={`sv-pill-tab ${nights === n ? "is-active" : ""}`}
                            style={{ flex: 1, padding: "7px 0" }}
                            onClick={() => setNights(n)}
                          >
                            {n}N
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span style={{ display: "block", fontSize: "0.67rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--sv-muted)", marginBottom: 4 }}>
                        Adults
                      </span>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          background: "var(--sv-card)",
                          border: "1px solid var(--sv-line)",
                          borderRadius: 999,
                          padding: "3px 5px"
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => adjustGuests(-1)}
                          aria-label="Decrease adults"
                          style={{ width: 27, height: 27, borderRadius: 999, border: "none", background: "var(--sv-stone-alt)", color: "var(--sv-ink)", cursor: "pointer", display: "grid", placeItems: "center" }}
                        >
                          <Minus size={13} />
                        </button>
                        <strong style={{ fontSize: "0.86rem", color: "var(--sv-ink)" }}>{guests}</strong>
                        <button
                          type="button"
                          onClick={() => adjustGuests(1)}
                          aria-label="Increase adults"
                          style={{ width: 27, height: 27, borderRadius: 999, border: "none", background: "var(--sv-stone-alt)", color: "var(--sv-ink)", cursor: "pointer", display: "grid", placeItems: "center" }}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    background: "var(--sv-lake)",
                    color: "#F3F5F2",
                    borderRadius: 20,
                    padding: "clamp(13px, 2.4vw, 24px)",
                    display: "grid",
                    gap: 9,
                    border: "1px solid rgba(206,170,107,0.32)"
                  }}
                >
                  <div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.11em", color: "#CEAA6B" }}>
                      DIRECT WATERFRONT TARIFF · ALL MEALS &amp; BOATING
                    </div>
                    <div style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.92rem, 3.8vw, 2.7rem)", lineHeight: 1.04, marginTop: 3 }}>
                      {isWholeVilla ? "Custom Group Quote" : `From ₹${estTotalInr.toLocaleString("en-IN")}`}
                    </div>
                    <div style={{ fontSize: "0.72rem", opacity: 0.86, marginTop: 3 }}>
                      {nights}N · {guests} {guestWord} · Malnad B+L+D, pedal boating &amp; coffee walk
                    </div>
                    <div style={{ fontSize: "0.67rem", opacity: 0.74, marginTop: 3 }}>
                      Under 5 Free (5–10 yrs 50%) · 12:00 PM Check-in ·{" "}
                      <Link href="/preview/susanj-villa/privacy" style={{ color: "#CEAA6B", textDecoration: "underline", whiteSpace: "nowrap" }}>
                        Stay Policy
                      </Link>
                    </div>
                  </div>

                  <div style={{ display: "grid", gap: 6 }}>
                    <a
                      href={calcWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sv-btn-brass"
                      style={{ width: "100%", minHeight: 39 }}
                    >
                      <MessageCircle size={15} />
                      <span>WhatsApp Sindhura &amp; Sachin</span>
                    </a>
                    <a
                      href="tel:+919449285888"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 7,
                        minHeight: 37,
                        borderRadius: 999,
                        border: "1px solid rgba(243,245,242,0.24)",
                        color: "#F3F5F2",
                        textDecoration: "none",
                        fontSize: "0.76rem",
                        fontWeight: 500
                      }}
                    >
                      <Phone size={13} />
                      <span>Call +91 94492 85888</span>
                    </a>
                  </div>
                </div>
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 05 / 06: LAKEFRONT DAY ↔ FAIRY-LIT BONFIRE EVENING ================= */}
          <section
            className="sv-page"
            data-idx={4}
            ref={(el) => {
              pageRefs.current[4] = el;
            }}
          >
            <div className={`sv-sheet ${isEvening ? "sv-sheet-evening" : "sv-sheet-alt"}`}>
              <div>
                <div className="sv-folio-kicker">
                  <span className="sv-kicker-num">05 / 06</span>
                  <span className="sv-kicker-label">
                    {isEvening ? "FAIRY-LIT GAZEBO & STONE BONFIRE" : "PRIVATE LAKE & COFFEE PLANTATION"}
                  </span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8, marginTop: 4 }}>
                  <h2 className="sv-page-h">
                    {isEvening ? (
                      <>
                        Bonfire nights <em>by the water.</em>
                      </>
                    ) : (
                      <>
                        Pedal boats, koi falls &amp; <em>fern trails.</em>
                      </>
                    )}
                  </h2>
                  <div style={{ display: "flex", gap: 5, overflowX: "auto", scrollbarWidth: "none" }}>
                    <button
                      type="button"
                      className={`sv-pill-tab ${moodTab === "day" ? "is-active" : ""}`}
                      onClick={() => setMoodTab("day")}
                    >
                      Lake &amp; Estate
                    </button>
                    <button
                      type="button"
                      className={`sv-pill-tab ${moodTab === "evening" ? "is-active" : ""}`}
                      onClick={() => setMoodTab("evening")}
                    >
                      Lakeside Evening
                    </button>
                    <button
                      type="button"
                      className={`sv-pill-tab ${moodTab === "nearby" ? "is-active" : ""}`}
                      onClick={() => setMoodTab("nearby")}
                    >
                      Sakleshpur
                    </button>
                  </div>
                </div>
              </div>

              <div className="sv-exp-grid">
                {(moodTab === "day"
                  ? LAKEFRONT_DAY
                  : moodTab === "evening"
                  ? LAKESIDE_EVENING
                  : AROUND_SAKLESHPUR
                ).map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      style={{
                        background: isEvening ? "rgba(243,245,242,0.06)" : "var(--sv-card)",
                        border: isEvening ? "1px solid rgba(206,170,107,0.28)" : "1px solid var(--sv-line)",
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
                            background: "rgba(30, 73, 70, 0.09)",
                            display: "grid",
                            placeItems: "center",
                            flexShrink: 0
                          }}
                        >
                          <Icon size={18} color="#1E4946" />
                        </div>
                      )}
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.84rem", fontWeight: 600 }}>
                          <Icon size={13} color={isEvening ? "#CEAA6B" : "#1E4946"} style={{ flexShrink: 0 }} />
                          <span>{item.title}</span>
                        </div>
                        <div
                          style={{
                            fontSize: "0.73rem",
                            color: isEvening ? "rgba(243,245,242,0.72)" : "var(--sv-muted)",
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
            className="sv-page"
            data-idx={5}
            ref={(el) => {
              pageRefs.current[5] = el;
            }}
          >
            <div className="sv-sheet">
              <div>
                <div className="sv-folio-kicker">
                  <span className="sv-kicker-num">06 / 06</span>
                  <span className="sv-kicker-label">WATERFRONT CONCIERGE</span>
                </div>
                <h2 className="sv-page-h">
                  Bykere Road, <em>Sakleshpur.</em>
                </h2>
              </div>

              <div className="sv-split">
                <div style={{ display: "grid", gap: 6 }}>
                  {FAQS.map((f, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={f.q}
                        style={{
                          background: "var(--sv-card)",
                          border: "1px solid var(--sv-line)",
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
                            color: "var(--sv-ink)",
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
                          <p style={{ margin: "4px 0 0", fontSize: "0.73rem", color: "var(--sv-muted)", lineHeight: 1.36 }}>
                            {f.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div
                  style={{
                    background: "var(--sv-lake)",
                    color: "#F3F5F2",
                    borderRadius: 20,
                    padding: "clamp(13px, 2.4vw, 24px)",
                    display: "grid",
                    gap: 9,
                    border: "1px solid rgba(206,170,107,0.32)"
                  }}
                >
                  <div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.11em", color: "#CEAA6B" }}>
                      HOSTS SINDHURA &amp; SACHIN · BYKERE ESTATE
                    </div>
                    <p style={{ margin: "4px 0 0", fontSize: "0.75rem", opacity: 0.9, lineHeight: 1.38 }}>
                      Bykere Road, Near Gudde Basava, Sakleshpur, Hassan District 573134
                      (5 km from Sakleshpur town)
                    </p>
                  </div>

                  <div style={{ display: "grid", gap: 6 }}>
                    <a
                      href={generalWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sv-btn-brass"
                      style={{ width: "100%", minHeight: 38 }}
                    >
                      <MessageCircle size={14} />
                      <span>WhatsApp · +91 94492 85888</span>
                    </a>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }}>
                      <a
                        href="tel:+919448033858"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 5,
                          minHeight: 35,
                          borderRadius: 999,
                          border: "1px solid rgba(243,245,242,0.22)",
                          color: "#F3F5F2",
                          textDecoration: "none",
                          fontSize: "0.74rem",
                          fontWeight: 500
                        }}
                      >
                        <Phone size={12} />
                        <span>+91 94480 33858</span>
                      </a>
                      <a
                        href="https://www.google.com/maps?cid=15165954274123303751"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 5,
                          minHeight: 35,
                          borderRadius: 999,
                          border: "1px solid rgba(243,245,242,0.22)",
                          color: "#F3F5F2",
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
                        href="mailto:sindhurasachin@gmail.com"
                        style={{
                          color: "#F3F5F2",
                          textDecoration: "none",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 5,
                          whiteSpace: "nowrap"
                        }}
                      >
                        <Mail size={11} />
                        <span>sindhurasachin@gmail.com</span>
                      </a>
                      <Link
                        href="/preview/susanj-villa/privacy"
                        style={{ color: "#CEAA6B", whiteSpace: "nowrap" }}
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
