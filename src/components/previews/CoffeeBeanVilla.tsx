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

interface VillaStay {
  id: string;
  num: string;
  shortTab: string;
  tag: string;
  name: string;
  spec: string;
  pricingMode: "per_guest" | "custom_group";
  minGuests: number;
  maxGuests: number;
  defaultGuests: number;
  weekdayCpInr: number;
  weekdayApInr: number;
  weekendCpInr: number;
  weekendApInr: number;
  image: string;
}

const BOOKING_ENGINE_URL =
  "https://live.ipms247.com/booking/book-rooms-coffeebeanvillaunwindandrejuvenate";

const STAYS: VillaStay[] = [
  {
    id: "king-balcony",
    num: "01",
    shortTab: "King Balcony",
    tag: "First Floor · Estate Balcony",
    name: "King Suite Balcony Room",
    spec: "King + Single Cot · Redwood Colonnade Balcony · 2–4 Guests",
    pricingMode: "per_guest",
    minGuests: 2,
    maxGuests: 4,
    defaultGuests: 2,
    weekdayCpInr: 2100,
    weekdayApInr: 2500,
    weekendCpInr: 2300,
    weekendApInr: 2700,
    image: "/images/coffeebean-villa/king-suite-balcony.webp"
  },
  {
    id: "premium-balcony",
    num: "02",
    shortTab: "Premium Balcony",
    tag: "First Floor · Plantation View",
    name: "Premium Suite Balcony Room",
    spec: "Carved King + Single Cot · Private Balcony · 2–3 Guests",
    pricingMode: "per_guest",
    minGuests: 2,
    maxGuests: 3,
    defaultGuests: 2,
    weekdayCpInr: 2100,
    weekdayApInr: 2500,
    weekendCpInr: 2300,
    weekendApInr: 2700,
    image: "/images/coffeebean-villa/premium-suite-balcony.webp"
  },
  {
    id: "queen-suite",
    num: "03",
    shortTab: "Queen Suite",
    tag: "Heritage First Floor · Suites 101 & 106",
    name: "Queen Suite Estate Room",
    spec: "Solid-Wood Queen + Single Cot · Estate Window · 2–4 Guests",
    pricingMode: "per_guest",
    minGuests: 2,
    maxGuests: 4,
    defaultGuests: 2,
    weekdayCpInr: 2100,
    weekdayApInr: 2500,
    weekendCpInr: 2300,
    weekendApInr: 2700,
    image: "/images/coffeebean-villa/queen-suite-room.webp"
  },
  {
    id: "woodside-chalet",
    num: "04",
    shortTab: "Woodside Chalet",
    tag: "Mangalore-Tile Ground Cottage",
    name: "Woodside Chalet Cottage",
    spec: "Queen + Single Cot · Ground-Floor Easy Access · 2–3 Guests",
    pricingMode: "per_guest",
    minGuests: 2,
    maxGuests: 3,
    defaultGuests: 2,
    weekdayCpInr: 2100,
    weekdayApInr: 2500,
    weekendCpInr: 2300,
    weekendApInr: 2700,
    image: "/images/coffeebean-villa/woodside-chalet-exterior.webp"
  },
  {
    id: "family-studio",
    num: "05",
    shortTab: "Family Studio",
    tag: "Ground Floor · Room 107",
    name: "Family Studio Estate Room",
    spec: "Queen Cot · Ground-Floor Garden Access · 2–3 Guests",
    pricingMode: "per_guest",
    minGuests: 2,
    maxGuests: 3,
    defaultGuests: 2,
    weekdayCpInr: 1900,
    weekdayApInr: 2300,
    weekendCpInr: 2100,
    weekendApInr: 2500,
    image: "/images/coffeebean-villa/family-studio-room.webp"
  },
  {
    id: "family-cottage",
    num: "06",
    shortTab: "Family Cottage",
    tag: "Private Group Wing · Up to 7 Guests",
    name: "Family Cottage Room",
    spec: "6–7 Single Cots · Private Group Cottage (2 Units Fit 14)",
    pricingMode: "per_guest",
    minGuests: 4,
    maxGuests: 14,
    defaultGuests: 6,
    weekdayCpInr: 1900,
    weekdayApInr: 2300,
    weekendCpInr: 2100,
    weekendApInr: 2500,
    image: "/images/coffeebean-villa/family-cottage-room.webp"
  },
  {
    id: "safari-tent",
    num: "07",
    shortTab: "Safari Tent",
    tag: "Sheltered Estate Plinth",
    name: "Jungle Safari & Garden Tent",
    spec: "Sheltered Raised Plinth · Cots & Western Baths · 2–5 Guests",
    pricingMode: "per_guest",
    minGuests: 2,
    maxGuests: 8,
    defaultGuests: 4,
    weekdayCpInr: 1300,
    weekdayApInr: 1700,
    weekendCpInr: 1500,
    weekendApInr: 1900,
    image: "/images/coffeebean-villa/jungle-safari-tent.webp"
  },
  {
    id: "villa-buyout",
    num: "08",
    shortTab: "Group Buyout",
    tag: "Full Estate · 15 to 30+ Guests",
    name: "Full Villa & Cottages Group Buyout",
    spec: "Suites + Cottages + Veranda · Custom Group & Corporate Quote",
    pricingMode: "custom_group",
    minGuests: 12,
    maxGuests: 35,
    defaultGuests: 18,
    weekdayCpInr: 1900,
    weekdayApInr: 2300,
    weekendCpInr: 2100,
    weekendApInr: 2500,
    image: "/images/coffeebean-villa/villa-facade-daylight.webp"
  }
];

const REEL_FRAMES = [
  {
    img: "/images/coffeebean-villa/balcony-colonnade-view.webp",
    caption: "Redwood Colonnade & Coffee Canopy"
  },
  {
    img: "/images/coffeebean-villa/veranda-dining-pavilion.webp",
    caption: "Heritage Veranda Dining Pavilion"
  },
  {
    img: "/images/coffeebean-villa/plantation-entry-trail.webp",
    caption: "8-Acre Coffee, Pepper & Cardamom Trail"
  },
  {
    img: "/images/coffeebean-villa/recreation-pavilion.webp",
    caption: "Timber-Raftered Indoor Games Pavilion"
  }
];

const PLANTATION_ITEMS = [
  {
    title: "Coffee & Spice Walk",
    sub: "Guided 8-acre bean-to-cup trail (included)",
    img: "/images/coffeebean-villa/coffee-estate-walk.webp",
    icon: Coffee
  },
  {
    title: "4×4 Stream & Backwaters",
    sub: "Jeep safari to private stream & dam",
    img: "/images/coffeebean-villa/plantation-entry-trail.webp",
    icon: Compass
  },
  {
    title: "Outdoor Sports & Boating",
    sub: "Coracle ride, badminton, cricket & air rifle",
    img: "/images/coffeebean-villa/woodside-chalet-exterior.webp",
    icon: Waves
  },
  {
    title: "Timber Games Pavilion",
    sub: "Table tennis, carrom, chess & kids' zone",
    img: "/images/coffeebean-villa/recreation-pavilion.webp",
    icon: Trees
  }
];

