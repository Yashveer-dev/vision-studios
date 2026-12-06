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
  Flame,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Trees,
  Utensils,
  Waves,
  X
} from "lucide-react";

interface StayOption {
  id: string;
  num: string;
  shortTab: string;
  tag: string;
  name: string;
  spec: string;
  pricingMode: "per_guest" | "per_night";
  unitLabel: string;
  minGuests: number;
  maxGuests: number;
  defaultGuests: number;
  directInr: number;
  inclusionNote: string;
  image: string;
}

const STAYS: StayOption[] = [
  {
    id: "malnad-stay",
    num: "01",
    shortTab: "Malnad Stay",
    tag: "Signature Waterfall Package",
    name: "Estate Stay & Campfire Package",
    spec: "Cozy Bedroom · Coffee/Tea & Campfire · 2–16 Guests",
    pricingMode: "per_guest",
    unitLabel: "/ adult · night",
    minGuests: 2,
    maxGuests: 16,
    defaultGuests: 2,
    directInr: 999,
    inclusionNote: "Stay, coffee/tea, campfire & 24×7 power backup",
    image: "/images/adis-home/hero-house.webp"
  },
  {
    id: "all-meals",
    num: "02",
    shortTab: "All-Meals Plan",
    tag: "Full Malnad Culinary Stay",
    name: "Malnad All-Meals Homestay Plan",
    spec: "Pure-Veg & Malnad All Meals · Campfire · 2–16 Guests",
    pricingMode: "per_guest",
    unitLabel: "/ adult · night · all meals",
    minGuests: 2,
    maxGuests: 16,
    defaultGuests: 2,
    directInr: 1799,
    inclusionNote: "Home-cooked pure-veg & regional meals included",
    image: "/images/adis-home/coffee-cherries.webp"
  },
  {
    id: "couple-room",
    num: "03",
    shortTab: "Mountain Room",
    tag: "Private En-Suite Bedroom",
    name: "Private Mountain Double Room",
    spec: "Double Bed · Private En-Suite Bath · 1–4 Guests",
    pricingMode: "per_night",
    unitLabel: "/ room · night",
    minGuests: 1,
    maxGuests: 4,
    defaultGuests: 2,
    directInr: 2400,
    inclusionNote: "Private room tariff · Morning coffee & breakfast",
    image: "/images/adis-home/room-king.webp"
  },
  {
    id: "stream-villa",
    num: "04",
    shortTab: "2BHK Stream House",
    tag: "Family Wing & Veranda",
    name: "Two-Bedroom Stream Residence",
    spec: "2 Bedrooms · Living Hall & Veranda · 2–8 Guests",
    pricingMode: "per_night",
    unitLabel: "/ night · family wing",
    minGuests: 2,
    maxGuests: 8,
    defaultGuests: 4,
    directInr: 4900,
    inclusionNote: "Private 2BHK residence steps from estate stream",
    image: "/images/adis-home/living-parlor.webp"
  },
  {
    id: "entire-house",
    num: "05",
    shortTab: "Entire House",
    tag: "Private Group Buyout",
    name: "The Whole Malnad Estate House",
    spec: "All Bedrooms · Dining Hall & Terrace · 6–20 Guests",
    pricingMode: "per_night",
    unitLabel: "/ night · whole house",
    minGuests: 6,
    maxGuests: 20,
    defaultGuests: 10,
    directInr: 11500,
    inclusionNote: "Exclusive whole-house buyout for families & groups",
    image: "/images/adis-home/stone-portico.webp"
  }
];

const REEL_FRAMES = [
  {
    img: "/images/adis-home/soormane-falls.webp",
    caption: "Soormane Waterfalls · 3-Min Walk"
  },
  {
    img: "/images/adis-home/private-stream.webp",
    caption: "Private Natural Stream · Inside Estate"
  },
  {
    img: "/images/adis-home/misty-ghats.webp",
    caption: "Western Ghats Monsoon Canopy"
  },
  {
    img: "/images/adis-home/kyatanamakki-sunset.webp",
    caption: "Kyatanamakki Sunset Ridge · Kalasa"
  }
];

const ON_ESTATE = [
  {
    title: "Soormane Waterfalls",
    sub: "3-min walk · Supervise kids on wet rocks",
    img: "/images/adis-home/soormane-falls.webp",
    icon: Waves
  },
  {
    title: "Private Forest Stream",
    sub: "Clear brook inside the estate",
    img: "/images/adis-home/private-stream.webp",
    icon: Trees
  },
  {
    title: "Malnad Home Kitchen",
    sub: "Fresh pure-veg & regional meals",
    img: "/images/adis-home/malnad-dining.webp",
    icon: Utensils
  },
  {
    title: "Terrace Estate Coffee",
    sub: "Sun-dried Chikmagalur cherries",
    img: "/images/adis-home/coffee-cherries.webp",
    icon: Coffee
  },
  {
    title: "Courtyard Campfire",
    sub: "Starlit Western Ghats evenings",
    img: "/images/adis-home/veranda-porch.webp",
    icon: Flame
  },
  {
    title: "Misty Ridge Views",
    sub: "Monsoon cloud canopy & trails",
    img: "/images/adis-home/misty-ghats.webp",
    icon: Compass
  }
];

const AROUND_KALASA = [
  {
    title: "Kalasa Hanging Bridge",
    sub: "4 km · Bhadra river suspension walk",
    img: "/images/adis-home/kalasa-bridge.webp"
  },
  {
    title: "Horanadu Temple & Samse Tea",
    sub: "8 km · Annapoorneshwari & tea slopes",
    img: "/images/adis-home/samse-tea.webp"
  },
  {
    title: "Kyatanamakki 4×4 Jeep Point",
    sub: "14 km · Off-road sunset ridge",
    img: "/images/adis-home/kyatanamakki-sunset.webp"
  },
  {
    title: "Kudremukh & Netravati Trek",
    sub: "15–20 km · Shola grassland peaks",
    img: "/images/adis-home/kudremukh-trek.webp"
  }
];

