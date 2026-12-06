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
  Compass,
  Flame,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Sparkles,
  Trees,
  Utensils,
  Volume2,
  VolumeX,
  X
} from "lucide-react";

interface RoomCategory {
  id: string;
  num: string;
  shortTab: string;
  tag: string;
  name: string;
  spec: string;
  maxGuests: number;
  defaultGuests: number;
  directInr: number;
  image: string;
  zotelUrl: string;
}

const ROOMS: RoomCategory[] = [
  {
    id: "estate-cottage",
    num: "01",
    shortTab: "Forest Cottage",
    tag: "Signature Couple Sanctuary",
    name: "Private Coffee Estate Cottage",
    spec: "King Bed · Private Veranda · Up to 3 Guests",
    maxGuests: 3,
    defaultGuests: 2,
    directInr: 2940,
    image: "/images/greenhouse/room-cottage.webp",
    zotelUrl: "https://www.zotel.ai/hotels/greenhouse-homestay"
  },
  {
    id: "balcony-king",
    num: "02",
    shortTab: "Balcony Suite",
    tag: "Plantation & Sunset View",
    name: "Plantation Balcony Suite",
    spec: "King Bed · Elevated Balcony · Up to 3 Guests",
    maxGuests: 3,
    defaultGuests: 2,
    directInr: 2688,
    image: "/images/greenhouse/room-balcony.webp",
    zotelUrl: "https://www.zotel.ai/hotels/greenhouse-homestay"
  },
  {
    id: "deluxe-queen",
    num: "03",
    shortTab: "Estate Queen",
    tag: "Intimate Retreat",
    name: "Deluxe Estate Room",
    spec: "Queen Bed · En-Suite Bath · Up to 3 Guests",
    maxGuests: 3,
    defaultGuests: 2,
    directInr: 2688,
    image: "/images/greenhouse/room-deluxe.webp",
    zotelUrl: "https://www.zotel.ai/hotels/greenhouse-homestay"
  },
  {
    id: "family-3bhk",
    num: "04",
    shortTab: "3BHK Residence",
    tag: "Private Three-Bedroom Home",
    name: "3BHK Family Residence",
    spec: "3 Bedrooms · Living Parlor · Up to 9 Guests",
    maxGuests: 9,
    defaultGuests: 6,
    directInr: 9629,
    image: "/images/greenhouse/room-3bhk.webp",
    zotelUrl: "https://www.zotel.ai/hotels/greenhouse-homestay"
  },
  {
    id: "family-5",
    num: "05",
    shortTab: "Family Suite",
    tag: "Spacious Family Wing",
    name: "Five-Guest Family Suite",
    spec: "Multi-Bed Suite · Private Bath · Up to 6 Guests",
    maxGuests: 6,
    defaultGuests: 5,
    directInr: 9440,
    image: "/images/greenhouse/room-5share.webp",
    zotelUrl: "https://www.zotel.ai/hotels/greenhouse-homestay"
  },
  {
    id: "cottage-6",
    num: "06",
    shortTab: "Garden Cottage",
    tag: "Group & Lawn Pavilion",
    name: "Six-Sharing Estate Cottage",
    spec: "Group Suite · Direct Lawn Access · Up to 9 Guests",
    maxGuests: 9,
    defaultGuests: 7,
    directInr: 9440,
    image: "/images/greenhouse/room-6share.webp",
    zotelUrl: "https://www.zotel.ai/hotels/greenhouse-homestay"
  },
  {
    id: "entire-villa",
    num: "07",
    shortTab: "Entire Villa",
    tag: "Private Estate Buyout",
    name: "The Six-Bedroom Estate Villa",
    spec: "6 Bedrooms · Private Lawn & Bonfire · Up to 18 Guests",
    maxGuests: 18,
    defaultGuests: 14,
    directInr: 47200,
    image: "/images/greenhouse/estate-view.webp",
    zotelUrl: "https://www.zotel.ai/hotels/greenhouse-homestay"
  }
];

const EXPERIENCES = [
  {
    title: "Kodava Table",
    sub: "Pure-veg & estate cuisine",
    img: "/images/greenhouse/exp-dining.webp",
    icon: Utensils
  },
  {
    title: "Evening Bonfire",
    sub: "Starlit garden circle",
    img: "/images/greenhouse/exp-campfire.webp",
    icon: Flame
  },
  {
    title: "Open-Air Grill",
    sub: "Freshly smoked barbecue",
    img: "/images/greenhouse/exp-bbq.webp",
    icon: Sparkles
  },
  {
    title: "Coffee Walk",
    sub: "Five-acre spice trail",
    img: "/images/greenhouse/exp-plantation.webp",
    icon: Trees
  },
  {
    title: "4x4 Forest Safari",
    sub: "Misty ridge expeditions",
    img: "/images/greenhouse/exp-jeep.webp",
    icon: Compass
  },
  {
    title: "Lawn & Trails",
    sub: "Treks, badminton & games",
    img: "/images/greenhouse/exp-trekking.webp",
    icon: MapPin
  }
];

const NEARBY = [
  {
    title: "Dubare Elephant Camp",
    sub: "1.2 km · Cauvery riverfront",
    img: "/images/greenhouse/near-dubare.webp"
  },
  {
    title: "Kaveri Nisargadhama",
    sub: "6.5 km · Bamboo island",
    img: "/images/greenhouse/near-nisargadhama.webp"
  },
  {
    title: "Kushalnagar & Bylakuppe",
    sub: "9 km · Smooth highway access",
    img: "/images/greenhouse/gallery-banner.webp"
  },
  {
    title: "Harangi & Madikeri",
    sub: "14 km / 28 km · Hill vistas",
    img: "/images/greenhouse/near-harangi.webp"
  }
];