const EVENING_ITEMS = [
  {
    title: "Separate Veg & Non-Veg",
    sub: "Dedicated kitchens, utensils & Jain meals",
    img: "/images/coffeebean-villa/malnad-thali-dining.webp",
    icon: Utensils
  },
  {
    title: "Veranda Malnad Buffet",
    sub: "Akki rotti, neer dosa, kadabu & filter coffee",
    img: "/images/coffeebean-villa/veranda-dining-pavilion.webp",
    icon: Coffee
  },
  {
    title: "Starlit Estate Bonfire",
    sub: "Evening fire circle & courtyard music",
    img: "/images/coffeebean-villa/villa-courtyard-night.webp",
    icon: Flame
  },
  {
    title: "On-Request Evening BBQ",
    sub: "Freshly marinated veg & Malnad starters",
    img: "/images/coffeebean-villa/hero-villa-twilight.webp",
    icon: Sparkles
  }
];

const SAKLESHPUR_ITEMS = [
  {
    title: "Pandavaragudda & Ettina Bhuja",
    sub: "14 km · 600-yr hilltop temple & ridge trek",
    img: "",
    icon: Compass
  },
  {
    title: "Magajahalli (Abbi) Falls",
    sub: "17 km · Cascading forest waterfall",
    img: "",
    icon: Waves
  },
  {
    title: "Manjarabad Star Fort",
    sub: "18 km · Tipu Sultan's 1792 misty fort",
    img: "",
    icon: MapPin
  },
  {
    title: "Belur UNESCO & Yagachi",
    sub: "18 km · Hoysala temple & water sports",
    img: "",
    icon: Trees
  }
];

const FAQS = [
  {
    q: "Separate Veg & Non-Veg Malnad kitchens",
    a: "Unlimited traditional Malnad buffets cooked in strictly separate Veg & Non-Veg kitchens with separate utensils. Jain & infant meals prepared fresh."
  },
  {
    q: "Check-in 12:30 PM, kids (<5 free) & drivers",
    a: "Check-in 12:30 PM · Check-out 11:30 AM. Kids under 5 stay free (5–12 yrs 50%). Free driver stay (all 3 meals ₹300/day). Pet-friendly."
  },
  {
    q: "NH-75 highway access, 100 Mbps WiFi & backup",
    a: "4-lane NH-75 from Bengaluru till Bhage, then 9 km via Belagodu to Heddaravalli. Free 100 Mbps workation WiFi, 24×7 power backup & parking."
  }
];

const REVIEWS = [
  {
    by: "Rohit & Sneha",
    role: "Bengaluru · 3rd Visit",
    short: "Stayed three times now — waking up to birdsong & fresh filter coffee feels like home.",
    text: "We've stayed here three times now, and every visit feels like coming home. Waking up to birdsong, walking the plantations, and sipping fresh filter coffee is pure peace."
  },
  {
    by: "Karthik Shetty",
    role: "Bengaluru · Family Stay",
    short: "Peaceful greenery, homely Malnad food & wonderful family atmosphere.",
    text: "A lovely place to spend quality time with family away from Bangalore's hectic routine. We enjoyed the greenery, peaceful atmosphere and homely Malnad food."
  },
  {
    by: "Anjali M.",
    role: "Mangaluru · 5★",
    short: "Starlit bonfire evenings with coffee — brought my parents back and they loved it.",
    text: "No stress, no crowds — starlit bonfire evenings sipping coffee and sharing stories. Brought my parents the next year and they fell in love with the villa too."
  },
  {
    by: "Arjun Reddy",
    role: "Bengaluru · 5★",
    short: "Lush coffee plantation, delicious food & outdoor games made our weekend.",
    text: "A refreshing choice from Bangalore — lush coffee plantation surroundings, delicious local food, and outdoor activities made our weekend unforgettable."
  }
];

const CHAPTERS = [
  { num: "01", title: "Sanctuary" },
  { num: "02", title: "Suites" },
  { num: "03", title: "Guest Voices" },
  { num: "04", title: "Reserve" },
  { num: "05", title: "Estate" },
  { num: "06", title: "Concierge" }
];