const FAQS = [
  {
    q: "Malnad dining & pure-veg options",
    a: "Fresh home-cooked Malnad meals (pure-veg and traditional Karnataka fare) are prepared to order alongside estate coffee and tea."
  },
  {
    q: "Check-in, check-out & 3-day full refund",
    a: "Check-in from 11:30 AM · Check-out by 11:00 AM. 100% full refund on cancellations made 3+ days prior to arrival."
  },
  {
    q: "Tarmac car parking, WiFi & safety",
    a: "Direct tarmac road to courtyard sedan/SUV parking, WiFi, 24×7 power backup & hot water. Supervise children near falls & stream."
  }
];

const REVIEWS = [
  {
    by: "Mallikarjun Arju",
    role: "Google Review · 5★",
    short: "Traditional Karnataka cuisine prepared with love — exceptional stay.",
    text: "An exceptional experience in Kalasa from start to finish. The traditional Karnataka cuisine prepared with fresh local ingredients was an absolute treat."
  },
  {
    by: "Bhagya",
    role: "Waterfall Stay · 10/10",
    short: "Soormane Waterfalls is a 3-min walk & a private stream flows inside.",
    text: "Cozy, spotless rooms with homely warmth — Soormane Waterfalls is just a 3-minute walk away and a clear private stream flows right within the property."
  },
  {
    by: "Moon Mazumdar",
    role: "Google Review · 5★",
    short: "Awesome mountain setting & mind-blowing home-cooked food.",
    text: "Awesome location tucked into the Kalasa hills, mind-blowing tasty home-cooked food, and genuine warmth — we will definitely revisit."
  },
  {
    by: "Shantilal Bagrecha",
    role: "Google Review · 5★",
    short: "Peaceful Kalasa base right near Horanadu Temple & Kudremukh.",
    text: "Wonderful value and peaceful family homestay perfectly placed for visiting Horanadu Annapoorneshwari Temple and the Kudremukh trek."
  }
];

const CHAPTERS = [
  { num: "01", title: "Sanctuary" },
  { num: "02", title: "Stays" },
  { num: "03", title: "Guest Voices" },
  { num: "04", title: "Reserve" },
  { num: "05", title: "Waterfalls" },
  { num: "06", title: "Concierge" }
];