const FAQS = [
  {
    q: "Dining & dietary preferences",
    a: "Complimentary breakfast and morning estate coffee are included. Fresh pure-veg and traditional Kodava meals are cooked to order."
  },
  {
    q: "Check-in & estate timings",
    a: "Check-in from 1:00 PM · Check-out by 11:00 AM. Quiet plantation hours begin at 10:00 PM."
  },
  {
    q: "Access, seniors & parking",
    a: "Paved tarmac arrival off NH-275 with private gated parking, 24/7 hot water, power backup, and estate WiFi."
  }
];

const REVIEWS = [
  {
    by: "Sharmishtha",
    role: "Estate Group Guest",
    short: "Soulful food & an unforgettable bonfire steps from the coffee trees.",
    text: "Cozy cottages, soulful food, and an unforgettable bonfire evening steps from the coffee trees — Zayan looked after every detail."
  },
  {
    by: "Kiran",
    role: "Family Holiday",
    short: "The quietest stay of our Coorg trip — felt effortlessly like home.",
    text: "The quietest stay of our Coorg trip. Warm hospitality from Zayan and the team — felt effortlessly like home."
  },
  {
    by: "Pratik",
    role: "Family Stay",
    short: "Peaceful sanctuary beside Dubare — Mr. Nizam cared for every need.",
    text: "Peaceful sanctuary right beside Dubare. Caretaker Mr. Nizam made our family feel genuinely cared for."
  },
  {
    by: "Shekar",
    role: "Couple Retreat",
    short: "Planned for one night and extended another day for the hospitality.",
    text: "Spotless cottages and 24-hour warmth near Dubare Camp — we planned one night and extended another day."
  }
];

const CHAPTERS = [
  { num: "01", title: "Sanctuary" },
  { num: "02", title: "Residences" },
  { num: "03", title: "Guest Voices" },
  { num: "04", title: "Reserve" },
  { num: "05", title: "Estate" },
  { num: "06", title: "Concierge" }
];