export function CoffeeBeanVilla() {
  const [stage, setStage] = useState<"loading" | "unfolding" | "open">("loading");
  const [activePage, setActivePage] = useState<number>(0);
  const [islandOpen, setIslandOpen] = useState<boolean>(false);

  const [stayIdx, setStayIdx] = useState<number>(0);
  const [pickerOpen, setPickerOpen] = useState<boolean>(false);
  const [mealPlan, setMealPlan] = useState<"ap" | "cp">("ap");
  const [isWeekend, setIsWeekend] = useState<boolean>(false);
  const [nights, setNights] = useState<number>(2);
  const [suiteGuests, setSuiteGuests] = useState<number>(2);
  const [groupGuests, setGroupGuests] = useState<number>(6);
  const [buyoutGuests, setBuyoutGuests] = useState<number>(14);

  const [moodTab, setMoodTab] = useState<"plantation" | "evening" | "sakleshpur">("plantation");
  const [reviewIdx, setReviewIdx] = useState<number>(0);
  const [reelIdx, setReelIdx] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const pageRefs = useRef<(HTMLElement | null)[]>([]);
  const railRef = useRef<HTMLDivElement | null>(null);
  const tabBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pickerRef = useRef<HTMLDivElement | null>(null);
  const islandRef = useRef<HTMLDivElement | null>(null);

  const activeStay = STAYS[stayIdx] ?? STAYS[0];
  const isBuyout = activeStay.pricingMode === "custom_group";
  const isGroupUnit = activeStay.id === "family-cottage" || activeStay.id === "safari-tent";

  const rawGuests = isBuyout ? buyoutGuests : isGroupUnit ? groupGuests : suiteGuests;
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
    if (isBuyout) {
      setBuyoutGuests(next);
    } else if (isGroupUnit) {
      setGroupGuests(next);
    } else {
      setSuiteGuests(next);
    }
  };

  const unitRate = isWeekend
    ? mealPlan === "ap"
      ? activeStay.weekendApInr
      : activeStay.weekendCpInr
    : mealPlan === "ap"
    ? activeStay.weekdayApInr
    : activeStay.weekdayCpInr;

  const totalInr = unitRate * guests * nights;
  const guestWord = guests === 1 ? "adult" : "adults";
  const planLabel =
    mealPlan === "ap" ? "All Meals (B+L+D)" : "Stay + Breakfast";

  const generalWaHref =
    "https://wa.me/917406339977?text=" +
    encodeURIComponent(
      "Hello Dhanush sir, checking availability at CoffeeBean Villa, Sakleshpur."
    );

  const calcWaMessage = [
    `Hello Dhanush sir,`,
    `Requesting direct availability at CoffeeBean Villa (Sakleshpur):`,
    `• Accommodation: ${activeStay.name}`,
    `• Plan: ${planLabel} (${isWeekend ? "Weekend" : "Weekday Sun–Thu"})`,
    `• Stay: ${nights} ${nights === 1 ? "Night" : "Nights"} · ${guests} ${guests === 1 ? "Adult" : "Adults"}`,
    isBuyout
      ? `• Group Inquiry: Requesting custom group buyout tariff`
      : `• Direct Estate Tariff: ₹${totalInr.toLocaleString("en-IN")}`
  ].join("\n");

  const calcWaHref = `https://wa.me/917406339977?text=${encodeURIComponent(calcWaMessage)}`;

  const yashveerWaHref =
    "https://wa.me/917398201362?text=" +
    encodeURIComponent(
      "Hi Yashveer, loved the CoffeeBean Villa custom website — let's take it live!"
    );

  const isEvening = moodTab === "evening";

  return (
    <div className="cb-shell">
      <style>{`
        html:has(.cb-shell) {
          scroll-snap-type: y mandatory;
          scrollbar-width: none;
          background: #150F0C;
        }
        html:has(.cb-shell)::-webkit-scrollbar {
          display: none;
        }
        .cb-shell {
          --cb-espresso: #1B120E;
          --cb-obsidian: #150F0C;
          --cb-redwood: #5A2D1E;
          --cb-brass: #CFA15B;
          --cb-cream: #F6F2EA;
          --cb-cream-alt: #EDE6D9;
          --cb-card: #FBF9F4;
          --cb-ink: #1B1410;
          --cb-muted: #665A50;
          --cb-line: rgba(27, 20, 16, 0.12);
          position: relative;
          width: 100%;
          min-height: 100svh;
          background: var(--cb-obsidian);
          color: var(--cb-ink);
          line-height: 1.38;
          font-family: var(--font-sans, 'Plus Jakarta Sans', system-ui, sans-serif);
        }

        /* 1. Bespoke 1982 Redwood Portico & Filter-Coffee Preloader */
        .cb-loader {
          position: fixed;
          inset: 0;
          z-index: 200;
          background: #150F0C;
          color: #F6F2EA;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 24px;
          transition: opacity 0.36s ease;
        }
        .cb-loader.is-done {
          opacity: 0;
          pointer-events: none;
        }
        .cb-loader-card {
          width: min(296px, 84vw);
          padding: 28px 22px 24px;
          border-radius: 22px;
          background: #1E1510;
          border: 1px solid rgba(207, 161, 91, 0.3);
          text-align: center;
        }
        .cb-steam-anim {
          animation: cbSteamRise 1.15s ease-in-out infinite alternate;
        }
        .cb-lamp-glow {
          animation: cbLampPulse 1.1s ease-in-out infinite alternate;
        }
        @keyframes cbSteamRise {
          from { opacity: 0.35; transform: translate3d(0, 2px, 0); }
          to { opacity: 0.95; transform: translate3d(0, -3px, 0); }
        }
        @keyframes cbLampPulse {
          from { opacity: 0.5; }
          to { opacity: 1; }
        }
        .cb-progress-track {
          width: 100%;
          height: 2px;
          border-radius: 999px;
          background: rgba(246, 242, 234, 0.12);
          overflow: hidden;
          margin-top: 18px;
        }
        .cb-progress-bar {
          height: 100%;
          width: 100%;
          background: var(--cb-brass);
          transform-origin: left center;
          animation: cbFillProgress 0.84s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes cbFillProgress {
          from { transform: scaleX(0.06); }
          to { transform: scaleX(1); }
        }

        /* 2. Center-Card Unfold (Zero Scroll Lock Once Open!) */
        .cb-unfold-stage {
          width: 100%;
        }
        .cb-unfold-stage.is-folded {
          height: 100svh;
          overflow: hidden;
          clip-path: inset(26% 32% 26% 32% round 24px);
          transform: scale(0.95);
        }
        @media (max-width: 640px) {
          .cb-unfold-stage.is-folded {
            clip-path: inset(24% 12% 24% 12% round 22px);
            transform: scale(0.95);
          }
        }
        .cb-unfold-stage.is-unfolding {
          height: 100svh;
          overflow: hidden;
          clip-path: inset(0% 0% 0% 0% round 0px);
          transform: scale(1);
          transition:
            clip-path 0.6s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .cb-unfold-stage.is-open {
          clip-path: none;
          transform: none;
        }

        /* 3. Jewel-Like Espresso & Antique Brass Dynamic Island */
        .cb-island-shell {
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
        .cb-island {
          pointer-events: auto;
          background: rgba(21, 15, 12, 0.93);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          color: #F6F2EA;
          border: 1px solid rgba(207, 161, 91, 0.32);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.34);
          border-radius: 999px;
          width: fit-content;
          max-width: calc(100vw - 28px);
          overflow: hidden;
        }
        .cb-island.is-expanded {
          border-radius: 22px;
          width: min(324px, calc(100vw - 28px));
        }
        .cb-island-bar {
          min-height: 38px;
          padding: 4px 7px 4px 13px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          cursor: pointer;
          user-select: none;
        }
        .cb-island-dot {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: var(--cb-brass);
          flex-shrink: 0;
        }
        .cb-island-drawer {
          padding: 10px 12px 12px;
          border-top: 1px solid rgba(246, 242, 234, 0.09);
          display: grid;
          gap: 8px;
        }
        .cb-island-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 6px;
        }
        .cb-island-jump {
          appearance: none;
          border: 1px solid rgba(246, 242, 234, 0.1);
          background: rgba(246, 242, 234, 0.04);
          color: #F6F2EA;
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
        .cb-island-jump.is-current {
          background: rgba(207, 161, 91, 0.22);
          border-color: rgba(207, 161, 91, 0.56);
          color: #FFF;
        }

        /* 4. Native Window 100svh Bidirectional Scroll-Snap Deck */
        .cb-deck {
          width: 100%;
        }
        .cb-page {
          position: relative;
          width: 100%;
          height: 100svh;
          min-height: 100svh;
          scroll-snap-align: start;
          padding: 54px clamp(10px, 2.4vw, 28px) 10px;
          box-sizing: border-box;
          display: flex;
        }
        .cb-page-bleed {
          padding: 0 !important;
          overflow: hidden;
        }
        .cb-hero-bleed {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 66px clamp(18px, 4.5vw, 56px) clamp(16px, 3vh, 32px);
          box-sizing: border-box;
          color: #F6F2EA;
          background: #150F0C;
        }
        .cb-hero-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 46%;
          z-index: 0;
        }
        .cb-hero-vignette {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            180deg,
            rgba(21, 15, 12, 0.74) 0%,
            rgba(21, 15, 12, 0.16) 44%,
            rgba(21, 15, 12, 0.88) 100%
          );
        }

        .cb-sheet {
          width: 100%;
          max-width: 1080px;
          height: 100%;
          margin: 0 auto;
          background: var(--cb-cream);
          border: 1px solid rgba(207, 161, 91, 0.22);
          border-radius: 24px;
          padding: clamp(14px, 2.5vh, 32px) clamp(15px, 3.5vw, 42px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          box-sizing: border-box;
          transition: background-color 0.45s ease, color 0.45s ease, border-color 0.45s ease;
        }
        .cb-sheet-alt {
          background: var(--cb-cream-alt);
        }
        .cb-sheet-evening {
          background: #1A120D;
          color: #F6F2EA;
          border-color: rgba(207, 161, 91, 0.44);
        }

        .cb-folio-kicker {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 2px;
          font-family: var(--font-mono, monospace);
          text-transform: uppercase;
          letter-spacing: 0.13em;
        }
        .cb-kicker-num {
          font-size: 0.58rem;
          color: var(--cb-muted);
          font-weight: 500;
        }
        .cb-kicker-label {
          font-size: 0.64rem;
          color: var(--cb-redwood);
          font-weight: 700;
        }
        .cb-sheet-evening .cb-kicker-num {
          color: rgba(246, 242, 234, 0.58);
        }
        .cb-sheet-evening .cb-kicker-label {
          color: var(--cb-brass);
        }

        .cb-page-h {
          font-family: var(--font-serif, 'Instrument Serif', Georgia, serif);
          font-weight: 400;
          font-size: clamp(1.75rem, 3.9vw, 3rem);
          line-height: 1.03;
          letter-spacing: -0.02em;
          margin: 4px 0 0;
          color: inherit;
        }
        .cb-page-h em {
          font-style: italic;
          color: var(--cb-redwood);
        }
        .cb-sheet-evening .cb-page-h em {
          color: var(--cb-brass);
        }

        .cb-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 41px;
          padding: 0 20px;
          border-radius: 999px;
          background: var(--cb-espresso);
          color: #F6F2EA;
          font-weight: 600;
          font-size: 0.82rem;
          letter-spacing: 0.01em;
          text-decoration: none;
          border: none;
          cursor: pointer;
          white-space: nowrap;
          transition: transform 0.18s ease, background-color 0.2s ease;
        }
        .cb-btn-primary:active {
          transform: scale(0.97);
        }
        .cb-btn-brass {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 41px;
          padding: 0 20px;
          border-radius: 999px;
          background: var(--cb-brass);
          color: #16100C;
          font-weight: 700;
          font-size: 0.82rem;
          text-decoration: none;
          border: none;
          cursor: pointer;
          white-space: nowrap;
          transition: transform 0.18s ease;
        }
        .cb-btn-brass:active {
          transform: scale(0.97);
        }
        .cb-btn-ghost {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-height: 41px;
          padding: 0 17px;
          border-radius: 999px;
          background: transparent;
          color: var(--cb-ink);
          border: 1px solid rgba(27, 20, 16, 0.22);
          font-weight: 600;
          font-size: 0.82rem;
          text-decoration: none;
          cursor: pointer;
          white-space: nowrap;
          transition: transform 0.18s ease, background-color 0.2s ease;
        }
        .cb-btn-ghost:active {
          transform: scale(0.94);
        }

        /* Recessed Brass-Numeral Suite Rail */
        .cb-lux-rail {
          position: relative;
          display: flex;
          align-items: center;
          gap: 4px;
          overflow-x: auto;
          scrollbar-width: none;
          margin-top: 8px;
          padding: 4px;
          border-radius: 999px;
          background: rgba(27, 20, 16, 0.06);
          border: 1px solid rgba(27, 20, 16, 0.09);
        }
        .cb-lux-rail::-webkit-scrollbar { display: none; }

        .cb-lux-tab {
          appearance: none;
          border: 1px solid transparent;
          background: transparent;
          color: var(--cb-muted);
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
        .cb-lux-tab:active {
          transform: scale(0.95);
        }
        .cb-lux-tab.is-active {
          background: var(--cb-espresso);
          color: #F6F2EA;
          border-color: rgba(207, 161, 91, 0.45);
          box-shadow: 0 6px 16px rgba(21, 15, 12, 0.22);
        }
        .cb-lux-num {
          font-family: var(--font-mono, monospace);
          font-size: 0.63rem;
          color: var(--cb-redwood);
          opacity: 0.85;
        }
        .cb-lux-tab.is-active .cb-lux-num {
          color: var(--cb-brass);
          opacity: 1;
        }

        .cb-room-stage {
          animation: cbSlideSettle 0.42s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .cb-room-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          animation: cbPhotoZoom 0.52s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .cb-reel-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          animation: cbKenBurns 4.3s ease-out forwards;
        }
        @keyframes cbSlideSettle {
          from { opacity: 0.35; transform: translate3d(0, 6px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        @keyframes cbPhotoZoom {
          from { transform: scale(1.045); }
          to { transform: scale(1); }
        }
        @keyframes cbKenBurns {
          from { opacity: 0.55; transform: scale(1.06); }
          to { opacity: 1; transform: scale(1); }
        }

        .cb-quote-fade {
          animation: cbQuoteIn 0.38s ease;
        }
        @keyframes cbQuoteIn {
          from { opacity: 0.35; transform: translate3d(0, 4px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }

        .cb-pill-tab {
          appearance: none;
          border: 1px solid var(--cb-line);
          background: var(--cb-card);
          color: var(--cb-ink);
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
          transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease, transform 0.16s ease;
        }
        .cb-pill-tab:active { transform: scale(0.95); }
        .cb-pill-tab.is-active {
          background: var(--cb-espresso);
          border-color: var(--cb-espresso);
          color: #F6F2EA;
        }
        .cb-sheet-evening .cb-pill-tab {
          background: rgba(246, 242, 234, 0.06);
          border-color: rgba(246, 242, 234, 0.16);
          color: rgba(246, 242, 234, 0.82);
        }
        .cb-sheet-evening .cb-pill-tab.is-active {
          background: var(--cb-brass);
          border-color: var(--cb-brass);
          color: #16100C;
        }

        .cb-picker-wrap {
          position: relative;
          width: 100%;
        }
        .cb-picker-trigger {
          width: 100%;
          appearance: none;
          background: var(--cb-card);
          border: 1px solid rgba(27, 20, 16, 0.2);
          border-radius: 15px;
          padding: 8px 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          text-align: left;
          cursor: pointer;
          color: var(--cb-ink);
        }
        .cb-picker-menu {
          position: absolute;
          top: calc(100% + 5px);
          left: 0;
          right: 0;
          z-index: 70;
          background: #FFFFFF;
          border: 1px solid rgba(27, 20, 16, 0.16);
          border-radius: 16px;
          box-shadow: 0 18px 40px rgba(21, 15, 12, 0.22);
          max-height: 275px;
          overflow-y: auto;
          overscroll-behavior: contain;
          padding: 5px;
        }
        .cb-picker-opt {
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
          color: var(--cb-ink);
        }
        .cb-picker-opt.is-picked {
          background: #EFE7DA;
        }

        .cb-split {
          display: grid;
          grid-template-columns: 0.96fr 1.04fr;
          gap: clamp(14px, 3vw, 36px);
          align-items: center;
        }
        .cb-exp-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        @media (max-width: 820px) {
          .cb-split {
            grid-template-columns: minmax(0, 1fr);
            align-items: start;
            gap: 10px;
          }
          .cb-exp-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 8px;
          }
        }
        @media (max-height: 730px) and (max-width: 820px) {
          .cb-page {
            padding: 50px 8px 8px;
          }
          .cb-sheet {
            padding: 12px 13px;
            border-radius: 20px;
          }
          .cb-page-h {
            font-size: clamp(1.5rem, 3.9vw, 2.4rem);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .cb-loader { display: none; }
          .cb-unfold-stage.is-folded { clip-path: none; transform: none; }
          .cb-room-stage, .cb-room-photo, .cb-reel-photo, .cb-quote-fade { animation: none; }
        }
      `}</style>

      {/* STAGE 1: Bespoke 1982 Redwood Portico & Filter-Coffee Preloader */}
      {stage !== "open" && (
        <div className={`cb-loader ${stage !== "loading" ? "is-done" : ""}`} aria-hidden="true">
          <div className="cb-loader-card">
            <svg width="96" height="78" viewBox="0 0 128 102" fill="none" style={{ margin: "0 auto" }}>
              {/* Rising Malnad Filter-Coffee Aroma */}
              <path
                className="cb-steam-anim"
                d="M54 21c0-4 4-5 4-9M64 18c0-4 4-5 4-9M74 21c0-4 4-5 4-9"
                stroke="#CFA15B"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
              {/* 1982 Double-Gabled Mangalore-Tiled Heritage Roof */}
              <path
                d="M20 48L64 26L108 48"
                stroke="#F6F2EA"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M38 56L64 41L90 56"
                stroke="#CFA15B"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Redwood Colonnade Pillars & Glowing Pendant Lamp */}
              <path
                d="M34 48V78M52 56V78M76 56V78M94 48V78M26 78H102"
                stroke="rgba(246,242,234,0.65)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle className="cb-lamp-glow" cx="64" cy="54" r="3.5" fill="#CFA15B" />
            </svg>

            <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.46rem", marginTop: 8, letterSpacing: "-0.01em" }}>
              CoffeeBean Villa
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.56rem", letterSpacing: "0.16em", color: "#CFA15B", marginTop: 4 }}>
              8-ACRE COFFEE ESTATE · SAKLESHPUR
            </div>
            <div className="cb-progress-track">
              <div className="cb-progress-bar" />
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: Jewel-Like Espresso & Brass Dynamic Island */}
      <div className="cb-island-shell">
        <div className={`cb-island ${islandOpen ? "is-expanded" : ""}`} ref={islandRef}>
          <div
            className="cb-island-bar"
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
              <span className="cb-island-dot" />
              <span style={{ fontSize: "0.77rem", fontWeight: 600, letterSpacing: "0.01em", whiteSpace: "nowrap" }}>
                CoffeeBean Villa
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
                  background: "#CFA15B",
                  color: "#16100C",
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
            <div className="cb-island-drawer">
              <div className="cb-island-grid">
                {CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.num}
                    type="button"
                    className={`cb-island-jump ${activePage === idx ? "is-current" : ""}`}
                    onClick={() => jumpToPage(idx)}
                  >
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.63rem", color: "#CFA15B" }}>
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
                    background: "#CFA15B",
                    color: "#16100C",
                    fontSize: "0.73rem",
                    fontWeight: 700,
                    textDecoration: "none"
                  }}
                >
                  <MessageCircle size={13} />
                  <span>Host Dhanush</span>
                </a>
                <a
                  href={BOOKING_ENGINE_URL}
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
                    border: "1px solid rgba(246,242,234,0.22)",
                    color: "#F6F2EA",
                    fontSize: "0.72rem",
                    fontWeight: 500,
                    textDecoration: "none"
                  }}
                >
                  <span>Live Calendar</span>
                  <ArrowUpRight size={12} />
                </a>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.64rem", opacity: 0.68, padding: "2px 4px 0" }}>
                <Link href="/preview/coffeebean-villa/privacy" style={{ color: "#F6F2EA" }}>
                  Guest Policy
                </Link>
                <a
                  href={yashveerWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#CFA15B", textDecoration: "none" }}
                >
                  by VISION Studios ↗
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* STAGE 3: 6-Page Heritage Plantation Folio */}
      <div
        className={`cb-unfold-stage ${
          stage === "loading"
            ? "is-folded"
            : stage === "unfolding"
            ? "is-unfolding"
            : "is-open"
        }`}
      >
        <div className="cb-deck">
          {/* ================= PAGE 01 / 06: FULL-BLEED TWILIGHT BUNGALOW ARRIVAL ================= */}
          <section
            className="cb-page cb-page-bleed"
            data-idx={0}
            ref={(el) => {
              pageRefs.current[0] = el;
            }}
          >
            <div className="cb-hero-bleed">
              <img
                src="/images/coffeebean-villa/hero-villa-twilight.webp"
                alt="CoffeeBean Villa Sakleshpur — Heritage Malnad Bungalow at Twilight"
                fetchPriority="high"
                className="cb-hero-bg"
              />
              <div className="cb-hero-vignette" />

              <div style={{ position: "relative", zIndex: 2, maxWidth: 780 }}>
                <div className="cb-folio-kicker">
                  <span style={{ fontSize: "0.6rem", color: "rgba(246,242,234,0.72)" }}>01 / 06</span>
                  <span style={{ fontSize: "0.65rem", color: "#CFA15B", fontWeight: 700 }}>
                    8-ACRE COFFEE &amp; SPICE ESTATE · SAKLESHPUR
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
                    color: "#F6F2EA"
                  }}
                >
                  A redwood heritage home <em style={{ fontStyle: "italic", color: "#E2BA78" }}>in the coffee hills.</em>
                </h1>
              </div>

              <div style={{ position: "relative", zIndex: 2, maxWidth: 680, width: "100%", display: "grid", gap: 12 }}>
                <button
                  type="button"
                  onClick={() => jumpToPage(2)}
                  style={{
                    width: "100%",
                    appearance: "none",
                    border: "1px solid rgba(207,161,91,0.36)",
                    borderRadius: 18,
                    background: "rgba(21, 15, 12, 0.78)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    padding: "11px 15px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 10,
                    textAlign: "left",
                    color: "#F6F2EA",
                    cursor: "pointer"
                  }}
                >
                  <div key={REVIEWS[reviewIdx].by} className="cb-quote-fade" style={{ minWidth: 0 }}>
                    <div style={{ fontSize: "0.63rem", fontWeight: 700, letterSpacing: "0.08em", color: "#CFA15B" }}>
                      4.2★ GOOGLE · 3,000+ REVIEWS · {REVIEWS[reviewIdx].by.toUpperCase()}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "0.96rem",
                        lineHeight: 1.24,
                        color: "#F6F2EA",
                        marginTop: 3
                      }}
                    >
                      &ldquo;{REVIEWS[reviewIdx].short}&rdquo;
                    </div>
                  </div>
                  <ChevronRight size={15} style={{ flexShrink: 0, color: "#CFA15B" }} />
                </button>

                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" className="cb-btn-brass" onClick={() => jumpToPage(1)}>
                      <span>Explore 8 Stays</span>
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
                        border: "1px solid rgba(246,242,234,0.34)",
                        background: "rgba(21,15,12,0.5)",
                        color: "#F6F2EA",
                        fontSize: "0.82rem",
                        fontWeight: 600,
                        textDecoration: "none",
                        whiteSpace: "nowrap"
                      }}
                    >
                      <span>Host Dhanush</span>
                    </a>
                  </div>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.63rem", letterSpacing: "0.08em", color: "rgba(246,242,234,0.8)" }}>
                    1,500+ FAMILIES HOSTED · NH-75
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* ================= PAGE 02 / 06: SUITES, COTTAGES & 7-SUITE BUYOUT ================= */}
          <section
            className="cb-page"
            data-idx={1}
            ref={(el) => {
              pageRefs.current[1] = el;
            }}
          >
            <div className="cb-sheet">
              <div>
                <div className="cb-folio-kicker">
                  <span className="cb-kicker-num">02 / 06</span>
                  <span className="cb-kicker-label">HERITAGE SUITES &amp; COTTAGES</span>
                </div>
                <h2 className="cb-page-h">
                  Redwood balconies, cottages &amp; <em>the whole villa.</em>
                </h2>

                <div className="cb-lux-rail" ref={railRef} role="tablist" aria-label="Select stay">
                  {STAYS.map((st, i) => (
                    <button
                      key={st.id}
                      ref={(el) => {
                        tabBtnRefs.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={stayIdx === i}
                      className={`cb-lux-tab ${stayIdx === i ? "is-active" : ""}`}
                      onClick={() => selectStay(i, false)}
                    >
                      <span className="cb-lux-num">{st.num}</span>
                      <span>{st.shortTab}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div
                key={activeStay.id}
                className="cb-split cb-room-stage"
                style={{
                  background: "var(--cb-card)",
                  border: "1px solid var(--cb-line)",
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
                    className="cb-room-photo"
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      background: "rgba(21,15,12,0.84)",
                      color: "#F6F2EA",
                      border: "1px solid rgba(207,161,91,0.35)",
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
                    <div style={{ fontSize: "0.77rem", color: "var(--cb-muted)", marginTop: 4 }}>
                      {activeStay.spec}
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                    <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.92rem", lineHeight: 1.04, color: "var(--cb-espresso)" }}>
                      {activeStay.pricingMode === "custom_group"
                        ? "Custom Quote"
                        : `₹${activeStay.weekdayApInr.toLocaleString("en-IN")}`}
                    </span>
                    <span style={{ fontSize: "0.74rem", color: "var(--cb-muted)" }}>
                      {activeStay.pricingMode === "custom_group"
                        ? "· Tailored for 12–35+ group stays"
                        : "/ adult · All Malnad meals (B+L+D)"}
                    </span>
                  </div>

                  <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" className="cb-btn-primary" style={{ flex: 1 }} onClick={() => jumpToPage(3)}>
                      <span>Reserve Stay</span>
                    </button>
                    <button
                      type="button"
                      className="cb-btn-ghost"
                      style={{ width: 41, padding: 0 }}
                      onClick={() => selectStay((stayIdx - 1 + STAYS.length) % STAYS.length)}
                      aria-label="Previous stay"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="cb-btn-ghost"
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

          {/* ================= PAGE 03 / 06: 3,000+ GUEST VOICES & HERITAGE REEL ================= */}
          <section
            className="cb-page"
            data-idx={2}
            ref={(el) => {
              pageRefs.current[2] = el;
            }}
          >
            <div className="cb-sheet cb-sheet-alt">
              <div>
                <div className="cb-folio-kicker">
                  <span className="cb-kicker-num">03 / 06</span>
                  <span className="cb-kicker-label">GUEST VOICES · 4.2★ (3,000+ GOOGLE REVIEWS)</span>
                </div>
                <h2 className="cb-page-h">
                  Three thousand stories <em>of warmth.</em>
                </h2>
              </div>

              <div className="cb-split">
                <div
                  style={{
                    background: "var(--cb-card)",
                    border: "1px solid var(--cb-line)",
                    borderRadius: 20,
                    padding: "clamp(14px, 2.5vw, 26px)",
                    display: "grid",
                    gap: 10
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ color: "#8E4B26", fontSize: "0.8rem", letterSpacing: "0.05em", fontWeight: 700 }}>
                      4.2★ GOOGLE · 8.3/10 TRIVAGO
                    </span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--cb-muted)" }}>
                      1,500+ FAMILIES
                    </span>
                  </div>

                  <p
                    key={REVIEWS[reviewIdx].by}
                    className="cb-quote-fade"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(1.15rem, 2.05vw, 1.52rem)",
                      lineHeight: 1.28,
                      margin: 0,
                      color: "var(--cb-ink)"
                    }}
                  >
                    &ldquo;{REVIEWS[reviewIdx].text}&rdquo;
                  </p>

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 2 }}>
                    <div style={{ fontSize: "0.74rem", fontWeight: 600, color: "var(--cb-espresso)" }}>
                      {REVIEWS[reviewIdx].by}{" "}
                      <span style={{ fontWeight: 400, color: "var(--cb-muted)" }}>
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
                            background: idx === reviewIdx ? "var(--cb-espresso)" : "rgba(27,20,16,0.18)",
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
                    background: "#150F0C"
                  }}
                >
                  <img
                    key={activeReel.img}
                    src={activeReel.img}
                    alt={activeReel.caption}
                    loading="lazy"
                    decoding="async"
                    className="cb-reel-photo"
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
                      border: "1px solid rgba(207,161,91,0.34)",
                      background: "rgba(21,15,12,0.84)",
                      color: "#F6F2EA",
                      fontSize: "0.71rem",
                      fontWeight: 500,
                      cursor: "pointer"
                    }}
                  >
                    <span>{activeReel.caption}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.63rem", color: "#CFA15B" }}>
                      0{reelIdx + 1} / 0{REEL_FRAMES.length}
                    </span>
                  </button>
                </div>
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 04 / 06: DIRECT RESERVATION + LIVE BOOKING ENGINE ================= */}
          <section
            className="cb-page"
            data-idx={3}
            ref={(el) => {
              pageRefs.current[3] = el;
            }}
          >
            <div className="cb-sheet">
              <div>
                <div className="cb-folio-kicker">
                  <span className="cb-kicker-num">04 / 06</span>
                  <span className="cb-kicker-label">PRIVATE RESERVATION</span>
                </div>
                <h2 className="cb-page-h">
                  Book directly <em>with Host Dhanush.</em>
                </h2>
              </div>

              <div className="cb-split">
                <div style={{ display: "grid", gap: 8 }}>
                  <div className="cb-picker-wrap" ref={pickerRef}>
                    <span style={{ display: "block", fontSize: "0.67rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--cb-muted)", marginBottom: 4 }}>
                      Stay Category
                    </span>
                    <button
                      type="button"
                      className="cb-picker-trigger"
                      onClick={() => setPickerOpen((o) => !o)}
                      aria-expanded={pickerOpen}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: "0.87rem", fontWeight: 600, color: "var(--cb-ink)" }}>
                          {activeStay.name}
                        </div>
                        <div style={{ fontSize: "0.71rem", color: "var(--cb-muted)", marginTop: 2 }}>
                          {isBuyout
                            ? "Custom group & buyout tariff · 12–35 guests"
                            : `₹${unitRate.toLocaleString("en-IN")} / adult · ${planLabel}`}
                        </div>
                      </div>
                      <ChevronDown
                        size={17}
                        style={{
                          flexShrink: 0,
                          color: "var(--cb-espresso)",
                          transform: pickerOpen ? "rotate(180deg)" : "none",
                          transition: "transform 0.2s ease"
                        }}
                      />
                    </button>

                    {pickerOpen && (
                      <div className="cb-picker-menu" role="listbox">
                        {STAYS.map((st, i) => (
                          <button
                            key={st.id}
                            type="button"
                            className={`cb-picker-opt ${i === stayIdx ? "is-picked" : ""}`}
                            onClick={() => selectStay(i, false)}
                          >
                            <div>
                              <div style={{ fontSize: "0.81rem", fontWeight: 600, color: "var(--cb-ink)" }}>
                                {st.name}
                              </div>
                              <div style={{ fontSize: "0.68rem", color: "var(--cb-muted)" }}>
                                {st.pricingMode === "custom_group"
                                  ? "Custom group buyout · 12–35+ guests"
                                  : `Up to ${st.maxGuests} guests · All meals option`}
                              </div>
                            </div>
                            <strong style={{ fontSize: "0.81rem", color: "var(--cb-espresso)", whiteSpace: "nowrap" }}>
                              {st.pricingMode === "custom_group"
                                ? "Custom"
                                : `₹${st.weekdayApInr.toLocaleString("en-IN")}`}
                            </strong>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Meal Plan & Day Tier Toggles */}
                  {!isBuyout && (
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      <button
                        type="button"
                        className={`cb-pill-tab ${mealPlan === "ap" ? "is-active" : ""}`}
                        onClick={() => setMealPlan("ap")}
                      >
                        All Meals (B+L+D)
                      </button>
                      <button
                        type="button"
                        className={`cb-pill-tab ${mealPlan === "cp" ? "is-active" : ""}`}
                        onClick={() => setMealPlan("cp")}
                      >
                        Breakfast Plan
                      </button>
                      <button
                        type="button"
                        className={`cb-pill-tab ${!isWeekend ? "is-active" : ""}`}
                        onClick={() => setIsWeekend(false)}
                      >
                        Sun–Thu
                      </button>
                      <button
                        type="button"
                        className={`cb-pill-tab ${isWeekend ? "is-active" : ""}`}
                        onClick={() => setIsWeekend(true)}
                      >
                        Fri–Sat
                      </button>
                    </div>
                  )}

                  <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 10 }}>
                    <div>
                      <span style={{ display: "block", fontSize: "0.67rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--cb-muted)", marginBottom: 4 }}>
                        Nights
                      </span>
                      <div style={{ display: "flex", gap: 6 }}>
                        {[1, 2, 3, 4].map((n) => (
                          <button
                            key={n}
                            type="button"
                            className={`cb-pill-tab ${nights === n ? "is-active" : ""}`}
                            style={{ flex: 1, padding: "7px 0" }}
                            onClick={() => setNights(n)}
                          >
                            {n}N
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span style={{ display: "block", fontSize: "0.67rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--cb-muted)", marginBottom: 4 }}>
                        Adults
                      </span>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          background: "var(--cb-card)",
                          border: "1px solid var(--cb-line)",
                          borderRadius: 999,
                          padding: "3px 5px"
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => adjustGuests(-1)}
                          aria-label="Decrease adults"
                          style={{ width: 27, height: 27, borderRadius: 999, border: "none", background: "#EDE6D9", color: "var(--cb-ink)", cursor: "pointer", display: "grid", placeItems: "center" }}
                        >
                          <Minus size={13} />
                        </button>
                        <strong style={{ fontSize: "0.86rem", color: "var(--cb-ink)" }}>{guests}</strong>
                        <button
                          type="button"
                          onClick={() => adjustGuests(1)}
                          aria-label="Increase adults"
                          style={{ width: 27, height: 27, borderRadius: 999, border: "none", background: "#EDE6D9", color: "var(--cb-ink)", cursor: "pointer", display: "grid", placeItems: "center" }}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    background: "var(--cb-espresso)",
                    color: "#F6F2EA",
                    borderRadius: 20,
                    padding: "clamp(13px, 2.4vw, 24px)",
                    display: "grid",
                    gap: 9,
                    border: "1px solid rgba(207,161,91,0.32)"
                  }}
                >
                  <div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.11em", color: "#CFA15B" }}>
                      DIRECT ESTATE TARIFF · {isWeekend ? "WEEKEND" : "WEEKDAY"}
                    </div>
                    <div style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.92rem, 3.8vw, 2.7rem)", lineHeight: 1.04, marginTop: 3 }}>
                      {isBuyout ? "Custom Group Quote" : `₹${totalInr.toLocaleString("en-IN")}`}
                    </div>
                    <div style={{ fontSize: "0.72rem", opacity: 0.86, marginTop: 3 }}>
                      {isBuyout
                        ? `${nights}N · ${guests} ${guestWord} · Tailored group & buyout rate`
                        : `${guests} ${guestWord} × ${nights}N · ${planLabel} + Plantation Walk`}
                    </div>
                    <div style={{ fontSize: "0.67rem", opacity: 0.72, marginTop: 3 }}>
                      Under 5 Free · Separate Veg/Non-Veg Kitchens · Free Driver Stay ·{" "}
                      <Link href="/preview/coffeebean-villa/privacy" style={{ color: "#CFA15B", textDecoration: "underline", whiteSpace: "nowrap" }}>
                        Stay Policy
                      </Link>
                    </div>
                  </div>

                  <div style={{ display: "grid", gap: 6 }}>
                    <a
                      href={calcWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cb-btn-brass"
                      style={{ width: "100%", minHeight: 39 }}
                    >
                      <MessageCircle size={15} />
                      <span>Confirm with Host Dhanush</span>
                    </a>
                    <a
                      href={BOOKING_ENGINE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 7,
                        minHeight: 37,
                        borderRadius: 999,
                        border: "1px solid rgba(246,242,234,0.24)",
                        color: "#F6F2EA",
                        textDecoration: "none",
                        fontSize: "0.76rem",
                        fontWeight: 500
                      }}
                    >
                      <Calendar size={13} />
                      <span>Instant Online Room Calendar</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 05 / 06: PLANTATION DAY ↔ STARLIT BONFIRE & MALNAD TABLE ================= */}
          <section
            className="cb-page"
            data-idx={4}
            ref={(el) => {
              pageRefs.current[4] = el;
            }}
          >
            <div className={`cb-sheet ${isEvening ? "cb-sheet-evening" : "cb-sheet-alt"}`}>
              <div>
                <div className="cb-folio-kicker">
                  <span className="cb-kicker-num">05 / 06</span>
                  <span className="cb-kicker-label">
                    {isEvening ? "SEPARATE VEG & NON-VEG KITCHENS" : "8-ACRE COFFEE & SPICE ESTATE"}
                  </span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8, marginTop: 4 }}>
                  <h2 className="cb-page-h">
                    {isEvening ? (
                      <>
                        Malnad feasts &amp; <em>starlit bonfires.</em>
                      </>
                    ) : (
                      <>
                        Coffee trails &amp; <em>backwater jeeps.</em>
                      </>
                    )}
                  </h2>
                  <div style={{ display: "flex", gap: 5, overflowX: "auto", scrollbarWidth: "none" }}>
                    <button
                      type="button"
                      className={`cb-pill-tab ${moodTab === "plantation" ? "is-active" : ""}`}
                      onClick={() => setMoodTab("plantation")}
                    >
                      On Estate
                    </button>
                    <button
                      type="button"
                      className={`cb-pill-tab ${moodTab === "evening" ? "is-active" : ""}`}
                      onClick={() => setMoodTab("evening")}
                    >
                      Malnad Dining
                    </button>
                    <button
                      type="button"
                      className={`cb-pill-tab ${moodTab === "sakleshpur" ? "is-active" : ""}`}
                      onClick={() => setMoodTab("sakleshpur")}
                    >
                      Sakleshpur
                    </button>
                  </div>
                </div>
              </div>

              <div className="cb-exp-grid">
                {(moodTab === "plantation"
                  ? PLANTATION_ITEMS
                  : moodTab === "evening"
                  ? EVENING_ITEMS
                  : SAKLESHPUR_ITEMS
                ).map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      style={{
                        background: isEvening ? "rgba(246,242,234,0.06)" : "var(--cb-card)",
                        border: isEvening ? "1px solid rgba(207,161,91,0.28)" : "1px solid var(--cb-line)",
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
                            background: "rgba(90, 45, 30, 0.09)",
                            display: "grid",
                            placeItems: "center",
                            flexShrink: 0
                          }}
                        >
                          <Icon size={18} color="#5A2D1E" />
                        </div>
                      )}
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.84rem", fontWeight: 600 }}>
                          <Icon size={13} color={isEvening ? "#CFA15B" : "#5A2D1E"} style={{ flexShrink: 0 }} />
                          <span>{item.title}</span>
                        </div>
                        <div
                          style={{
                            fontSize: "0.73rem",
                            color: isEvening ? "rgba(246,242,234,0.72)" : "var(--cb-muted)",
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
            className="cb-page"
            data-idx={5}
            ref={(el) => {
              pageRefs.current[5] = el;
            }}
          >
            <div className="cb-sheet">
              <div>
                <div className="cb-folio-kicker">
                  <span className="cb-kicker-num">06 / 06</span>
                  <span className="cb-kicker-label">ESTATE CONCIERGE</span>
                </div>
                <h2 className="cb-page-h">
                  Heddaravalli, <em>Sakleshpur.</em>
                </h2>
              </div>

              <div className="cb-split">
                <div style={{ display: "grid", gap: 6 }}>
                  {FAQS.map((f, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={f.q}
                        style={{
                          background: "var(--cb-card)",
                          border: "1px solid var(--cb-line)",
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
                            color: "var(--cb-ink)",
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
                          <p style={{ margin: "4px 0 0", fontSize: "0.73rem", color: "var(--cb-muted)", lineHeight: 1.36 }}>
                            {f.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div
                  style={{
                    background: "var(--cb-espresso)",
                    color: "#F6F2EA",
                    borderRadius: 20,
                    padding: "clamp(13px, 2.4vw, 24px)",
                    display: "grid",
                    gap: 9,
                    border: "1px solid rgba(207,161,91,0.32)"
                  }}
                >
                  <div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.11em", color: "#CFA15B" }}>
                      HOST DHANUSH VK · HEDDARAVALLI DESK
                    </div>
                    <p style={{ margin: "4px 0 0", fontSize: "0.75rem", opacity: 0.88, lineHeight: 1.38 }}>
                      #5, NH-75 Highway, Ankihally Post, Heddaravalli, Via Biccod,
                      Sakleshpur 573215 (230 km from Bengaluru)
                    </p>
                  </div>

                  <div style={{ display: "grid", gap: 6 }}>
                    <a
                      href={generalWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cb-btn-brass"
                      style={{ width: "100%", minHeight: 38 }}
                    >
                      <MessageCircle size={14} />
                      <span>WhatsApp · +91 74063 39977</span>
                    </a>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }}>
                      <a
                        href="tel:+917406339977"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 5,
                          minHeight: 35,
                          borderRadius: 999,
                          border: "1px solid rgba(246,242,234,0.22)",
                          color: "#F6F2EA",
                          textDecoration: "none",
                          fontSize: "0.74rem",
                          fontWeight: 500
                        }}
                      >
                        <Phone size={12} />
                        <span>Call Desk</span>
                      </a>
                      <a
                        href="https://www.google.com/maps?cid=1259917512614026748"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 5,
                          minHeight: 35,
                          borderRadius: 999,
                          border: "1px solid rgba(246,242,234,0.22)",
                          color: "#F6F2EA",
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
                        href="mailto:bookings@coffeebeanvilla.com"
                        style={{
                          color: "#F6F2EA",
                          textDecoration: "none",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 5,
                          whiteSpace: "nowrap"
                        }}
                      >
                        <Mail size={11} />
                        <span>bookings@coffeebeanvilla.com</span>
                      </a>
                      <Link
                        href="/preview/coffeebean-villa/privacy"
                        style={{ color: "#CFA15B", whiteSpace: "nowrap" }}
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