export function AdisHomeChikmagalur() {
  const [stage, setStage] = useState<"loading" | "unfolding" | "open">("loading");
  const [activePage, setActivePage] = useState<number>(0);
  const [islandOpen, setIslandOpen] = useState<boolean>(false);

  const [stayIdx, setStayIdx] = useState<number>(0);
  const [pickerOpen, setPickerOpen] = useState<boolean>(false);
  const [nights, setNights] = useState<number>(2);
  const [guests, setGuests] = useState<number>(2);
  const [userAdjustedGuests, setUserAdjustedGuests] = useState<boolean>(false);

  const [exploreTab, setExploreTab] = useState<"estate" | "nearby">("estate");
  const [reviewIdx, setReviewIdx] = useState<number>(0);
  const [reelIdx, setReelIdx] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const pageRefs = useRef<(HTMLElement | null)[]>([]);
  const railRef = useRef<HTMLDivElement | null>(null);
  const tabBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pickerRef = useRef<HTMLDivElement | null>(null);
  const islandRef = useRef<HTMLDivElement | null>(null);

  const activeStay = STAYS[stayIdx] ?? STAYS[0];
  const activeReel = REEL_FRAMES[reelIdx] ?? REEL_FRAMES[0];

  useEffect(() => {
    const t1 = window.setTimeout(() => setStage("unfolding"), 880);
    const t2 = window.setTimeout(() => setStage("open"), 1500);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    const iv = window.setInterval(() => {
      setReviewIdx((i) => (i + 1) % REVIEWS.length);
      setReelIdx((i) => (i + 1) % REEL_FRAMES.length);
    }, 4200);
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
    const st = STAYS[idx] ?? STAYS[0];
    setStayIdx(idx);
    setGuests((prev) =>
      userAdjustedGuests
        ? Math.min(st.maxGuests, Math.max(st.minGuests, prev))
        : st.defaultGuests
    );
    setPickerOpen(false);
    const rail = railRef.current;
    const btn = tabBtnRefs.current[idx];
    if (rail && btn) {
      const targetLeft = btn.offsetLeft - rail.clientWidth / 2 + btn.offsetWidth / 2;
      rail.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
    if (goToReserve) jumpToPage(3);
  };

  const directTotal =
    activeStay.pricingMode === "per_guest"
      ? activeStay.directInr * guests * nights
      : activeStay.directInr * nights;

  const guestWord = guests === 1 ? "guest" : "guests";

  const generalWaHref =
    "https://wa.me/919980247888?text=" +
    encodeURIComponent(
      "Hello Adi, checking availability at Adi's Home near Soormane Waterfalls, Kalasa."
    );

  const calcWaMessage = [
    `Hello Adi,`,
    `Requesting a direct reservation at Adi's Home (Kalasa, Chikmagalur):`,
    `• Stay Plan: ${activeStay.name}`,
    `• Duration: ${nights} ${nights === 1 ? "Night" : "Nights"} · ${guests} ${guests === 1 ? "Guest" : "Guests"}`,
    `• Direct Tariff: ₹${directTotal.toLocaleString("en-IN")}`
  ].join("\n");

  const calcWaHref = `https://wa.me/919980247888?text=${encodeURIComponent(calcWaMessage)}`;

  const yashveerWaHref =
    "https://wa.me/917398201362?text=" +
    encodeURIComponent(
      "Hi Yashveer, loved the Adi's Home Chikmagalur preview — let's connect!"
    );

  return (
    <div className="ah-shell">
      <style>{`
        html:has(.ah-shell) {
          scroll-snap-type: y mandatory;
          scrollbar-width: none;
          background: #101B18;
        }
        html:has(.ah-shell)::-webkit-scrollbar {
          display: none;
        }
        .ah-shell {
          --ah-forest: #172924;
          --ah-deep: #101B18;
          --ah-leaf: #2C5546;
          --ah-gold: #D6AE6B;
          --ah-moss: #E7EFEA;
          --ah-paper: #F7F4EC;
          --ah-card: #FCFBF8;
          --ah-ink: #14201C;
          --ah-muted: #586761;
          --ah-line: rgba(23, 41, 36, 0.11);
          position: relative;
          width: 100%;
          min-height: 100svh;
          background: var(--ah-deep);
          color: var(--ah-ink);
          font-family: var(--font-sans, 'Plus Jakarta Sans', system-ui, sans-serif);
        }

        /* 1. Bespoke Soormane Waterfall & Malnad Gable Preloader */
        .ah-loader {
          position: fixed;
          inset: 0;
          z-index: 200;
          background: #101B18;
          color: #F7F4EC;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 24px;
          transition: opacity 0.36s ease;
        }
        .ah-loader.is-done {
          opacity: 0;
          pointer-events: none;
        }
        .ah-loader-card {
          width: min(292px, 82vw);
          padding: 28px 22px 24px;
          border-radius: 24px;
          background: #162621;
          border: 1px solid rgba(214, 174, 107, 0.24);
          text-align: center;
        }
        .ah-falls-anim {
          stroke-dasharray: 10 8;
          animation: ahCascadeFlow 0.9s linear infinite;
        }
        .ah-ripple-anim {
          animation: ahPoolPulse 1.2s ease-in-out infinite alternate;
        }
        @keyframes ahCascadeFlow {
          from { stroke-dashoffset: 18; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes ahPoolPulse {
          from { opacity: 0.35; transform: scaleX(0.94); transform-origin: center; }
          to { opacity: 0.95; transform: scaleX(1.04); transform-origin: center; }
        }
        .ah-progress-track {
          width: 100%;
          height: 2px;
          border-radius: 999px;
          background: rgba(247, 244, 236, 0.12);
          overflow: hidden;
          margin-top: 18px;
        }
        .ah-progress-bar {
          height: 100%;
          width: 100%;
          background: var(--ah-gold);
          transform-origin: left center;
          animation: ahFillProgress 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes ahFillProgress {
          from { transform: scaleX(0.06); }
          to { transform: scaleX(1); }
        }

        /* 2. Center-Card Unfold Reveal */
        .ah-unfold-stage {
          width: 100%;
        }
        .ah-unfold-stage.is-folded {
          height: 100svh;
          overflow: hidden;
          clip-path: inset(28% 33% 28% 33% round 26px);
          transform: scale(0.94);
        }
        @media (max-width: 640px) {
          .ah-unfold-stage.is-folded {
            clip-path: inset(25% 13% 25% 13% round 24px);
            transform: scale(0.94);
          }
        }
        .ah-unfold-stage.is-unfolding {
          height: 100svh;
          overflow: hidden;
          clip-path: inset(0% 0% 0% 0% round 0px);
          transform: scale(1);
          transition:
            clip-path 0.6s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ah-unfold-stage.is-open {
          clip-path: none;
          transform: none;
        }

        /* 3. Short, Jewel-Like Dynamic Island */
        .ah-island-shell {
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
        .ah-island {
          pointer-events: auto;
          background: rgba(16, 27, 24, 0.95);
          color: #F7F4EC;
          border: 1px solid rgba(214, 174, 107, 0.25);
          box-shadow: 0 10px 26px rgba(0, 0, 0, 0.26);
          border-radius: 999px;
          width: fit-content;
          max-width: calc(100vw - 28px);
          overflow: hidden;
        }
        .ah-island.is-expanded {
          border-radius: 24px;
          width: min(320px, calc(100vw - 28px));
        }
        .ah-island-bar {
          min-height: 38px;
          padding: 4px 7px 4px 13px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          cursor: pointer;
          user-select: none;
        }
        .ah-island-dot {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: var(--ah-gold);
          flex-shrink: 0;
        }
        .ah-island-drawer {
          padding: 10px 12px 12px;
          border-top: 1px solid rgba(247, 244, 236, 0.09);
          display: grid;
          gap: 8px;
        }
        .ah-island-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 6px;
        }
        .ah-island-jump {
          appearance: none;
          border: 1px solid rgba(247, 244, 236, 0.1);
          background: rgba(247, 244, 236, 0.04);
          color: #F7F4EC;
          border-radius: 12px;
          padding: 8px 10px;
          text-align: left;
          font-size: 0.75rem;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 7px;
        }
        .ah-island-jump.is-current {
          background: rgba(214, 174, 107, 0.18);
          border-color: rgba(214, 174, 107, 0.5);
          color: #FFF;
        }

        /* 4. 100svh Luxury Folio Pages */
        .ah-deck {
          width: 100%;
        }
        .ah-page {
          position: relative;
          width: 100%;
          height: 100svh;
          min-height: 100svh;
          scroll-snap-align: start;
          padding: 56px clamp(10px, 2.5vw, 28px) 12px;
          box-sizing: border-box;
          display: flex;
        }
        .ah-sheet {
          width: 100%;
          max-width: 1080px;
          height: 100%;
          margin: 0 auto;
          background: var(--ah-paper);
          border: 1px solid rgba(23, 41, 36, 0.12);
          border-radius: 26px;
          padding: clamp(16px, 2.8vh, 34px) clamp(16px, 3.6vw, 44px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          box-sizing: border-box;
        }
        .ah-sheet-alt {
          background: #EFECE2;
        }

        .ah-folio-kicker {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 2px;
          font-family: var(--font-mono, monospace);
          text-transform: uppercase;
          letter-spacing: 0.12em;
        }
        .ah-kicker-num {
          font-size: 0.6rem;
          color: var(--ah-muted);
          font-weight: 500;
        }
        .ah-kicker-label {
          font-size: 0.66rem;
          color: var(--ah-leaf);
          font-weight: 600;
        }
        .ah-page-h {
          font-family: var(--font-serif, 'Instrument Serif', Georgia, serif);
          font-weight: 400;
          font-size: clamp(1.85rem, 4vw, 3.05rem);
          line-height: 1.04;
          letter-spacing: -0.02em;
          margin: 5px 0 0;
          color: var(--ah-ink);
        }
        .ah-page-h em {
          font-style: italic;
          color: var(--ah-leaf);
        }

        .ah-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 44px;
          padding: 0 22px;
          border-radius: 999px;
          background: var(--ah-forest);
          color: #F7F4EC;
          font-weight: 600;
          font-size: 0.84rem;
          letter-spacing: 0.01em;
          text-decoration: none;
          border: none;
          cursor: pointer;
          white-space: nowrap;
          transition: transform 0.18s ease, background-color 0.2s ease;
        }
        .ah-btn-primary:active {
          transform: scale(0.97);
        }
        .ah-btn-ghost {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-height: 44px;
          padding: 0 18px;
          border-radius: 999px;
          background: transparent;
          color: var(--ah-ink);
          border: 1px solid rgba(23, 41, 36, 0.2);
          font-weight: 600;
          font-size: 0.84rem;
          text-decoration: none;
          cursor: pointer;
          white-space: nowrap;
          transition: transform 0.18s ease, background-color 0.2s ease, border-color 0.2s ease;
        }
        .ah-btn-ghost:hover {
          background: rgba(23, 41, 36, 0.05);
          border-color: var(--ah-forest);
        }
        .ah-btn-ghost:active {
          transform: scale(0.94);
        }

        /* Tactile Recessed Luxury Stay Rail */
        .ah-lux-rail {
          position: relative;
          display: flex;
          align-items: center;
          gap: 4px;
          overflow-x: auto;
          scrollbar-width: none;
          margin-top: 10px;
          padding: 4px;
          border-radius: 999px;
          background: rgba(23, 41, 36, 0.06);
          border: 1px solid rgba(23, 41, 36, 0.08);
        }
        .ah-lux-rail::-webkit-scrollbar { display: none; }

        .ah-lux-tab {
          appearance: none;
          border: 1px solid transparent;
          background: transparent;
          color: var(--ah-muted);
          padding: 7px 14px;
          border-radius: 999px;
          font-size: 0.75rem;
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
            transform 0.2s ease,
            box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ah-lux-tab:hover {
          color: var(--ah-ink);
        }
        .ah-lux-tab:active {
          transform: scale(0.95);
        }
        .ah-lux-tab.is-active {
          background: var(--ah-forest);
          color: #F7F4EC;
          border-color: rgba(214, 174, 107, 0.36);
          box-shadow: 0 6px 16px rgba(23, 41, 36, 0.2);
        }
        .ah-lux-tab-num {
          font-family: var(--font-mono, monospace);
          font-size: 0.64rem;
          opacity: 0.55;
        }
        .ah-lux-tab.is-active .ah-lux-tab-num {
          color: var(--ah-gold);
          opacity: 1;
        }

        .ah-room-stage {
          animation: ahSlideSettle 0.42s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ah-room-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          animation: ahPhotoZoom 0.52s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ah-reel-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          animation: ahKenBurns 4.2s ease-out forwards;
        }
        @keyframes ahSlideSettle {
          from { opacity: 0.35; transform: translate3d(0, 6px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        @keyframes ahPhotoZoom {
          from { transform: scale(1.045); }
          to { transform: scale(1); }
        }
        @keyframes ahKenBurns {
          from { opacity: 0.55; transform: scale(1.06); }
          to { opacity: 1; transform: scale(1); }
        }

        .ah-quote-fade {
          animation: ahQuoteIn 0.38s ease;
        }
        @keyframes ahQuoteIn {
          from { opacity: 0.25; transform: translate3d(0, 4px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }

        .ah-pill-tab {
          appearance: none;
          border: 1px solid var(--ah-line);
          background: var(--ah-card);
          color: var(--ah-ink);
          padding: 7px 14px;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 500;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
          transition: background-color 0.22s ease, color 0.22s ease, transform 0.16s ease;
        }
        .ah-pill-tab:active { transform: scale(0.95); }
        .ah-pill-tab.is-active {
          background: var(--ah-forest);
          border-color: var(--ah-forest);
          color: #F7F4EC;
        }

        .ah-picker-wrap {
          position: relative;
          width: 100%;
        }
        .ah-picker-trigger {
          width: 100%;
          appearance: none;
          background: var(--ah-card);
          border: 1px solid rgba(23, 41, 36, 0.2);
          border-radius: 16px;
          padding: 11px 15px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          text-align: left;
          cursor: pointer;
        }
        .ah-picker-menu {
          position: absolute;
          top: calc(100% + 6px);
          left: 0;
          right: 0;
          z-index: 70;
          background: #FFFFFF;
          border: 1px solid rgba(23, 41, 36, 0.16);
          border-radius: 16px;
          box-shadow: 0 16px 36px rgba(16, 27, 24, 0.16);
          padding: 6px;
        }
        .ah-picker-opt {
          width: 100%;
          appearance: none;
          border: none;
          background: transparent;
          padding: 7px 10px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          text-align: left;
          cursor: pointer;
        }
        .ah-picker-opt.is-picked {
          background: var(--ah-moss);
        }

        .ah-split {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: clamp(16px, 3vw, 38px);
          align-items: center;
        }
        .ah-exp-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        @media (max-width: 820px) {
          .ah-split {
            grid-template-columns: minmax(0, 1fr);
            align-items: start;
            gap: 12px;
          }
          .ah-exp-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 8px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ah-loader { display: none; }
          .ah-unfold-stage.is-folded { clip-path: none; transform: none; }
          .ah-room-stage, .ah-room-photo, .ah-reel-photo, .ah-quote-fade { animation: none; }
        }
      `}</style>

      {/* STAGE 1: Bespoke Soormane Waterfall & Malnad Roof Preloader */}
      {stage !== "open" && (
        <div className={`ah-loader ${stage !== "loading" ? "is-done" : ""}`} aria-hidden="true">
          <div className="ah-loader-card">
            <svg width="96" height="78" viewBox="0 0 128 102" fill="none" style={{ margin: "0 auto" }}>
              <path
                d="M28 36L56 18L84 36"
                stroke="#F7F4EC"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M36 36H76"
                stroke="rgba(214,174,107,0.55)"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                className="ah-falls-anim"
                d="M84 30C92 40 90 58 96 74"
                stroke="#D6AE6B"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                className="ah-falls-anim"
                d="M94 26C102 38 100 56 106 74"
                stroke="#F7F4EC"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                className="ah-ripple-anim"
                d="M22 80C40 75 58 84 76 79C90 75 102 82 112 79"
                stroke="#D6AE6B"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M32 88C50 85 72 91 96 87"
                stroke="rgba(247,244,236,0.4)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>

            <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.48rem", marginTop: 8, letterSpacing: "-0.01em" }}>
              Adi&rsquo;s Home
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", letterSpacing: "0.16em", color: "#D6AE6B", marginTop: 4 }}>
              SOORMANE FALLS · KALASA
            </div>
            <div className="ah-progress-track">
              <div className="ah-progress-bar" />
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: Short, Jewel-Like Dynamic Island */}
      <div className="ah-island-shell">
        <div className={`ah-island ${islandOpen ? "is-expanded" : ""}`} ref={islandRef}>
          <div
            className="ah-island-bar"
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
              <span className="ah-island-dot" />
              <span style={{ fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.01em", whiteSpace: "nowrap" }}>
                Adi&rsquo;s Home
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
                  background: "#D6AE6B",
                  color: "#14201C",
                  padding: "4px 10px",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  whiteSpace: "nowrap"
                }}
              >
                Reserve
              </button>
              {islandOpen ? (
                <X size={13} style={{ opacity: 0.75, marginRight: 3 }} />
              ) : (
                <ChevronDown size={13} style={{ opacity: 0.75, marginRight: 3 }} />
              )}
            </div>
          </div>

          {islandOpen && (
            <div className="ah-island-drawer">
              <div className="ah-island-grid">
                {CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.num}
                    type="button"
                    className={`ah-island-jump ${activePage === idx ? "is-current" : ""}`}
                    onClick={() => jumpToPage(idx)}
                  >
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", color: "#D6AE6B" }}>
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
                    background: "#D6AE6B",
                    color: "#14201C",
                    fontSize: "0.74rem",
                    fontWeight: 700,
                    textDecoration: "none"
                  }}
                >
                  <MessageCircle size={13} />
                  <span>Host Adi</span>
                </a>
                <a
                  href={yashveerWaHref}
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
                    border: "1px solid rgba(247,244,236,0.2)",
                    color: "#F7F4EC",
                    fontSize: "0.73rem",
                    fontWeight: 500,
                    textDecoration: "none"
                  }}
                >
                  <span>VISION Studios</span>
                  <ArrowUpRight size={12} />
                </a>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.66rem", opacity: 0.65, padding: "2px 4px 0" }}>
                <Link href="/preview/adis-home/privacy" style={{ color: "#F7F4EC" }}>
                  Guest Policy
                </Link>
                <span>Kalasa · Chikmagalur</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* STAGE 3: Whisper-Quiet Luxury 6-Page Folio */}
      <div
        className={`ah-unfold-stage ${
          stage === "loading"
            ? "is-folded"
            : stage === "unfolding"
            ? "is-unfolding"
            : "is-open"
        }`}
      >
        <div className="ah-deck">
          {/* ================= PAGE 01 / 06: SANCTUARY + FRONT-PAGE REVIEWS ================= */}
          <section
            className="ah-page"
            data-idx={0}
            ref={(el) => {
              pageRefs.current[0] = el;
            }}
          >
            <div className="ah-sheet">
              <div>
                <div className="ah-folio-kicker">
                  <span className="ah-kicker-num">01 / 06</span>
                  <span className="ah-kicker-label">SOORMANE FALLS · KALASA</span>
                </div>
                <h1 className="ah-page-h" style={{ fontSize: "clamp(2.05rem, 4.8vw, 3.65rem)", marginTop: 6 }}>
                  A Malnad home <em>beside the falls.</em>
                </h1>
              </div>

              <div
                style={{
                  borderRadius: 22,
                  overflow: "hidden",
                  border: "1px solid var(--ah-line)",
                  background: "#FFF"
                }}
              >
                <img
                  src="/images/adis-home/hero-house.webp"
                  alt="Adi's Home — Malnad Waterfall Homestay in Kalasa, Chikmagalur"
                  fetchPriority="high"
                  style={{
                    width: "100%",
                    height: "clamp(190px, 33svh, 335px)",
                    objectFit: "cover",
                    display: "block"
                  }}
                />

                <button
                  type="button"
                  onClick={() => jumpToPage(2)}
                  style={{
                    width: "100%",
                    appearance: "none",
                    border: "none",
                    borderTop: "1px solid var(--ah-line)",
                    background: "var(--ah-card)",
                    padding: "11px 16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 10,
                    textAlign: "left",
                    cursor: "pointer"
                  }}
                >
                  <div key={REVIEWS[reviewIdx].by} className="ah-quote-fade" style={{ minWidth: 0 }}>
                    <div style={{ fontSize: "0.66rem", fontWeight: 700, letterSpacing: "0.08em", color: "var(--ah-leaf)" }}>
                      4.4★ GOOGLE · 220 REVIEWS · {REVIEWS[reviewIdx].by.toUpperCase()}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "0.96rem",
                        lineHeight: 1.25,
                        color: "var(--ah-ink)",
                        marginTop: 3
                      }}
                    >
                      &ldquo;{REVIEWS[reviewIdx].short}&rdquo;
                    </div>
                  </div>
                  <ChevronRight size={15} style={{ flexShrink: 0, color: "var(--ah-muted)" }} />
                </button>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                <div style={{ display: "flex", gap: 8 }}>
                  <button type="button" className="ah-btn-primary" onClick={() => jumpToPage(1)}>
                    <span>Explore Stays</span>
                    <ArrowDown size={15} />
                  </button>
                  <a href={generalWaHref} target="_blank" rel="noopener noreferrer" className="ah-btn-ghost">
                    <span>Concierge</span>
                  </a>
                </div>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", letterSpacing: "0.08em", color: "var(--ah-muted)" }}>
                  3-MIN WALK TO WATERFALLS
                </span>
              </div>
            </div>
          </section>

          {/* ================= PAGE 02 / 06: STAYS & PACKAGES ================= */}
          <section
            className="ah-page"
            data-idx={1}
            ref={(el) => {
              pageRefs.current[1] = el;
            }}
          >
            <div className="ah-sheet ah-sheet-alt">
              <div>
                <div className="ah-folio-kicker">
                  <span className="ah-kicker-num">02 / 06</span>
                  <span className="ah-kicker-label">STAYS &amp; MALNAD PLANS</span>
                </div>
                <h2 className="ah-page-h">
                  From waterfall rooms to <em>the whole house.</em>
                </h2>

                <div className="ah-lux-rail" ref={railRef} role="tablist" aria-label="Choose stay plan">
                  {STAYS.map((st, i) => (
                    <button
                      key={st.id}
                      ref={(el) => {
                        tabBtnRefs.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={stayIdx === i}
                      className={`ah-lux-tab ${stayIdx === i ? "is-active" : ""}`}
                      onClick={() => selectStay(i, false)}
                    >
                      <span className="ah-lux-tab-num">{st.num}</span>
                      <span>{st.shortTab}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div
                key={activeStay.id}
                className="ah-split ah-room-stage"
                style={{
                  background: "var(--ah-card)",
                  border: "1px solid var(--ah-line)",
                  borderRadius: 22,
                  padding: "clamp(14px, 2.2vw, 24px)"
                }}
              >
                <div style={{ position: "relative", borderRadius: 16, overflow: "hidden", height: "clamp(160px, 25svh, 285px)" }}>
                  <img
                    src={activeStay.image}
                    alt={activeStay.name}
                    className="ah-room-photo"
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: 12,
                      left: 12,
                      background: "rgba(20,32,28,0.84)",
                      color: "#F7F4EC",
                      fontSize: "0.66rem",
                      letterSpacing: "0.04em",
                      padding: "5px 11px",
                      borderRadius: 999
                    }}
                  >
                    {activeStay.tag}
                  </span>
                </div>

                <div style={{ display: "grid", gap: 12 }}>
                  <div>
                    <div style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.45rem, 2.6vw, 2rem)", lineHeight: 1.1 }}>
                      {activeStay.name}
                    </div>
                    <div style={{ fontSize: "0.79rem", color: "var(--ah-muted)", marginTop: 5 }}>
                      {activeStay.spec}
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                    <span style={{ fontFamily: "var(--font-serif)", fontSize: "2rem", lineHeight: 1.05, color: "var(--ah-forest)" }}>
                      ₹{activeStay.directInr.toLocaleString("en-IN")}
                    </span>
                    <span style={{ fontSize: "0.77rem", color: "var(--ah-muted)" }}>
                      {activeStay.unitLabel}
                    </span>
                  </div>

                  <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" className="ah-btn-primary" style={{ flex: 1 }} onClick={() => jumpToPage(3)}>
                      <span>Reserve Stay</span>
                    </button>
                    <button
                      type="button"
                      className="ah-btn-ghost"
                      style={{ width: 44, padding: 0 }}
                      onClick={() => selectStay((stayIdx - 1 + STAYS.length) % STAYS.length)}
                      aria-label="Previous stay option"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="ah-btn-ghost"
                      style={{ width: 44, padding: 0 }}
                      onClick={() => selectStay((stayIdx + 1) % STAYS.length)}
                      aria-label="Next stay option"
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
            className="ah-page"
            data-idx={2}
            ref={(el) => {
              pageRefs.current[2] = el;
            }}
          >
            <div className="ah-sheet">
              <div>
                <div className="ah-folio-kicker">
                  <span className="ah-kicker-num">03 / 06</span>
                  <span className="ah-kicker-label">GUEST VOICES · 4.4★ (220 GOOGLE REVIEWS)</span>
                </div>
                <h2 className="ah-page-h">
                  Loved for <em>food, falls &amp; warmth.</em>
                </h2>
              </div>

              <div className="ah-split">
                <div
                  style={{
                    background: "var(--ah-card)",
                    border: "1px solid var(--ah-line)",
                    borderRadius: 22,
                    padding: "clamp(16px, 2.6vw, 28px)",
                    display: "grid",
                    gap: 12
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ color: "#B58532", fontSize: "0.84rem", letterSpacing: "0.06em", fontWeight: 700 }}>
                      4.4★ GOOGLE
                    </span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", color: "var(--ah-muted)" }}>
                      220 VERIFIED REVIEWS
                    </span>
                  </div>

                  <p
                    key={REVIEWS[reviewIdx].by}
                    className="ah-quote-fade"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(1.2rem, 2.1vw, 1.56rem)",
                      lineHeight: 1.32,
                      margin: 0,
                      color: "var(--ah-ink)"
                    }}
                  >
                    &ldquo;{REVIEWS[reviewIdx].text}&rdquo;
                  </p>

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 4 }}>
                    <div style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--ah-forest)" }}>
                      {REVIEWS[reviewIdx].by}{" "}
                      <span style={{ fontWeight: 400, color: "var(--ah-muted)" }}>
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
                            background: idx === reviewIdx ? "var(--ah-forest)" : "rgba(23,41,36,0.18)",
                            cursor: "pointer",
                            padding: 0,
                            transition: "width 0.25s ease, background-color 0.25s ease"
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* 100% Authentic Adi's Home Waterfall & Western Ghats Cinema Stage */}
                <div
                  style={{
                    position: "relative",
                    borderRadius: 20,
                    overflow: "hidden",
                    height: "clamp(180px, 27svh, 295px)",
                    background: "#101B18"
                  }}
                >
                  <img
                    key={activeReel.img}
                    src={activeReel.img}
                    alt={activeReel.caption}
                    className="ah-reel-photo"
                  />
                  <button
                    type="button"
                    onClick={() => setReelIdx((i) => (i + 1) % REEL_FRAMES.length)}
                    style={{
                      position: "absolute",
                      bottom: 12,
                      left: 12,
                      right: 12,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 8,
                      minHeight: 34,
                      padding: "0 13px",
                      borderRadius: 999,
                      border: "1px solid rgba(255,255,255,0.22)",
                      background: "rgba(16,27,24,0.82)",
                      color: "#F7F4EC",
                      fontSize: "0.72rem",
                      fontWeight: 500,
                      cursor: "pointer"
                    }}
                  >
                    <span>{activeReel.caption}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", color: "#D6AE6B" }}>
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
            className="ah-page"
            data-idx={3}
            ref={(el) => {
              pageRefs.current[3] = el;
            }}
          >
            <div className="ah-sheet ah-sheet-alt">
              <div>
                <div className="ah-folio-kicker">
                  <span className="ah-kicker-num">04 / 06</span>
                  <span className="ah-kicker-label">PRIVATE RESERVATION</span>
                </div>
                <h2 className="ah-page-h">
                  Reserve directly <em>with Host Adi.</em>
                </h2>
              </div>

              <div className="ah-split">
                <div style={{ display: "grid", gap: 14 }}>
                  <div className="ah-picker-wrap" ref={pickerRef}>
                    <span style={{ display: "block", fontSize: "0.72rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ah-muted)", marginBottom: 6 }}>
                      Stay Plan
                    </span>
                    <button
                      type="button"
                      className="ah-picker-trigger"
                      onClick={() => setPickerOpen((o) => !o)}
                      aria-expanded={pickerOpen}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: "0.94rem", fontWeight: 600, color: "var(--ah-ink)" }}>
                          {activeStay.name}
                        </div>
                        <div style={{ fontSize: "0.76rem", color: "var(--ah-muted)", marginTop: 2 }}>
                          ₹{activeStay.directInr.toLocaleString("en-IN")} {activeStay.unitLabel} · Up to {activeStay.maxGuests} guests
                        </div>
                      </div>
                      <ChevronDown
                        size={17}
                        style={{
                          flexShrink: 0,
                          color: "var(--ah-forest)",
                          transform: pickerOpen ? "rotate(180deg)" : "none",
                          transition: "transform 0.2s ease"
                        }}
                      />
                    </button>

                    {pickerOpen && (
                      <div className="ah-picker-menu" role="listbox">
                        {STAYS.map((st, i) => (
                          <button
                            key={st.id}
                            type="button"
                            className={`ah-picker-opt ${i === stayIdx ? "is-picked" : ""}`}
                            onClick={() => selectStay(i, false)}
                          >
                            <div>
                              <div style={{ fontSize: "0.84rem", fontWeight: 600, color: "var(--ah-ink)" }}>
                                {st.name}
                              </div>
                              <div style={{ fontSize: "0.71rem", color: "var(--ah-muted)" }}>
                                {st.pricingMode === "per_guest" ? "Per adult guest" : `Up to ${st.maxGuests} guests`}
                              </div>
                            </div>
                            <strong style={{ fontSize: "0.84rem", color: "var(--ah-forest)", whiteSpace: "nowrap" }}>
                              ₹{st.directInr.toLocaleString("en-IN")}
                            </strong>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 12 }}>
                    <div>
                      <span style={{ display: "block", fontSize: "0.72rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ah-muted)", marginBottom: 6 }}>
                        Nights
                      </span>
                      <div style={{ display: "flex", gap: 6 }}>
                        {[1, 2, 3, 4].map((n) => (
                          <button
                            key={n}
                            type="button"
                            className={`ah-pill-tab ${nights === n ? "is-active" : ""}`}
                            style={{ flex: 1, padding: "9px 0" }}
                            onClick={() => setNights(n)}
                          >
                            {n}N
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span style={{ display: "block", fontSize: "0.72rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ah-muted)", marginBottom: 6 }}>
                        Guests
                      </span>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          background: "var(--ah-card)",
                          border: "1px solid var(--ah-line)",
                          borderRadius: 999,
                          padding: "4px 6px"
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setUserAdjustedGuests(true);
                            setGuests((g) => Math.max(activeStay.minGuests, g - 1));
                          }}
                          aria-label="Decrease guests"
                          style={{ width: 28, height: 28, borderRadius: 999, border: "none", background: "var(--ah-moss)", cursor: "pointer", display: "grid", placeItems: "center" }}
                        >
                          <Minus size={13} />
                        </button>
                        <strong style={{ fontSize: "0.9rem" }}>{guests}</strong>
                        <button
                          type="button"
                          onClick={() => {
                            setUserAdjustedGuests(true);
                            setGuests((g) => Math.min(activeStay.maxGuests, g + 1));
                          }}
                          aria-label="Increase guests"
                          style={{ width: 28, height: 28, borderRadius: 999, border: "none", background: "var(--ah-moss)", cursor: "pointer", display: "grid", placeItems: "center" }}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    background: "var(--ah-forest)",
                    color: "#F7F4EC",
                    borderRadius: 22,
                    padding: "clamp(18px, 2.8vw, 26px)",
                    display: "grid",
                    gap: 14
                  }}
                >
                  <div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", letterSpacing: "0.12em", color: "#D6AE6B" }}>
                      ZERO-COMMISSION DIRECT TARIFF
                    </div>
                    <div style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.15rem, 4vw, 2.85rem)", lineHeight: 1.05, marginTop: 5 }}>
                      ₹{directTotal.toLocaleString("en-IN")}
                    </div>
                    <div style={{ fontSize: "0.76rem", opacity: 0.84, marginTop: 4 }}>
                      {activeStay.pricingMode === "per_guest"
                        ? `${guests} ${guestWord} × ${nights} ${nights === 1 ? "night" : "nights"} · ${activeStay.inclusionNote}`
                        : `${nights} ${nights === 1 ? "night" : "nights"} (${guests} ${guestWord}) · ${activeStay.inclusionNote}`}
                    </div>
                    <div style={{ fontSize: "0.7rem", opacity: 0.68, marginTop: 5 }}>
                      11:30 AM Check-in · 3-Day Full Refund · Sedan Parking ·{" "}
                      <Link href="/preview/adis-home/privacy" style={{ color: "#D6AE6B", textDecoration: "underline" }}>
                        Stay Policy
                      </Link>
                    </div>
                  </div>

                  <div style={{ display: "grid", gap: 8 }}>
                    <a
                      href={calcWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ah-btn-primary"
                      style={{ background: "#D6AE6B", color: "#14201C", width: "100%" }}
                    >
                      <MessageCircle size={15} />
                      <span>Confirm with Host Adi</span>
                    </a>
                    <a
                      href="tel:+919980247888"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 7,
                        minHeight: 40,
                        borderRadius: 999,
                        border: "1px solid rgba(247,244,236,0.24)",
                        color: "#F7F4EC",
                        textDecoration: "none",
                        fontSize: "0.79rem",
                        fontWeight: 500
                      }}
                    >
                      <Phone size={14} />
                      <span>Call +91 99802 47888</span>
                    </a>
                  </div>
                </div>
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 05 / 06: WATERFALLS & KALASA TRAILS ================= */}
          <section
            className="ah-page"
            data-idx={4}
            ref={(el) => {
              pageRefs.current[4] = el;
            }}
          >
            <div className="ah-sheet">
              <div>
                <div className="ah-folio-kicker">
                  <span className="ah-kicker-num">05 / 06</span>
                  <span className="ah-kicker-label">WATERFALLS &amp; TRAILS</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10, marginTop: 4 }}>
                  <h2 className="ah-page-h">
                    Steps from <em>Soormane Falls.</em>
                  </h2>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button
                      type="button"
                      className={`ah-pill-tab ${exploreTab === "estate" ? "is-active" : ""}`}
                      onClick={() => setExploreTab("estate")}
                    >
                      At Adi&rsquo;s Home
                    </button>
                    <button
                      type="button"
                      className={`ah-pill-tab ${exploreTab === "nearby" ? "is-active" : ""}`}
                      onClick={() => setExploreTab("nearby")}
                    >
                      Around Kalasa
                    </button>
                  </div>
                </div>
              </div>

              <div className="ah-exp-grid">
                {exploreTab === "estate"
                  ? ON_ESTATE.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.title}
                          style={{
                            background: "var(--ah-card)",
                            border: "1px solid var(--ah-line)",
                            borderRadius: 16,
                            padding: "10px 12px",
                            display: "flex",
                            alignItems: "center",
                            gap: 12
                          }}
                        >
                          <img
                            src={item.img}
                            alt={item.title}
                            width={48}
                            height={48}
                            loading="lazy"
                            style={{ width: 48, height: 48, borderRadius: 12, objectFit: "cover", flexShrink: 0 }}
                          />
                          <div style={{ minWidth: 0 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.86rem", fontWeight: 600 }}>
                              <Icon size={13} color="#2C5546" style={{ flexShrink: 0 }} />
                              <span>{item.title}</span>
                            </div>
                            <div style={{ fontSize: "0.75rem", color: "var(--ah-muted)", marginTop: 2 }}>
                              {item.sub}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  : AROUND_KALASA.map((place) => (
                      <div
                        key={place.title}
                        style={{
                          background: "var(--ah-card)",
                          border: "1px solid var(--ah-line)",
                          borderRadius: 16,
                          padding: "12px 14px",
                          display: "flex",
                          alignItems: "center",
                          gap: 12
                        }}
                      >
                        <img
                          src={place.img}
                          alt={place.title}
                          width={56}
                          height={56}
                          loading="lazy"
                          style={{ width: 56, height: 56, borderRadius: 12, objectFit: "cover", flexShrink: 0 }}
                        />
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: "0.88rem", fontWeight: 600 }}>{place.title}</div>
                          <div style={{ fontSize: "0.76rem", color: "var(--ah-muted)", marginTop: 2 }}>
                            {place.sub}
                          </div>
                        </div>
                      </div>
                    ))}
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 06 / 06: CONCIERGE ================= */}
          <section
            className="ah-page"
            data-idx={5}
            ref={(el) => {
              pageRefs.current[5] = el;
            }}
          >
            <div className="ah-sheet ah-sheet-alt">
              <div>
                <div className="ah-folio-kicker">
                  <span className="ah-kicker-num">06 / 06</span>
                  <span className="ah-kicker-label">CONCIERGE</span>
                </div>
                <h2 className="ah-page-h">
                  Abbugoduge, <em>Kalasa.</em>
                </h2>
              </div>

              <div className="ah-split">
                <div style={{ display: "grid", gap: 8 }}>
                  {FAQS.map((f, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={f.q}
                        style={{
                          background: "var(--ah-card)",
                          border: "1px solid var(--ah-line)",
                          borderRadius: 16,
                          padding: "12px 15px"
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
                            fontSize: "0.85rem",
                            fontWeight: 600,
                            color: "var(--ah-ink)",
                            cursor: "pointer"
                          }}
                        >
                          <span>{f.q}</span>
                          <ChevronDown
                            size={15}
                            style={{
                              flexShrink: 0,
                              transform: isOpen ? "rotate(180deg)" : "none",
                              transition: "transform 0.2s ease"
                            }}
                          />
                        </button>
                        {isOpen && (
                          <p style={{ margin: "7px 0 0", fontSize: "0.78rem", color: "var(--ah-muted)", lineHeight: 1.48 }}>
                            {f.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div
                  style={{
                    background: "var(--ah-forest)",
                    color: "#F7F4EC",
                    borderRadius: 22,
                    padding: "clamp(18px, 2.8vw, 26px)",
                    display: "grid",
                    gap: 14
                  }}
                >
                  <div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", letterSpacing: "0.12em", color: "#D6AE6B" }}>
                      HOSTS ADI &amp; SUNIL · KALASA DESK
                    </div>
                    <p style={{ margin: "6px 0 0", fontSize: "0.82rem", opacity: 0.88, lineHeight: 1.5 }}>
                      Adi&rsquo;s Home · Abbugoduge, Near Soormane Waterfalls,
                      Kalasa, Chikmagalur 577124
                    </p>
                  </div>

                  <div style={{ display: "grid", gap: 8 }}>
                    <a
                      href={generalWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ah-btn-primary"
                      style={{ background: "#D6AE6B", color: "#14201C", width: "100%" }}
                    >
                      <MessageCircle size={15} />
                      <span>WhatsApp Adi · 99802 47888</span>
                    </a>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                      <a
                        href="tel:+917975147879"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 6,
                          minHeight: 38,
                          borderRadius: 999,
                          border: "1px solid rgba(247,244,236,0.22)",
                          color: "#F7F4EC",
                          textDecoration: "none",
                          fontSize: "0.76rem",
                          fontWeight: 500
                        }}
                      >
                        <Phone size={13} />
                        <span>Sunil · 79751 47879</span>
                      </a>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=13.2420863,75.3304753"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 6,
                          minHeight: 38,
                          borderRadius: 999,
                          border: "1px solid rgba(247,244,236,0.22)",
                          color: "#F7F4EC",
                          textDecoration: "none",
                          fontSize: "0.76rem",
                          fontWeight: 500
                        }}
                      >
                        <MapPin size={13} />
                        <span>Directions</span>
                      </a>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "0.7rem", opacity: 0.72, paddingTop: 2 }}>
                      <a href="mailto:AdiVibeHomestay@gmail.com" style={{ color: "#F7F4EC", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 5 }}>
                        <Mail size={11} />
                        <span>AdiVibeHomestay@gmail.com</span>
                      </a>
                      <Link href="/preview/adis-home/privacy" style={{ color: "#D6AE6B" }}>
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