export function GreenhouseCoorg() {
  const [stage, setStage] = useState<"loading" | "unfolding" | "open">("loading");
  const [activePage, setActivePage] = useState<number>(0);
  const [islandOpen, setIslandOpen] = useState<boolean>(false);

  const [roomIdx, setRoomIdx] = useState<number>(0);
  const [pickerOpen, setPickerOpen] = useState<boolean>(false);
  const [nights, setNights] = useState<number>(2);
  const [guests, setGuests] = useState<number>(2);

  const [exploreTab, setExploreTab] = useState<"estate" | "nearby">("estate");
  const [muted, setMuted] = useState<boolean>(true);
  const [reviewIdx, setReviewIdx] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const pageRefs = useRef<(HTMLElement | null)[]>([]);
  const railRef = useRef<HTMLDivElement | null>(null);
  const tabBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const pickerRef = useRef<HTMLDivElement | null>(null);
  const islandRef = useRef<HTMLDivElement | null>(null);

  const activeRoom = ROOMS[roomIdx] ?? ROOMS[0];

  useEffect(() => {
    const t1 = window.setTimeout(() => setStage("unfolding"), 880);
    const t2 = window.setTimeout(() => setStage("open"), 1500);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  // Gentle auto-rotate guest reviews so Page 01 & Page 03 feel alive
  useEffect(() => {
    const iv = window.setInterval(() => {
      setReviewIdx((i) => (i + 1) % REVIEWS.length);
    }, 4400);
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
            const v = videoRef.current;
            if (v) {
              if (idx === 2) {
                v.play().catch(() => {});
              } else {
                v.pause();
              }
            }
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

  const selectRoom = (idx: number, goToReserve = false) => {
    const rm = ROOMS[idx] ?? ROOMS[0];
    setRoomIdx(idx);
    setGuests(rm.defaultGuests);
    setPickerOpen(false);
    // Horizontally center the active pill inside the rail ONLY (never touches vertical window scroll!)
    const rail = railRef.current;
    const btn = tabBtnRefs.current[idx];
    if (rail && btn) {
      const targetLeft = btn.offsetLeft - rail.clientWidth / 2 + btn.offsetWidth / 2;
      rail.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
    if (goToReserve) jumpToPage(3);
  };

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    const next = !muted;
    v.muted = next;
    setMuted(next);
    if (!next) v.play().catch(() => {});
  };

  const directTotal = activeRoom.directInr * nights;

  const generalWaHref =
    "https://wa.me/919380695521?text=" +
    encodeURIComponent(
      "Hello Zayan, checking availability at Greenhouse Homestay Coorg."
    );

  const calcWaMessage = [
    `Hello Zayan,`,
    `Requesting a direct reservation at Greenhouse Homestay Coorg:`,
    `• Residence: ${activeRoom.name}`,
    `• Stay: ${nights} ${nights === 1 ? "Night" : "Nights"} · ${guests} ${guests === 1 ? "Guest" : "Guests"}`,
    `• Direct Estate Tariff: ₹${directTotal.toLocaleString("en-IN")}`
  ].join("\n");

  const calcWaHref = `https://wa.me/919380695521?text=${encodeURIComponent(calcWaMessage)}`;

  const yashveerWaHref =
    "https://wa.me/917398201362?text=" +
    encodeURIComponent(
      "Hi Yashveer, loved the Greenhouse Homestay Coorg flagship preview — let's take it live!"
    );

  return (
    <div className="gh-shell">
      <style>{`
        html:has(.gh-shell) {
          scroll-snap-type: y mandatory;
          scrollbar-width: none;
          background: #111D10;
        }
        html:has(.gh-shell)::-webkit-scrollbar {
          display: none;
        }
        .gh-shell {
          --gh-forest: #192B17;
          --gh-deep: #111D10;
          --gh-leaf: #3E5E1E;
          --gh-gold: #D9B471;
          --gh-moss: #EAEFE5;
          --gh-paper: #F7F5EE;
          --gh-card: #FCFBF8;
          --gh-ink: #151E14;
          --gh-muted: #5C6858;
          --gh-line: rgba(25, 43, 23, 0.11);
          position: relative;
          width: 100%;
          min-height: 100svh;
          background: var(--gh-deep);
          color: var(--gh-ink);
          font-family: var(--font-sans, 'Plus Jakarta Sans', system-ui, sans-serif);
        }

        /* 1. Minimal Luxury Coracle & Estate Preloader */
        .gh-loader {
          position: fixed;
          inset: 0;
          z-index: 200;
          background: #111D10;
          color: #F7F5EE;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 24px;
          transition: opacity 0.36s ease;
        }
        .gh-loader.is-done {
          opacity: 0;
          pointer-events: none;
        }
        .gh-loader-card {
          width: min(290px, 82vw);
          padding: 28px 22px 24px;
          border-radius: 24px;
          background: #172715;
          border: 1px solid rgba(217, 180, 113, 0.22);
          text-align: center;
        }
        .gh-boat-anim {
          animation: ghCoracleGlide 1.3s ease-in-out infinite alternate;
        }
        .gh-steam-anim {
          animation: ghSteamFloat 1.1s ease-in-out infinite alternate;
        }
        @keyframes ghCoracleGlide {
          0% { transform: translate3d(-4px, -1px, 0) rotate(-1deg); }
          100% { transform: translate3d(4px, 2px, 0) rotate(1deg); }
        }
        @keyframes ghSteamFloat {
          0% { opacity: 0.3; transform: translate3d(0, 2px, 0); }
          100% { opacity: 0.9; transform: translate3d(0, -3px, 0); }
        }
        .gh-progress-track {
          width: 100%;
          height: 2px;
          border-radius: 999px;
          background: rgba(247, 245, 238, 0.12);
          overflow: hidden;
          margin-top: 18px;
        }
        .gh-progress-bar {
          height: 100%;
          width: 100%;
          background: var(--gh-gold);
          transform-origin: left center;
          animation: ghFillProgress 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes ghFillProgress {
          from { transform: scaleX(0.06); }
          to { transform: scaleX(1); }
        }

        /* 2. Center-Card Unfold Reveal */
        .gh-unfold-stage {
          width: 100%;
        }
        .gh-unfold-stage.is-folded {
          height: 100svh;
          overflow: hidden;
          clip-path: inset(28% 33% 28% 33% round 26px);
          transform: scale(0.94);
        }
        @media (max-width: 640px) {
          .gh-unfold-stage.is-folded {
            clip-path: inset(25% 13% 25% 13% round 24px);
            transform: scale(0.94);
          }
        }
        .gh-unfold-stage.is-unfolding {
          height: 100svh;
          overflow: hidden;
          clip-path: inset(0% 0% 0% 0% round 0px);
          transform: scale(1);
          transition:
            clip-path 0.6s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .gh-unfold-stage.is-open {
          clip-path: none;
          transform: none;
        }

        /* 3. Short, Jewel-Like Dynamic Island */
        .gh-island-shell {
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
        .gh-island {
          pointer-events: auto;
          background: rgba(17, 29, 16, 0.95);
          color: #F7F5EE;
          border: 1px solid rgba(217, 180, 113, 0.24);
          box-shadow: 0 10px 26px rgba(0, 0, 0, 0.26);
          border-radius: 999px;
          width: fit-content;
          max-width: calc(100vw - 28px);
          overflow: hidden;
        }
        .gh-island.is-expanded {
          border-radius: 24px;
          width: min(320px, calc(100vw - 28px));
        }
        .gh-island-bar {
          min-height: 38px;
          padding: 4px 7px 4px 13px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          cursor: pointer;
          user-select: none;
        }
        .gh-island-dot {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: var(--gh-gold);
          flex-shrink: 0;
        }
        .gh-island-drawer {
          padding: 10px 12px 12px;
          border-top: 1px solid rgba(247, 245, 238, 0.09);
          display: grid;
          gap: 8px;
        }
        .gh-island-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 6px;
        }
        .gh-island-jump {
          appearance: none;
          border: 1px solid rgba(247, 245, 238, 0.1);
          background: rgba(247, 245, 238, 0.04);
          color: #F7F5EE;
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
        .gh-island-jump.is-current {
          background: rgba(217, 180, 113, 0.18);
          border-color: rgba(217, 180, 113, 0.5);
          color: #FFF;
        }

        /* 4. 100svh Luxury Folio Pages */
        .gh-deck {
          width: 100%;
        }
        .gh-page {
          position: relative;
          width: 100%;
          height: 100svh;
          min-height: 100svh;
          scroll-snap-align: start;
          padding: 56px clamp(10px, 2.5vw, 28px) 12px;
          box-sizing: border-box;
          display: flex;
        }
        .gh-sheet {
          width: 100%;
          max-width: 1080px;
          height: 100%;
          margin: 0 auto;
          background: var(--gh-paper);
          border: 1px solid rgba(25, 43, 23, 0.12);
          border-radius: 26px;
          padding: clamp(16px, 2.8vh, 34px) clamp(16px, 3.6vw, 44px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          box-sizing: border-box;
        }
        .gh-sheet-alt {
          background: #F0EDE4;
        }

        .gh-folio-kicker {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 2px;
          font-family: var(--font-mono, monospace);
          text-transform: uppercase;
          letter-spacing: 0.12em;
        }
        .gh-kicker-num {
          font-size: 0.6rem;
          color: var(--gh-muted);
          font-weight: 500;
        }
        .gh-kicker-label {
          font-size: 0.66rem;
          color: var(--gh-leaf);
          font-weight: 600;
        }
        .gh-page-h {
          font-family: var(--font-serif, 'Instrument Serif', Georgia, serif);
          font-weight: 400;
          font-size: clamp(1.85rem, 4vw, 3.05rem);
          line-height: 1.04;
          letter-spacing: -0.02em;
          margin: 5px 0 0;
          color: var(--gh-ink);
        }
        .gh-page-h em {
          font-style: italic;
          color: var(--gh-leaf);
        }

        .gh-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 44px;
          padding: 0 22px;
          border-radius: 999px;
          background: var(--gh-forest);
          color: #F7F5EE;
          font-weight: 600;
          font-size: 0.84rem;
          letter-spacing: 0.01em;
          text-decoration: none;
          border: none;
          cursor: pointer;
          white-space: nowrap;
          transition: transform 0.18s ease, background-color 0.2s ease;
        }
        .gh-btn-primary:active {
          transform: scale(0.97);
        }
        .gh-btn-ghost {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-height: 44px;
          padding: 0 18px;
          border-radius: 999px;
          background: transparent;
          color: var(--gh-ink);
          border: 1px solid rgba(25, 43, 23, 0.2);
          font-weight: 600;
          font-size: 0.84rem;
          text-decoration: none;
          cursor: pointer;
          white-space: nowrap;
          transition: transform 0.18s ease, background-color 0.2s ease, border-color 0.2s ease;
        }
        .gh-btn-ghost:hover {
          background: rgba(25, 43, 23, 0.05);
          border-color: var(--gh-forest);
        }
        .gh-btn-ghost:active {
          transform: scale(0.94);
        }

        /* Tactile Recessed Luxury Residence Rail + Smooth Transitions */
        .gh-lux-rail {
          position: relative;
          display: flex;
          align-items: center;
          gap: 4px;
          overflow-x: auto;
          scrollbar-width: none;
          margin-top: 10px;
          padding: 4px;
          border-radius: 999px;
          background: rgba(25, 43, 23, 0.06);
          border: 1px solid rgba(25, 43, 23, 0.08);
        }
        .gh-lux-rail::-webkit-scrollbar { display: none; }

        .gh-lux-tab {
          appearance: none;
          border: 1px solid transparent;
          background: transparent;
          color: var(--gh-muted);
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
        .gh-lux-tab:hover {
          color: var(--gh-ink);
        }
        .gh-lux-tab:active {
          transform: scale(0.95);
        }
        .gh-lux-tab.is-active {
          background: var(--gh-forest);
          color: #F7F5EE;
          border-color: rgba(217, 180, 113, 0.35);
          box-shadow: 0 6px 16px rgba(25, 43, 23, 0.2);
        }
        .gh-lux-tab-num {
          font-family: var(--font-mono, monospace);
          font-size: 0.64rem;
          opacity: 0.55;
        }
        .gh-lux-tab.is-active .gh-lux-tab-num {
          color: var(--gh-gold);
          opacity: 1;
        }

        /* Leica Slide Crossfade & Scale-Settle on Residence Switch */
        .gh-room-stage {
          animation: ghSlideSettle 0.42s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .gh-room-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          animation: ghPhotoZoom 0.52s cubic-bezier(0.22, 1, 0.36, 1);
        }
        @keyframes ghSlideSettle {
          from { opacity: 0.35; transform: translate3d(0, 6px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        @keyframes ghPhotoZoom {
          from { transform: scale(1.045); }
          to { transform: scale(1); }
        }

        /* Guest Quote Fade */
        .gh-quote-fade {
          animation: ghQuoteIn 0.38s ease;
        }
        @keyframes ghQuoteIn {
          from { opacity: 0.25; transform: translate3d(0, 4px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }

        .gh-pill-tab {
          appearance: none;
          border: 1px solid var(--gh-line);
          background: var(--gh-card);
          color: var(--gh-ink);
          padding: 7px 14px;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 500;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
          transition: background-color 0.22s ease, color 0.22s ease, transform 0.16s ease;
        }
        .gh-pill-tab:active { transform: scale(0.95); }
        .gh-pill-tab.is-active {
          background: var(--gh-forest);
          border-color: var(--gh-forest);
          color: #F7F5EE;
        }

        .gh-picker-wrap {
          position: relative;
          width: 100%;
        }
        .gh-picker-trigger {
          width: 100%;
          appearance: none;
          background: var(--gh-card);
          border: 1px solid rgba(25, 43, 23, 0.2);
          border-radius: 16px;
          padding: 11px 15px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          text-align: left;
          cursor: pointer;
        }
        .gh-picker-menu {
          position: absolute;
          top: calc(100% + 6px);
          left: 0;
          right: 0;
          z-index: 70;
          background: #FFFFFF;
          border: 1px solid rgba(25, 43, 23, 0.16);
          border-radius: 16px;
          box-shadow: 0 16px 36px rgba(15, 26, 14, 0.16);
          max-height: 230px;
          overflow-y: auto;
          padding: 6px;
        }
        .gh-picker-opt {
          width: 100%;
          appearance: none;
          border: none;
          background: transparent;
          padding: 9px 11px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          text-align: left;
          cursor: pointer;
        }
        .gh-picker-opt.is-picked {
          background: var(--gh-moss);
        }

        .gh-split {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: clamp(16px, 3vw, 38px);
          align-items: center;
        }
        .gh-exp-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        @media (max-width: 820px) {
          .gh-split {
            grid-template-columns: minmax(0, 1fr);
            align-items: start;
            gap: 12px;
          }
          .gh-exp-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 8px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .gh-loader { display: none; }
          .gh-unfold-stage.is-folded { clip-path: none; transform: none; }
          .gh-room-stage, .gh-room-photo, .gh-quote-fade { animation: none; }
        }
      `}</style>

      {/* STAGE 1: Luxury Coracle & Estate Preloader */}
      {stage !== "open" && (
        <div className={`gh-loader ${stage !== "loading" ? "is-done" : ""}`} aria-hidden="true">
          <div className="gh-loader-card">
            <svg width="96" height="76" viewBox="0 0 128 100" fill="none" style={{ margin: "0 auto" }}>
              <path
                className="gh-steam-anim"
                d="M52 22c0-5 5-6 5-11M64 19c0-5 5-6 5-11M76 22c0-5 5-6 5-11"
                stroke="#D9B471"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M44 44L64 29L84 44"
                stroke="#F7F5EE"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <g className="gh-boat-anim">
                <path
                  d="M30 58C36 74 92 74 98 58H30Z"
                  fill="#2B4423"
                  stroke="#D9B471"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path d="M76 46L92 72" stroke="#F7F5EE" strokeWidth="2.2" strokeLinecap="round" />
              </g>
              <path
                d="M18 80C32 76 46 84 60 80C74 76 88 84 102 80"
                stroke="rgba(247,245,238,0.45)"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>

            <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.45rem", marginTop: 8, letterSpacing: "-0.01em" }}>
              Greenhouse
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.16em", color: "#D9B471", marginTop: 4 }}>
              COORG · EST. DUBARE ROAD
            </div>
            <div className="gh-progress-track">
              <div className="gh-progress-bar" />
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: Short, Jewel-Like Dynamic Island */}
      <div className="gh-island-shell">
        <div className={`gh-island ${islandOpen ? "is-expanded" : ""}`} ref={islandRef}>
          <div
            className="gh-island-bar"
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
              <span className="gh-island-dot" />
              <span style={{ fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.01em", whiteSpace: "nowrap" }}>
                Greenhouse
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
                  background: "#D9B471",
                  color: "#151E14",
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
            <div className="gh-island-drawer">
              <div className="gh-island-grid">
                {CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.num}
                    type="button"
                    className={`gh-island-jump ${activePage === idx ? "is-current" : ""}`}
                    onClick={() => jumpToPage(idx)}
                  >
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", color: "#D9B471" }}>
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
                    background: "#D9B471",
                    color: "#151E14",
                    fontSize: "0.74rem",
                    fontWeight: 700,
                    textDecoration: "none"
                  }}
                >
                  <MessageCircle size={13} />
                  <span>Concierge</span>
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
                    border: "1px solid rgba(247,245,238,0.2)",
                    color: "#F7F5EE",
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
                <Link href="/preview/greenhouse-coorg/privacy" style={{ color: "#F7F5EE" }}>
                  Guest Policy
                </Link>
                <span>Dubare Rd · Coorg</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* STAGE 3: Whisper-Quiet Luxury 6-Page Folio */}
      <div
        className={`gh-unfold-stage ${
          stage === "loading"
            ? "is-folded"
            : stage === "unfolding"
            ? "is-unfolding"
            : "is-open"
        }`}
      >
        <div className="gh-deck">
          {/* ================= PAGE 01 / 06: THE SANCTUARY + FRONT-PAGE GUEST VOICE ================= */}
          <section
            className="gh-page"
            data-idx={0}
            ref={(el) => {
              pageRefs.current[0] = el;
            }}
          >
            <div className="gh-sheet">
              <div>
                <div className="gh-folio-kicker">
                  <span className="gh-kicker-num">01 / 06</span>
                  <span className="gh-kicker-label">DUBARE ROAD · COORG</span>
                </div>
                <h1 className="gh-page-h" style={{ fontSize: "clamp(2.05rem, 4.8vw, 3.65rem)", marginTop: 6 }}>
                  Five acres of <em>coffee-estate</em> calm.
                </h1>
              </div>

              <div
                style={{
                  borderRadius: 22,
                  overflow: "hidden",
                  border: "1px solid var(--gh-line)",
                  background: "#FFF"
                }}
              >
                <img
                  src="/images/greenhouse/gallery-banner.webp"
                  alt="Greenhouse Homestay Coorg — Canopy Tree & Estate Cottage"
                  fetchPriority="high"
                  style={{
                    width: "100%",
                    height: "clamp(195px, 34svh, 340px)",
                    objectFit: "cover",
                    display: "block"
                  }}
                />

                {/* Visible Guest Review Bar Right on Page 01! */}
                <button
                  type="button"
                  onClick={() => jumpToPage(2)}
                  style={{
                    width: "100%",
                    appearance: "none",
                    border: "none",
                    borderTop: "1px solid var(--gh-line)",
                    background: "var(--gh-card)",
                    padding: "11px 16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 10,
                    textAlign: "left",
                    cursor: "pointer"
                  }}
                >
                  <div key={REVIEWS[reviewIdx].by} className="gh-quote-fade" style={{ minWidth: 0 }}>
                    <div style={{ fontSize: "0.66rem", fontWeight: 700, letterSpacing: "0.08em", color: "var(--gh-leaf)" }}>
                      ★★★★★ · 303 REVIEWS · {REVIEWS[reviewIdx].by.toUpperCase()}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "0.96rem",
                        lineHeight: 1.25,
                        color: "var(--gh-ink)",
                        marginTop: 3
                      }}
                    >
                      &ldquo;{REVIEWS[reviewIdx].short}&rdquo;
                    </div>
                  </div>
                  <ChevronRight size={15} style={{ flexShrink: 0, color: "var(--gh-muted)" }} />
                </button>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                <div style={{ display: "flex", gap: 8 }}>
                  <button type="button" className="gh-btn-primary" onClick={() => jumpToPage(1)}>
                    <span>View Residences</span>
                    <ArrowDown size={15} />
                  </button>
                  <a href={generalWaHref} target="_blank" rel="noopener noreferrer" className="gh-btn-ghost">
                    <span>Concierge</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* ================= PAGE 02 / 06: RESIDENCES (TACTILE LUXURY RAIL + TRANSITIONS) ================= */}
          <section
            className="gh-page"
            data-idx={1}
            ref={(el) => {
              pageRefs.current[1] = el;
            }}
          >
            <div className="gh-sheet gh-sheet-alt">
              <div>
                <div className="gh-folio-kicker">
                  <span className="gh-kicker-num">02 / 06</span>
                  <span className="gh-kicker-label">RESIDENCES</span>
                </div>
                <h2 className="gh-page-h">
                  Seven stays across <em>the plantation.</em>
                </h2>

                {/* Tactile Segmented Capsule Rail with Auto-Center & Gold Numerals */}
                <div className="gh-lux-rail" ref={railRef} role="tablist" aria-label="Choose residence">
                  {ROOMS.map((r, i) => (
                    <button
                      key={r.id}
                      ref={(el) => {
                        tabBtnRefs.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={roomIdx === i}
                      className={`gh-lux-tab ${roomIdx === i ? "is-active" : ""}`}
                      onClick={() => selectRoom(i, false)}
                    >
                      <span className="gh-lux-tab-num">{r.num}</span>
                      <span>{r.shortTab}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Animated Leica-Slide Stage on Room Change */}
              <div
                key={activeRoom.id}
                className="gh-split gh-room-stage"
                style={{
                  background: "var(--gh-card)",
                  border: "1px solid var(--gh-line)",
                  borderRadius: 22,
                  padding: "clamp(14px, 2.2vw, 24px)"
                }}
              >
                <div style={{ position: "relative", borderRadius: 16, overflow: "hidden", height: "clamp(195px, 30svh, 295px)" }}>
                  <img
                    src={activeRoom.image}
                    alt={activeRoom.name}
                    className="gh-room-photo"
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: 12,
                      left: 12,
                      background: "rgba(21,30,20,0.82)",
                      color: "#F7F5EE",
                      fontSize: "0.66rem",
                      letterSpacing: "0.04em",
                      padding: "5px 11px",
                      borderRadius: 999
                    }}
                  >
                    {activeRoom.tag}
                  </span>
                </div>

                <div style={{ display: "grid", gap: 14 }}>
                  <div>
                    <div style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.5rem, 2.6vw, 2rem)", lineHeight: 1.1 }}>
                      {activeRoom.name}
                    </div>
                    <div style={{ fontSize: "0.8rem", color: "var(--gh-muted)", marginTop: 6 }}>
                      {activeRoom.spec}
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                    <span style={{ fontFamily: "var(--font-serif)", fontSize: "2rem", color: "var(--gh-forest)" }}>
                      ₹{activeRoom.directInr.toLocaleString("en-IN")}
                    </span>
                    <span style={{ fontSize: "0.78rem", color: "var(--gh-muted)" }}>
                      / night · Breakfast included
                    </span>
                  </div>

                  <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" className="gh-btn-primary" style={{ flex: 1 }} onClick={() => jumpToPage(3)}>
                      <span>Reserve Residence</span>
                    </button>
                    <button
                      type="button"
                      className="gh-btn-ghost"
                      style={{ width: 44, padding: 0 }}
                      onClick={() => selectRoom((roomIdx - 1 + ROOMS.length) % ROOMS.length)}
                      aria-label="Previous residence"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="gh-btn-ghost"
                      style={{ width: 44, padding: 0 }}
                      onClick={() => selectRoom((roomIdx + 1) % ROOMS.length)}
                      aria-label="Next residence"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 03 / 06: GUEST VOICES & COORG FILM (BROUGHT UP!) ================= */}
          <section
            className="gh-page"
            data-idx={2}
            ref={(el) => {
              pageRefs.current[2] = el;
            }}
          >
            <div className="gh-sheet">
              <div>
                <div className="gh-folio-kicker">
                  <span className="gh-kicker-num">03 / 06</span>
                  <span className="gh-kicker-label">GUEST VOICES · 4.4★ (303 REVIEWS)</span>
                </div>
                <h2 className="gh-page-h">
                  Loved by <em>300+ Coorg guests.</em>
                </h2>
              </div>

              <div className="gh-split">
                {/* Prominent Editorial Guest Review Stage */}
                <div
                  style={{
                    background: "var(--gh-card)",
                    border: "1px solid var(--gh-line)",
                    borderRadius: 22,
                    padding: "clamp(18px, 2.8vw, 28px)",
                    display: "grid",
                    gap: 14
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ color: "#B6842D", fontSize: "0.86rem", letterSpacing: "0.08em" }}>
                      ★★★★★
                    </span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "var(--gh-muted)" }}>
                      VERIFIED GOOGLE REVIEW
                    </span>
                  </div>

                  <p
                    key={REVIEWS[reviewIdx].by}
                    className="gh-quote-fade"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(1.22rem, 2.1vw, 1.58rem)",
                      lineHeight: 1.32,
                      margin: 0,
                      color: "var(--gh-ink)"
                    }}
                  >
                    &ldquo;{REVIEWS[reviewIdx].text}&rdquo;
                  </p>

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 4 }}>
                    <div style={{ fontSize: "0.76rem", fontWeight: 600, color: "var(--gh-forest)" }}>
                      {REVIEWS[reviewIdx].by}{" "}
                      <span style={{ fontWeight: 400, color: "var(--gh-muted)" }}>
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
                            background: idx === reviewIdx ? "var(--gh-forest)" : "rgba(25,43,23,0.18)",
                            cursor: "pointer",
                            padding: 0,
                            transition: "width 0.25s ease, background-color 0.25s ease"
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Misty Coorg Walkthrough Film */}
                <div
                  style={{
                    position: "relative",
                    borderRadius: 20,
                    overflow: "hidden",
                    height: "clamp(185px, 28svh, 295px)",
                    background: "#142012"
                  }}
                >
                  <video
                    ref={videoRef}
                    src="/videos/walkthrough-pine-cottage.mp4"
                    poster="/images/poster-pine-cottage.webp"
                    muted={muted}
                    loop
                    playsInline
                    preload="metadata"
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                  <button
                    type="button"
                    onClick={toggleSound}
                    style={{
                      position: "absolute",
                      bottom: 12,
                      right: 12,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      minHeight: 36,
                      padding: "0 14px",
                      borderRadius: 999,
                      border: "1px solid rgba(255,255,255,0.28)",
                      background: muted ? "rgba(17,29,16,0.82)" : "#3E5E1E",
                      color: "#F7F5EE",
                      fontSize: "0.74rem",
                      fontWeight: 500,
                      cursor: "pointer"
                    }}
                  >
                    {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                    <span>{muted ? "Ambient Sound" : "Playing"}</span>
                  </button>
                </div>
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 04 / 06: DIRECT RESERVATION ================= */}
          <section
            className="gh-page"
            data-idx={3}
            ref={(el) => {
              pageRefs.current[3] = el;
            }}
          >
            <div className="gh-sheet gh-sheet-alt">
              <div>
                <div className="gh-folio-kicker">
                  <span className="gh-kicker-num">04 / 06</span>
                  <span className="gh-kicker-label">PRIVATE RESERVATION</span>
                </div>
                <h2 className="gh-page-h">
                  Book directly <em>with the estate.</em>
                </h2>
              </div>

              <div className="gh-split">
                <div style={{ display: "grid", gap: 16 }}>
                  <div className="gh-picker-wrap" ref={pickerRef}>
                    <span style={{ display: "block", fontSize: "0.72rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--gh-muted)", marginBottom: 6 }}>
                      Residence
                    </span>
                    <button
                      type="button"
                      className="gh-picker-trigger"
                      onClick={() => setPickerOpen((o) => !o)}
                      aria-expanded={pickerOpen}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: "0.94rem", fontWeight: 600, color: "var(--gh-ink)" }}>
                          {activeRoom.name}
                        </div>
                        <div style={{ fontSize: "0.76rem", color: "var(--gh-muted)", marginTop: 2 }}>
                          ₹{activeRoom.directInr.toLocaleString("en-IN")} / night · Up to {activeRoom.maxGuests} guests
                        </div>
                      </div>
                      <ChevronDown
                        size={17}
                        style={{
                          flexShrink: 0,
                          color: "var(--gh-forest)",
                          transform: pickerOpen ? "rotate(180deg)" : "none",
                          transition: "transform 0.2s ease"
                        }}
                      />
                    </button>

                    {pickerOpen && (
                      <div className="gh-picker-menu" role="listbox">
                        {ROOMS.map((r, i) => (
                          <button
                            key={r.id}
                            type="button"
                            className={`gh-picker-opt ${i === roomIdx ? "is-picked" : ""}`}
                            onClick={() => selectRoom(i, false)}
                          >
                            <div>
                              <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--gh-ink)" }}>
                                {r.name}
                              </div>
                              <div style={{ fontSize: "0.72rem", color: "var(--gh-muted)" }}>
                                Up to {r.maxGuests} guests
                              </div>
                            </div>
                            <strong style={{ fontSize: "0.84rem", color: "var(--gh-forest)", whiteSpace: "nowrap" }}>
                              ₹{r.directInr.toLocaleString("en-IN")}
                            </strong>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 12 }}>
                    <div>
                      <span style={{ display: "block", fontSize: "0.72rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--gh-muted)", marginBottom: 6 }}>
                        Nights
                      </span>
                      <div style={{ display: "flex", gap: 6 }}>
                        {[1, 2, 3, 4].map((n) => (
                          <button
                            key={n}
                            type="button"
                            className={`gh-pill-tab ${nights === n ? "is-active" : ""}`}
                            style={{ flex: 1, padding: "9px 0" }}
                            onClick={() => setNights(n)}
                          >
                            {n}N
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span style={{ display: "block", fontSize: "0.72rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--gh-muted)", marginBottom: 6 }}>
                        Guests
                      </span>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          background: "var(--gh-card)",
                          border: "1px solid var(--gh-line)",
                          borderRadius: 999,
                          padding: "4px 6px"
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.max(1, g - 1))}
                          aria-label="Decrease guests"
                          style={{ width: 28, height: 28, borderRadius: 999, border: "none", background: "var(--gh-moss)", cursor: "pointer", display: "grid", placeItems: "center" }}
                        >
                          <Minus size={13} />
                        </button>
                        <strong style={{ fontSize: "0.9rem" }}>{guests}</strong>
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.min(activeRoom.maxGuests, g + 1))}
                          aria-label="Increase guests"
                          style={{ width: 28, height: 28, borderRadius: 999, border: "none", background: "var(--gh-moss)", cursor: "pointer", display: "grid", placeItems: "center" }}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    background: "var(--gh-forest)",
                    color: "#F7F5EE",
                    borderRadius: 22,
                    padding: "clamp(20px, 3vw, 28px)",
                    display: "grid",
                    gap: 16
                  }}
                >
                  <div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", letterSpacing: "0.12em", color: "#D9B471" }}>
                      PRIVILEGED DIRECT TARIFF
                    </div>
                    <div style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.2rem, 4vw, 2.9rem)", lineHeight: 1.05, marginTop: 6 }}>
                      ₹{directTotal.toLocaleString("en-IN")}
                    </div>
                    <div style={{ fontSize: "0.78rem", opacity: 0.78, marginTop: 4 }}>
                      {nights} {nights === 1 ? "night" : "nights"} · Inclusive of breakfast &amp; taxes
                    </div>
                  </div>

                  <div style={{ display: "grid", gap: 8 }}>
                    <a
                      href={calcWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gh-btn-primary"
                      style={{ background: "#D9B471", color: "#151E14", width: "100%" }}
                    >
                      <MessageCircle size={15} />
                      <span>Confirm with Host Zayan</span>
                    </a>
                    <a
                      href={activeRoom.zotelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 7,
                        minHeight: 42,
                        borderRadius: 999,
                        border: "1px solid rgba(247,245,238,0.24)",
                        color: "#F7F5EE",
                        textDecoration: "none",
                        fontSize: "0.8rem",
                        fontWeight: 500
                      }}
                    >
                      <Calendar size={14} />
                      <span>Instant UPI Calendar</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </div>

              <div />
            </div>
          </section>

          {/* ================= PAGE 05 / 06: ESTATE & TRAILS ================= */}
          <section
            className="gh-page"
            data-idx={4}
            ref={(el) => {
              pageRefs.current[4] = el;
            }}
          >
            <div className="gh-sheet">
              <div>
                <div className="gh-folio-kicker">
                  <span className="gh-kicker-num">05 / 06</span>
                  <span className="gh-kicker-label">EXPERIENCES</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10, marginTop: 4 }}>
                  <h2 className="gh-page-h">
                    Life on <em>the estate.</em>
                  </h2>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button
                      type="button"
                      className={`gh-pill-tab ${exploreTab === "estate" ? "is-active" : ""}`}
                      onClick={() => setExploreTab("estate")}
                    >
                      On Estate
                    </button>
                    <button
                      type="button"
                      className={`gh-pill-tab ${exploreTab === "nearby" ? "is-active" : ""}`}
                      onClick={() => setExploreTab("nearby")}
                    >
                      Around Dubare
                    </button>
                  </div>
                </div>
              </div>

              <div className="gh-exp-grid">
                {exploreTab === "estate"
                  ? EXPERIENCES.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.title}
                          style={{
                            background: "var(--gh-card)",
                            border: "1px solid var(--gh-line)",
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
                              <Icon size={13} color="#3E5E1E" style={{ flexShrink: 0 }} />
                              <span>{item.title}</span>
                            </div>
                            <div style={{ fontSize: "0.75rem", color: "var(--gh-muted)", marginTop: 2 }}>
                              {item.sub}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  : NEARBY.map((place) => (
                      <div
                        key={place.title}
                        style={{
                          background: "var(--gh-card)",
                          border: "1px solid var(--gh-line)",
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
                          <div style={{ fontSize: "0.76rem", color: "var(--gh-muted)", marginTop: 2 }}>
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
            className="gh-page"
            data-idx={5}
            ref={(el) => {
              pageRefs.current[5] = el;
            }}
          >
            <div className="gh-sheet gh-sheet-alt">
              <div>
                <div className="gh-folio-kicker">
                  <span className="gh-kicker-num">06 / 06</span>
                  <span className="gh-kicker-label">CONCIERGE</span>
                </div>
                <h2 className="gh-page-h">
                  Dubare Road, <em>Kushalnagar.</em>
                </h2>
              </div>

              <div className="gh-split">
                <div style={{ display: "grid", gap: 8 }}>
                  {FAQS.map((f, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={f.q}
                        style={{
                          background: "var(--gh-card)",
                          border: "1px solid var(--gh-line)",
                          borderRadius: 16,
                          padding: "13px 16px"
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
                            fontSize: "0.86rem",
                            fontWeight: 600,
                            color: "var(--gh-ink)",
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
                          <p style={{ margin: "8px 0 0", fontSize: "0.79rem", color: "var(--gh-muted)", lineHeight: 1.5 }}>
                            {f.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div
                  style={{
                    background: "var(--gh-forest)",
                    color: "#F7F5EE",
                    borderRadius: 22,
                    padding: "clamp(20px, 3vw, 28px)",
                    display: "grid",
                    gap: 16
                  }}
                >
                  <div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", letterSpacing: "0.12em", color: "#D9B471" }}>
                      ESTATE DESK
                    </div>
                    <p style={{ margin: "8px 0 0", fontSize: "0.85rem", opacity: 0.88, lineHeight: 1.55 }}>
                      Greenhouse Homestay · Dubare Road, near Elephant Camp,
                      Kushalnagar, Coorg 571234
                    </p>
                  </div>

                  <div style={{ display: "grid", gap: 8 }}>
                    <a
                      href={generalWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gh-btn-primary"
                      style={{ background: "#D9B471", color: "#151E14", width: "100%" }}
                    >
                      <MessageCircle size={15} />
                      <span>WhatsApp Host Zayan</span>
                    </a>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                      <a
                        href="tel:+919380695521"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 6,
                          minHeight: 40,
                          borderRadius: 999,
                          border: "1px solid rgba(247,245,238,0.22)",
                          color: "#F7F5EE",
                          textDecoration: "none",
                          fontSize: "0.79rem",
                          fontWeight: 500
                        }}
                      >
                        <Phone size={13} />
                        <span>Call Desk</span>
                      </a>
                      <a
                        href="https://maps.google.com/?cid=6915589598049962417"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 6,
                          minHeight: 40,
                          borderRadius: 999,
                          border: "1px solid rgba(247,245,238,0.22)",
                          color: "#F7F5EE",
                          textDecoration: "none",
                          fontSize: "0.79rem",
                          fontWeight: 500
                        }}
                      >
                        <MapPin size={13} />
                        <span>Directions</span>
                      </a>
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
