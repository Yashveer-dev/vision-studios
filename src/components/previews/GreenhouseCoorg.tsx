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
  Compass,
  Film,
  Flame,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
  Trees,
  Utensils,
  Volume2,
  VolumeX,
  X
} from "lucide-react";

interface RoomCategory {
  id: string;
  shortTab: string;
  tierBadge: string;
  name: string;
  bed: string;
  maxGuests: number;
  defaultGuests: number;
  splitBasis: number;
  directInr: number;
  otaInr: number;
  image: string;
  summary: string;
  perks: string[];
  zotelUrl: string;
}

const ROOMS: RoomCategory[] = [
  {
    id: "estate-cottage",
    shortTab: "Forest Cottage",
    tierBadge: "Most Loved · Private Forest Cottage",
    name: "Private Coffee Estate Cottage",
    bed: "King Bed · Red-Tile Roof · Attached Western Bath",
    maxGuests: 3,
    defaultGuests: 2,
    splitBasis: 2,
    directInr: 2940,
    otaInr: 3675,
    image: "/images/greenhouse/room-cottage.webp",
    summary:
      "Tucked beneath silver-oak & coffee trees in a quiet plantation zone — private sit-out veranda, 24/7 hot geyser, and birdsong at dawn.",
    perks: ["Free Breakfast", "Quiet Couple Zone", "24/7 Hot Geyser"],
    zotelUrl: "https://www.zotel.ai/hotels/greenhouse-homestay"
  },
  {
    id: "balcony-king",
    shortTab: "Balcony King",
    tierBadge: "Sunset Lake & Plantation View",
    name: "Plantation Balcony King Room",
    bed: "King Bed · Private View Balcony · Western Bath",
    maxGuests: 3,
    defaultGuests: 2,
    splitBasis: 2,
    directInr: 2688,
    otaInr: 3360,
    image: "/images/greenhouse/room-balcony.webp",
    summary:
      "Elevated private balcony overlooking misty greenery and sunset skies — guest favourite for slow Coorg filter coffee at dusk.",
    perks: ["Private Balcony", "Free Breakfast", "WFH WiFi"],
    zotelUrl: "https://www.zotel.ai/hotels/greenhouse-homestay"
  },
  {
    id: "deluxe-queen",
    shortTab: "Deluxe Queen",
    tierBadge: "Smart Couple Escape",
    name: "Deluxe Estate Queen Room",
    bed: "Queen Bed · Attached Western Bath & Geyser",
    maxGuests: 3,
    defaultGuests: 2,
    splitBasis: 2,
    directInr: 2688,
    otaInr: 3360,
    image: "/images/greenhouse/room-deluxe.webp",
    summary:
      "Spotless, peaceful room steps from our open-air Kodava dining pavilion, garden lawn, and 5-acre plantation walk.",
    perks: ["₹1,344/guest (for 2)", "Free Breakfast", "Gated Parking"],
    zotelUrl: "https://www.zotel.ai/hotels/greenhouse-homestay"
  },
  {
    id: "family-3bhk",
    shortTab: "3BHK Family",
    tierBadge: "3 Private Bedrooms · Up to 9 Guests",
    name: "3BHK Private Family Residence",
    bed: "3 Bedrooms · Living Hall · Attached Western Baths",
    maxGuests: 9,
    defaultGuests: 6,
    splitBasis: 6,
    directInr: 9629,
    otaInr: 12036,
    image: "/images/greenhouse/room-3bhk.webp",
    summary:
      "Three separate bedrooms under one roof — built for parents, kids & grandparents travelling together near Dubare.",
    perks: ["Elder-Friendly", "Pure-Veg & Kodava Food", "Up to 9 Guests"],
    zotelUrl: "https://www.zotel.ai/hotels/greenhouse-homestay"
  },
  {
    id: "family-5",
    shortTab: "5-Share Suite",
    tierBadge: "Single-Suite Family Stay · Up to 6",
    name: "Family 5-Sharing Suite",
    bed: "Multi-Bed Family Suite · Attached Bath & Geyser",
    maxGuests: 6,
    defaultGuests: 5,
    splitBasis: 5,
    directInr: 9440,
    otaInr: 11800,
    image: "/images/greenhouse/room-5share.webp",
    summary:
      "Generous single-suite layout so parents and children stay together with 100% privacy, power backup & doorstep parking.",
    perks: ["Kids <6 Free", "24/7 Caretaker", "Free Breakfast"],
    zotelUrl: "https://www.zotel.ai/hotels/greenhouse-homestay"
  },
  {
    id: "cottage-6",
    shortTab: "6-Share Group",
    tierBadge: "Friends & Road-Trip Favourite · Up to 9",
    name: "Cottage 6-Sharing Group Retreat",
    bed: "Group King Layout · Attached Bath · Lawn Access",
    maxGuests: 9,
    defaultGuests: 7,
    splitBasis: 9,
    directInr: 9440,
    otaInr: 11800,
    image: "/images/greenhouse/room-6share.webp",
    summary:
      "Built for Bengaluru & Mysuru friend groups — step right onto the lawn for badminton, cricket, BBQ & bonfire nights.",
    perks: ["₹1,049/guest (for 9)", "Cricket & Badminton", "Bonfire Zone"],
    zotelUrl: "https://www.zotel.ai/hotels/greenhouse-homestay"
  },
  {
    id: "entire-villa",
    shortTab: "6BR Full Villa",
    tierBadge: "Exclusive Buyout · Up to 18 Guests",
    name: "Entire 6-Bedroom Estate Villa",
    bed: "6 Bedrooms · 6 Baths · Private Lawn & Bonfire",
    maxGuests: 18,
    defaultGuests: 14,
    splitBasis: 16,
    directInr: 47200,
    otaInr: 59000,
    image: "/images/greenhouse/room-villa.webp",
    summary:
      "Reserve the entire 6-bedroom villa, private garden lawn & dedicated campfire arena exclusively for your reunion or offsite.",
    perks: ["Save ₹11,800/night", "100% Private Lawn", "Up to 18 Guests"],
    zotelUrl: "https://www.zotel.ai/hotels/greenhouse-homestay"
  }
];

const EXPERIENCES = [
  {
    title: "Pure-Veg & Kodava Kitchen",
    sub: "Free breakfast · Fresh meals & kids' food to order",
    img: "/images/greenhouse/exp-dining.webp",
    icon: Utensils
  },
  {
    title: "Starlit Campfire & Music",
    sub: "Garden bonfire circle (10 PM Kodagu quiet hours)",
    img: "/images/greenhouse/exp-campfire.webp",
    icon: Flame
  },
  {
    title: "Live Veg & Non-Veg BBQ",
    sub: "Smoky outdoor grills served hot beside the fire",
    img: "/images/greenhouse/exp-bbq.webp",
    icon: Sparkles
  },
  {
    title: "5-Acre Plantation Walk",
    sub: "Guided morning coffee & pepper trail on estate",
    img: "/images/greenhouse/exp-plantation.webp",
    icon: Trees
  },
  {
    title: "4x4 Forest Jeep Safari",
    sub: "Off-road ridge & stream trails curated by Zayan",
    img: "/images/greenhouse/exp-jeep.webp",
    icon: Compass
  },
  {
    title: "Trekking, Cricket & Badminton",
    sub: "Guided treks + lawn cricket, badminton & board games",
    img: "/images/greenhouse/exp-trekking.webp",
    icon: MapPin
  }
];

const NEARBY = [
  {
    title: "Dubare Elephant River Camp",
    sub: "1.2 km (3 min) · Feed & watch elephants on the Cauvery",
    img: "/images/greenhouse/near-dubare.webp"
  },
  {
    title: "Kaveri Nisargadhama Island",
    sub: "6.5 km (12 min) · Hanging rope bridge, bamboo & deer park",
    img: "/images/greenhouse/near-nisargadhama.webp"
  },
  {
    title: "Kushalnagar & Golden Temple",
    sub: "9 km (15 min tarmac) · NH-275 highway & Bylakuppe",
    img: "/images/greenhouse/estate-view.webp"
  },
  {
    title: "Harangi Backwaters & Madikeri",
    sub: "14 km / 28 km · Sunset reservoir, Raja's Seat & Abbey Falls",
    img: "/images/greenhouse/near-harangi.webp"
  }
];

const FAQS = [
  {
    q: "What meals are included, and do you serve Pure-Veg & Kids' meals?",
    a: "Complimentary freshly cooked breakfast and morning estate filter coffee/tea are included. Both pure-veg South Indian and homestyle Kodava non-veg lunches, dinners, and evening BBQs are prepared fresh to order (mild kids' meals & warm milk available)."
  },
  {
    q: "Is the estate comfortable for seniors, couples & WFH?",
    a: "Yes — smooth sedan-friendly tarmac road off Kushalnagar/NH-275, doorstep gated parking, attached Western baths with 24/7 hot geysers, power backup, estate WiFi, and quiet couple cottages separated from the bonfire lawn."
  },
  {
    q: "What are check-in/out timings & reschedule terms?",
    a: "Check-in is 1:00 PM (13:00) and check-out is 11:00 AM. Direct WhatsApp bookings with Host Zayan include complimentary 72-hour date reschedule support."
  }
];

const REVIEWS = [
  {
    by: "Sharmishtha · Group Stay",
    text: "Cozy rooms, great food & awesome bonfire setup. Coffee plantation is metres away — special mention to Zayan for managing everything smoothly!"
  },
  {
    by: "Kiran · Family Holiday",
    text: "One of my favourite homestays in Coorg! Warmly welcomed by Zayan and staff — truly felt like home."
  },
  {
    by: "Pratik · Family with Elders",
    text: "Peaceful & right near Dubare Camp. Caretaker Mr. Nizam is so helpful and the home-cooked dinner was delicious."
  }
];

const CHAPTERS = [
  { num: "01", title: "Sanctuary" },
  { num: "02", title: "7 Stays" },
  { num: "03", title: "Direct Tariff" },
  { num: "04", title: "Estate & Dubare" },
  { num: "05", title: "Coorg Film" },
  { num: "06", title: "Host Desk" }
];

export function GreenhouseCoorg() {
  const [stage, setStage] = useState<"loading" | "unfolding" | "open">("loading");
  const [activePage, setActivePage] = useState<number>(0);
  const [islandOpen, setIslandOpen] = useState<boolean>(false);

  const [roomIdx, setRoomIdx] = useState<number>(0);
  const [pickerOpen, setPickerOpen] = useState<boolean>(false);
  const [nights, setNights] = useState<number>(2);
  const [guests, setGuests] = useState<number>(2);
  const [elderFriendly, setElderFriendly] = useState<boolean>(false);
  const [includeMeals, setIncludeMeals] = useState<boolean>(false);

  const [exploreTab, setExploreTab] = useState<"estate" | "nearby">("estate");
  const [muted, setMuted] = useState<boolean>(true);
  const [reviewIdx, setReviewIdx] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const deckRef = useRef<HTMLDivElement | null>(null);
  const pageRefs = useRef<(HTMLElement | null)[]>([]);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const pickerRef = useRef<HTMLDivElement | null>(null);
  const islandRef = useRef<HTMLDivElement | null>(null);

  const activeRoom = ROOMS[roomIdx] ?? ROOMS[0];
  const activeChapter = CHAPTERS[activePage] ?? CHAPTERS[0];

  // Loading -> Center-Card Unfold -> Pure Unclipped Native 120fps Mode
  useEffect(() => {
    const t1 = window.setTimeout(() => setStage("unfolding"), 900);
    const t2 = window.setTimeout(() => setStage("open"), 1550);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  // Outside click closes StayPicker & Dynamic Island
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

  // ZERO-LAG Page Detection via IntersectionObserver (Zero JS running during scroll frames!)
  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
            const idx = Number((entry.target as HTMLElement).dataset.idx || "0");
            setActivePage(idx);
            const v = videoRef.current;
            if (v) {
              if (idx === 4) {
                v.play().catch(() => {});
              } else {
                v.pause();
              }
            }
          }
        }
      },
      { root: deck, threshold: [0.55] }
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

  const selectRoom = (idx: number, goToTariff = false) => {
    const rm = ROOMS[idx] ?? ROOMS[0];
    setRoomIdx(idx);
    setGuests(rm.defaultGuests);
    setPickerOpen(false);
    if (goToTariff) jumpToPage(2);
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
  const otaTotal = activeRoom.otaInr * nights;
  const totalSaved = otaTotal - directTotal;
  const perGuestPerNight = Math.round(
    activeRoom.directInr / Math.max(1, Math.min(guests, activeRoom.maxGuests))
  );

  const generalWaHref =
    "https://wa.me/919380695521?text=" +
    encodeURIComponent(
      "Hi Zayan! Checking availability & direct estate tariff at Greenhouse Homestay Coorg."
    );

  const calcWaMessage = [
    `Hi Zayan & Greenhouse Homestay team!`,
    `I'd like to reserve direct via your website (Direct Estate Tariff):`,
    `• Stay: ${activeRoom.name}`,
    `• Duration: ${nights} ${nights === 1 ? "Night" : "Nights"} · ${guests} ${guests === 1 ? "Guest" : "Guests"}`,
    elderFriendly ? `• Note: Travelling with family/seniors (prefer easy ground access)` : null,
    includeMeals ? `• Add-on: Please share Pure-Veg / Kodava Dinner & BBQ menu` : null,
    `• Direct Tariff: ₹${directTotal.toLocaleString("en-IN")} incl. GST & breakfast (saving ₹${totalSaved.toLocaleString("en-IN")} vs OTA)`
  ]
    .filter(Boolean)
    .join("\n");

  const calcWaHref = `https://wa.me/919380695521?text=${encodeURIComponent(calcWaMessage)}`;

  const yashveerWaHref =
    "https://wa.me/917398201362?text=" +
    encodeURIComponent(
      "Hi Yashveer, just opened the Greenhouse Homestay Coorg preview — let's discuss launching it live!"
    );

  return (
    <div className="gh-shell">
      <style>{`
        .gh-shell {
          --gh-forest: #1C3119;
          --gh-deep: #132211;
          --gh-leaf: #4B711D;
          --gh-moss: #E7EFE0;
          --gh-paper: #F6F3EB;
          --gh-card: #FCFBF7;
          --gh-ink: #172215;
          --gh-muted: #52604E;
          --gh-line: rgba(28, 49, 25, 0.13);
          position: relative;
          width: 100%;
          height: 100dvh;
          overflow: hidden;
          background: var(--gh-deep);
          color: var(--gh-ink);
          font-family: var(--font-sans, 'Plus Jakarta Sans', system-ui, sans-serif);
        }

        /* 1. Bespoke Full-Screen Coorg Coracle Loading Screen (Unmounts cleanly after 1.5s -> 0 GPU cost!) */
        .gh-loader {
          position: fixed;
          inset: 0;
          z-index: 200;
          background: #142412;
          color: #F6F3EB;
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
          width: min(310px, 86vw);
          padding: 26px 22px 22px;
          border-radius: 24px;
          background: #1B3018;
          border: 1px solid rgba(168, 196, 136, 0.25);
          text-align: center;
        }
        .gh-boat-anim {
          animation: ghCoracleGlide 1.2s ease-in-out infinite alternate;
        }
        .gh-steam-anim {
          animation: ghSteamFloat 1.1s ease-in-out infinite alternate;
        }
        @keyframes ghCoracleGlide {
          0% { transform: translate3d(-4px, -1px, 0) rotate(-1deg); }
          100% { transform: translate3d(4px, 2px, 0) rotate(1deg); }
        }
        @keyframes ghSteamFloat {
          0% { opacity: 0.35; transform: translate3d(0, 2px, 0); }
          100% { opacity: 0.95; transform: translate3d(0, -3px, 0); }
        }
        .gh-progress-track {
          width: 100%;
          height: 3px;
          border-radius: 999px;
          background: rgba(246, 243, 235, 0.14);
          overflow: hidden;
          margin-top: 16px;
        }
        .gh-progress-bar {
          height: 100%;
          width: 100%;
          background: linear-gradient(90deg, #8FB369, #E5C17B);
          transform-origin: left center;
          animation: ghFillProgress 0.88s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes ghFillProgress {
          from { transform: scaleX(0.08); }
          to { transform: scaleX(1); }
        }

        /* 2. Center-Card Unfold Stage — Removes clip-path & transform completely once open = ZERO scroll lag! */
        .gh-unfold-stage {
          width: 100%;
          height: 100dvh;
        }
        .gh-unfold-stage.is-folded {
          clip-path: inset(28% 32% 28% 32% round 26px);
          transform: scale(0.94);
        }
        @media (max-width: 640px) {
          .gh-unfold-stage.is-folded {
            clip-path: inset(24% 12% 24% 12% round 24px);
            transform: scale(0.94);
          }
        }
        .gh-unfold-stage.is-unfolding {
          clip-path: inset(0% 0% 0% 0% round 0px);
          transform: scale(1);
          transition:
            clip-path 0.62s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.62s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .gh-unfold-stage.is-open {
          clip-path: none;
          transform: none;
        }

        /* 3. Floating Apple-Style Dynamic Island (Centered Top) */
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
          background: rgba(19, 34, 17, 0.96);
          color: #F6F3EB;
          border: 1px solid rgba(168, 196, 136, 0.24);
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.28);
          border-radius: 26px;
          width: fit-content;
          min-width: min(334px, calc(100vw - 24px));
          max-width: min(440px, calc(100vw - 24px));
          overflow: hidden;
          transition: border-radius 0.22s ease;
        }
        .gh-island-bar {
          min-height: 42px;
          padding: 5px 8px 5px 14px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          cursor: pointer;
          user-select: none;
        }
        .gh-island-dot {
          width: 8px;
          height: 8px;
          border-radius: 999px;
          background: #77B243;
          flex-shrink: 0;
        }
        .gh-island-drawer {
          padding: 10px 12px 12px;
          border-top: 1px solid rgba(246, 243, 235, 0.1);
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
          border: 1px solid rgba(246, 243, 235, 0.12);
          background: rgba(246, 243, 235, 0.05);
          color: #F6F3EB;
          border-radius: 12px;
          padding: 8px 10px;
          text-align: left;
          font-size: 0.76rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 7px;
        }
        .gh-island-jump.is-current {
          background: #4B711D;
          border-color: #6B9A31;
        }

        /* 4. Butter-Smooth 120fps Pure Native CSS Sticky Page-Flip Deck (ZERO JS on scroll!) */
        .gh-deck {
          width: 100%;
          height: 100dvh;
          overflow-y: auto;
          overflow-x: hidden;
          scroll-snap-type: y mandatory;
          -webkit-overflow-scrolling: touch;
          overscroll-behavior-y: contain;
          scrollbar-width: none;
        }
        .gh-deck::-webkit-scrollbar {
          display: none;
        }
        .gh-page {
          position: sticky;
          top: 0;
          width: 100%;
          height: 100dvh;
          scroll-snap-align: start;
          scroll-snap-stop: always;
          padding: 60px clamp(8px, 2.2vw, 24px) 10px;
          box-sizing: border-box;
          display: flex;
        }
        .gh-sheet {
          width: 100%;
          max-width: 1100px;
          height: 100%;
          margin: 0 auto;
          background: var(--gh-paper);
          border: 1px solid rgba(28, 49, 25, 0.15);
          border-radius: 24px;
          box-shadow: 0 -6px 20px rgba(0, 0, 0, 0.18);
          padding: clamp(14px, 2.5vh, 28px) clamp(15px, 3vw, 36px);
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: clamp(10px, 1.8vh, 18px);
          overflow: hidden;
          box-sizing: border-box;
        }
        .gh-sheet-alt {
          background: #EFECE2;
        }

        /* Clean 2-Line Left Kicker + Single Heading */
        .gh-folio-kicker {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 2px;
          font-family: var(--font-mono, monospace);
          text-transform: uppercase;
          letter-spacing: 0.09em;
        }
        .gh-kicker-num {
          font-size: 0.62rem;
          color: var(--gh-muted);
          font-weight: 600;
        }
        .gh-kicker-label {
          font-size: 0.69rem;
          color: var(--gh-leaf);
          font-weight: 700;
        }
        .gh-page-h {
          font-family: var(--font-serif, 'Instrument Serif', Georgia, serif);
          font-weight: 400;
          font-size: clamp(1.65rem, 3.6vw, 2.65rem);
          line-height: 1.06;
          letter-spacing: -0.015em;
          margin: 3px 0 0;
          color: var(--gh-ink);
        }
        .gh-page-h em {
          font-style: italic;
          color: var(--gh-leaf);
        }

        /* Buttons & Pills */
        .gh-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 42px;
          padding: 0 18px;
          border-radius: 999px;
          background: var(--gh-forest);
          color: #F6F3EB;
          font-weight: 600;
          font-size: 0.85rem;
          text-decoration: none;
          border: none;
          cursor: pointer;
          white-space: nowrap;
        }
        .gh-btn-ghost {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-height: 42px;
          padding: 0 16px;
          border-radius: 999px;
          background: var(--gh-card);
          color: var(--gh-ink);
          border: 1px solid var(--gh-line);
          font-weight: 600;
          font-size: 0.84rem;
          text-decoration: none;
          cursor: pointer;
          white-space: nowrap;
        }
        .gh-pill-tab {
          appearance: none;
          border: 1px solid var(--gh-line);
          background: var(--gh-card);
          color: var(--gh-ink);
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .gh-pill-tab.is-active {
          background: var(--gh-forest);
          border-color: var(--gh-forest);
          color: #F6F3EB;
        }
        .gh-pill-strip {
          display: flex;
          gap: 6px;
          overflow-x: auto;
          scrollbar-width: none;
          padding-bottom: 2px;
        }
        .gh-pill-strip::-webkit-scrollbar { display: none; }

        /* Custom Zero-Truncation 2-Line Stay Category Picker */
        .gh-picker-wrap {
          position: relative;
          width: 100%;
        }
        .gh-picker-trigger {
          width: 100%;
          appearance: none;
          background: #FFFFFF;
          border: 1.5px solid rgba(28, 49, 25, 0.24);
          border-radius: 14px;
          padding: 9px 14px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          text-align: left;
          cursor: pointer;
        }
        .gh-picker-trigger.is-open {
          border-color: var(--gh-forest);
        }
        .gh-picker-menu {
          position: absolute;
          top: calc(100% + 6px);
          left: 0;
          right: 0;
          z-index: 70;
          background: #FFFFFF;
          border: 1px solid rgba(28, 49, 25, 0.18);
          border-radius: 16px;
          box-shadow: 0 14px 32px rgba(15, 26, 14, 0.18);
          max-height: 230px;
          overflow-y: auto;
          padding: 6px;
        }
        .gh-picker-opt {
          width: 100%;
          appearance: none;
          border: none;
          background: transparent;
          padding: 8px 10px;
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
          grid-template-columns: 1.05fr 0.95fr;
          gap: clamp(14px, 2.6vw, 30px);
          align-items: center;
        }
        .gh-exp-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }
        @media (max-width: 820px) {
          .gh-split {
            grid-template-columns: minmax(0, 1fr);
            align-items: start;
            gap: 11px;
          }
          .gh-exp-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 8px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .gh-loader { display: none; }
          .gh-unfold-stage.is-folded { clip-path: none; transform: none; }
        }
      `}</style>

      {/* STAGE 1: Creative Coorg Coracle Loading Screen (Unmounted completely once open = 0 memory/GPU!) */}
      {stage !== "open" && (
        <div className={`gh-loader ${stage !== "loading" ? "is-done" : ""}`} aria-hidden="true">
          <div className="gh-loader-card">
            <svg width="104" height="82" viewBox="0 0 128 100" fill="none" style={{ margin: "0 auto" }}>
              <path
                className="gh-steam-anim"
                d="M48 22c0-5 6-6 6-11M64 19c0-5 6-6 6-11M80 22c0-5 6-6 6-11"
                stroke="#A8C488"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="52" cy="28" r="5" fill="#6F9A3D" opacity="0.85" />
              <circle cx="64" cy="24" r="6" fill="#8FB369" opacity="0.9" />
              <circle cx="76" cy="28" r="5" fill="#6F9A3D" opacity="0.85" />
              <path
                d="M42 44L64 28L86 44"
                stroke="#F6F3EB"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x="58" y="39" width="12" height="10" rx="1.5" stroke="#D9B471" strokeWidth="1.8" />
              <g className="gh-boat-anim">
                <path
                  d="M28 58C34 75 94 75 100 58H28Z"
                  fill="#4B711D"
                  stroke="#F6F3EB"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <path d="M78 46L95 73" stroke="#E5C17B" strokeWidth="2.6" strokeLinecap="round" />
              </g>
              <path
                d="M14 81C28 76 42 85 56 81C70 76 84 85 98 81"
                stroke="#8FB369"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>

            <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.45rem", marginTop: 8 }}>
              Greenhouse Homestay
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", letterSpacing: "0.1em", color: "#A8C488", marginTop: 4 }}>
              DUBARE ROAD · 5-ACRE COFFEE ESTATE
            </div>
            <div className="gh-progress-track">
              <div className="gh-progress-bar" />
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: Floating Apple-Style Dynamic Island */}
      <div className="gh-island-shell">
        <div className="gh-island" ref={islandRef}>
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
            <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
              <span className="gh-island-dot" />
              <span style={{ fontSize: "0.78rem", fontWeight: 700, whiteSpace: "nowrap" }}>
                Greenhouse
              </span>
              <span style={{ opacity: 0.35 }}>|</span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  color: "#A8C488",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis"
                }}
              >
                {activeChapter.num} · {activeChapter.title}
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  jumpToPage(2);
                }}
                style={{
                  appearance: "none",
                  border: "none",
                  borderRadius: 999,
                  background: "#4B711D",
                  color: "#FFF",
                  padding: "5px 11px",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  whiteSpace: "nowrap"
                }}
              >
                ₹{activeRoom.directInr.toLocaleString("en-IN")}
              </button>
              {islandOpen ? (
                <X size={14} style={{ opacity: 0.75, marginRight: 4 }} />
              ) : (
                <ChevronDown size={14} style={{ opacity: 0.75, marginRight: 4 }} />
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
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", opacity: 0.75 }}>
                      {ch.num}
                    </span>
                    <span>{ch.title}</span>
                  </button>
                ))}
              </div>

              <div style={{ display: "flex", gap: 6, paddingTop: 4 }}>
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
                    background: "#4B711D",
                    color: "#FFF",
                    fontSize: "0.76rem",
                    fontWeight: 700,
                    textDecoration: "none"
                  }}
                >
                  <MessageCircle size={13} />
                  <span>WhatsApp Zayan</span>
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
                    border: "1px solid rgba(246,243,235,0.22)",
                    color: "#F6F3EB",
                    fontSize: "0.74rem",
                    fontWeight: 600,
                    textDecoration: "none"
                  }}
                >
                  <span>Go Live · Yashveer</span>
                  <ArrowUpRight size={12} />
                </a>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.68rem", opacity: 0.72, padding: "2px 4px 0" }}>
                <Link href="/preview/greenhouse-coorg/privacy" style={{ color: "#F6F3EB" }}>
                  Privacy &amp; Guest Policy
                </Link>
                <span>Dubare Rd · Coorg</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* STAGE 3: Center-Card Unfold + 120fps Pure Sticky Page-Flip Deck */}
      <div
        className={`gh-unfold-stage ${
          stage === "loading"
            ? "is-folded"
            : stage === "unfolding"
            ? "is-unfolding"
            : "is-open"
        }`}
      >
        <div className="gh-deck" ref={deckRef}>
          {/* ================= PAGE 01 / 06: THE SANCTUARY ================= */}
          <section
            className="gh-page"
            data-idx={0}
            style={{ zIndex: 1 }}
            ref={(el) => {
              pageRefs.current[0] = el;
            }}
          >
            <div className="gh-sheet">
              <div className="gh-folio-kicker">
                <span className="gh-kicker-num">PAGE 01 / 06</span>
                <span className="gh-kicker-label">THE SANCTUARY</span>
              </div>

              <div className="gh-split">
                <div>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "4px 11px",
                      borderRadius: 999,
                      background: "var(--gh-moss)",
                      color: "var(--gh-forest)",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      marginBottom: 10
                    }}
                  >
                    <Award size={13} />
                    <span>300+ Reviews · 1.2 km to Dubare Elephant Camp</span>
                  </div>

                  <h1 className="gh-page-h" style={{ fontSize: "clamp(1.85rem, 4.3vw, 3.2rem)" }}>
                    Five acres of <em>coffee-estate</em> calm.
                  </h1>

                  <p style={{ margin: "10px 0 0", fontSize: "clamp(0.84rem, 1.4vw, 0.96rem)", color: "var(--gh-muted)", lineHeight: 1.55 }}>
                    Private forest cottages, 3BHK family suites &amp; a 6-bedroom
                    villa buyout in Kushalnagar — home-cooked Kodava dining,
                    bonfire nights, and <strong>20% direct estate savings</strong>.
                  </p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
                    <button type="button" className="gh-pill-tab" onClick={() => selectRoom(0, true)}>
                      Couples · ₹2,688+
                    </button>
                    <button type="button" className="gh-pill-tab" onClick={() => selectRoom(3, true)}>
                      3BHK Family · ₹9,629
                    </button>
                    <button type="button" className="gh-pill-tab" onClick={() => selectRoom(6, true)}>
                      6BR Villa · ₹47,200
                    </button>
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
                    <button type="button" className="gh-btn-primary" onClick={() => jumpToPage(1)}>
                      <span>Explore 7 Stays</span>
                      <ArrowDown size={15} />
                    </button>
                    <a href={generalWaHref} target="_blank" rel="noopener noreferrer" className="gh-btn-ghost">
                      <MessageCircle size={15} />
                      <span>WhatsApp Zayan</span>
                    </a>
                  </div>
                </div>

                <div
                  style={{
                    borderRadius: 20,
                    overflow: "hidden",
                    border: "1px solid var(--gh-line)",
                    background: "#FFF"
                  }}
                >
                  <img
                    src="/images/greenhouse/estate-view.webp"
                    alt="Misty 5-acre Greenhouse Homestay Coorg villa and garden lawn"
                    fetchPriority="high"
                    style={{
                      width: "100%",
                      height: "clamp(170px, 26dvh, 270px)",
                      objectFit: "cover",
                      display: "block"
                    }}
                  />
                  <div
                    style={{
                      padding: "9px 14px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      fontSize: "0.76rem"
                    }}
                  >
                    <strong>5-Acre Estate &amp; Bonfire Lawn</strong>
                    <span style={{ color: "var(--gh-leaf)", fontWeight: 700 }}>20% Off Direct</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ================= PAGE 02 / 06: 7 STAYS DECK ================= */}
          <section
            className="gh-page"
            data-idx={1}
            style={{ zIndex: 2 }}
            ref={(el) => {
              pageRefs.current[1] = el;
            }}
          >
            <div className="gh-sheet gh-sheet-alt">
              <div>
                <div className="gh-folio-kicker">
                  <span className="gh-kicker-num">PAGE 02 / 06</span>
                  <span className="gh-kicker-label">ROOMS &amp; VILLA</span>
                </div>
                <h2 className="gh-page-h">
                  Seven stays across <em>five green acres.</em>
                </h2>

                <div className="gh-pill-strip" style={{ marginTop: 10 }}>
                  {ROOMS.map((r, i) => (
                    <button
                      key={r.id}
                      type="button"
                      className={`gh-pill-tab ${roomIdx === i ? "is-active" : ""}`}
                      onClick={() => selectRoom(i, false)}
                    >
                      {r.shortTab}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className="gh-split"
                style={{
                  background: "var(--gh-card)",
                  border: "1px solid var(--gh-line)",
                  borderRadius: 20,
                  padding: "clamp(12px, 2vw, 22px)"
                }}
              >
                <div style={{ position: "relative", borderRadius: 14, overflow: "hidden", height: "clamp(168px, 25dvh, 255px)" }}>
                  <img
                    src={activeRoom.image}
                    alt={activeRoom.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block"
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      background: "rgba(23,34,21,0.86)",
                      color: "#F6F3EB",
                      fontSize: "0.68rem",
                      fontWeight: 600,
                      padding: "4px 10px",
                      borderRadius: 999
                    }}
                  >
                    {activeRoom.tierBadge}
                  </span>
                </div>

                <div>
                  <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 }}>
                    <div style={{ fontSize: "clamp(1.3rem, 2.4vw, 1.7rem)", fontWeight: 700, color: "var(--gh-forest)" }}>
                      ₹{activeRoom.directInr.toLocaleString("en-IN")}
                      <span style={{ fontSize: "0.78rem", fontWeight: 500, color: "var(--gh-muted)" }}> / night</span>
                    </div>
                    <span style={{ fontSize: "0.78rem", color: "#8B5E34", textDecoration: "line-through" }}>
                      ₹{activeRoom.otaInr.toLocaleString("en-IN")} OTA
                    </span>
                  </div>

                  <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--gh-leaf)" }}>
                    Incl. GST &amp; Breakfast · ₹{Math.round(activeRoom.directInr / activeRoom.splitBasis).toLocaleString("en-IN")}/guest (for {activeRoom.splitBasis}) · Max {activeRoom.maxGuests}
                  </div>

                  <h3 style={{ margin: "6px 0 3px", fontSize: "1.12rem" }}>{activeRoom.name}</h3>
                  <div style={{ fontSize: "0.76rem", color: "var(--gh-muted)", fontWeight: 600 }}>{activeRoom.bed}</div>
                  <p style={{ margin: "6px 0 10px", fontSize: "0.82rem", color: "var(--gh-muted)", lineHeight: 1.45 }}>
                    {activeRoom.summary}
                  </p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 12 }}>
                    {activeRoom.perks.map((p) => (
                      <span
                        key={p}
                        style={{
                          fontSize: "0.7rem",
                          padding: "3px 9px",
                          borderRadius: 999,
                          background: "var(--gh-moss)",
                          color: "var(--gh-forest)",
                          fontWeight: 600
                        }}
                      >
                        {p}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" className="gh-btn-primary" style={{ flex: 1 }} onClick={() => jumpToPage(2)}>
                      <Calendar size={14} />
                      <span>Calculate Direct Tariff</span>
                    </button>
                    <button
                      type="button"
                      className="gh-btn-ghost"
                      style={{ padding: "0 11px" }}
                      onClick={() => selectRoom((roomIdx - 1 + ROOMS.length) % ROOMS.length)}
                      aria-label="Previous stay"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="gh-btn-ghost"
                      style={{ padding: "0 11px" }}
                      onClick={() => selectRoom((roomIdx + 1) % ROOMS.length)}
                      aria-label="Next stay"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ================= PAGE 03 / 06: DIRECT TARIFF CALCULATOR ================= */}
          <section
            className="gh-page"
            data-idx={2}
            style={{ zIndex: 3 }}
            ref={(el) => {
              pageRefs.current[2] = el;
            }}
          >
            <div className="gh-sheet">
              <div>
                <div className="gh-folio-kicker">
                  <span className="gh-kicker-num">PAGE 03 / 06</span>
                  <span className="gh-kicker-label">DIRECT ESTATE TARIFF</span>
                </div>
                <h2 className="gh-page-h">
                  Reserve directly with <em>Host Zayan.</em>
                </h2>
              </div>

              <div className="gh-split">
                <div style={{ display: "grid", gap: 11 }}>
                  <div className="gh-picker-wrap" ref={pickerRef}>
                    <span style={{ display: "block", fontSize: "0.74rem", fontWeight: 700, color: "var(--gh-muted)", marginBottom: 4 }}>
                      Stay Category
                    </span>
                    <button
                      type="button"
                      className={`gh-picker-trigger ${pickerOpen ? "is-open" : ""}`}
                      onClick={() => setPickerOpen((o) => !o)}
                      aria-expanded={pickerOpen}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: "0.92rem", fontWeight: 700, color: "var(--gh-ink)", lineHeight: 1.25 }}>
                          {activeRoom.name}
                        </div>
                        <div style={{ fontSize: "0.76rem", color: "var(--gh-leaf)", fontWeight: 600, marginTop: 2 }}>
                          ₹{activeRoom.directInr.toLocaleString("en-IN")} / night · Up to {activeRoom.maxGuests} guests
                        </div>
                      </div>
                      <ChevronDown
                        size={18}
                        style={{
                          flexShrink: 0,
                          color: "var(--gh-forest)",
                          transform: pickerOpen ? "rotate(180deg)" : "none"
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
                              <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--gh-ink)" }}>
                                {r.name}
                              </div>
                              <div style={{ fontSize: "0.72rem", color: "var(--gh-muted)" }}>
                                Up to {r.maxGuests} guests · {r.shortTab}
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

                  <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 10 }}>
                    <div>
                      <span style={{ display: "block", fontSize: "0.74rem", fontWeight: 700, color: "var(--gh-muted)", marginBottom: 4 }}>
                        Nights
                      </span>
                      <div style={{ display: "flex", gap: 5 }}>
                        {[1, 2, 3, 4].map((n) => (
                          <button
                            key={n}
                            type="button"
                            className={`gh-pill-tab ${nights === n ? "is-active" : ""}`}
                            style={{ flex: 1, padding: "8px 0" }}
                            onClick={() => setNights(n)}
                          >
                            {n}N
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span style={{ display: "block", fontSize: "0.74rem", fontWeight: 700, color: "var(--gh-muted)", marginBottom: 4 }}>
                        Guests (Max {activeRoom.maxGuests})
                      </span>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          background: "#FFF",
                          border: "1px solid var(--gh-line)",
                          borderRadius: 999,
                          padding: "3px 6px"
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
                        <strong style={{ fontSize: "0.88rem" }}>{guests}</strong>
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

                  <div style={{ display: "grid", gap: 6, fontSize: "0.78rem" }}>
                    <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                      <input type="checkbox" checked={elderFriendly} onChange={(e) => setElderFriendly(e.target.checked)} />
                      <span>Travelling with seniors / young kids (easy ground access)</span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                      <input type="checkbox" checked={includeMeals} onChange={(e) => setIncludeMeals(e.target.checked)} />
                      <span>Include Pure-Veg / Kodava Dinner &amp; BBQ menu on WhatsApp</span>
                    </label>
                  </div>
                </div>

                <div
                  style={{
                    background: "var(--gh-forest)",
                    color: "#F6F3EB",
                    borderRadius: 20,
                    padding: "clamp(16px, 2.5vw, 24px)",
                    display: "grid",
                    gap: 12
                  }}
                >
                  <div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", letterSpacing: "0.08em", color: "#A8C488" }}>
                      INCL. GST &amp; BREAKFAST · KIDS &lt;6 FREE
                    </div>
                    <div style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2rem, 3.6vw, 2.6rem)", lineHeight: 1.05, marginTop: 4 }}>
                      ₹{directTotal.toLocaleString("en-IN")}
                    </div>
                    <div style={{ fontSize: "0.79rem", color: "#C6DDB0", marginTop: 4 }}>
                      <strong>₹{perGuestPerNight.toLocaleString("en-IN")}/guest/night</strong> · Saves{" "}
                      <strong>₹{totalSaved.toLocaleString("en-IN")}</strong> vs OTA (₹{otaTotal.toLocaleString("en-IN")})
                    </div>
                  </div>

                  <div style={{ display: "grid", gap: 8 }}>
                    <a
                      href={calcWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gh-btn-primary"
                      style={{ background: "#4B711D", width: "100%" }}
                    >
                      <MessageCircle size={15} />
                      <span>Reserve on WhatsApp with Zayan</span>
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
                        minHeight: 40,
                        borderRadius: 999,
                        border: "1px solid rgba(246,243,235,0.28)",
                        color: "#F6F3EB",
                        textDecoration: "none",
                        fontSize: "0.8rem",
                        fontWeight: 600
                      }}
                    >
                      <Calendar size={14} />
                      <span>Instant UPI on Zotel Calendar</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ================= PAGE 04 / 06: ESTATE LIFE & DUBARE ================= */}
          <section
            className="gh-page"
            data-idx={3}
            style={{ zIndex: 4 }}
            ref={(el) => {
              pageRefs.current[3] = el;
            }}
          >
            <div className="gh-sheet gh-sheet-alt">
              <div>
                <div className="gh-folio-kicker">
                  <span className="gh-kicker-num">PAGE 04 / 06</span>
                  <span className="gh-kicker-label">ESTATE &amp; TRAILS</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8, marginTop: 2 }}>
                  <h2 className="gh-page-h">
                    Estate living &amp; <em>around Dubare.</em>
                  </h2>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button
                      type="button"
                      className={`gh-pill-tab ${exploreTab === "estate" ? "is-active" : ""}`}
                      onClick={() => setExploreTab("estate")}
                    >
                      6 Estate Experiences
                    </button>
                    <button
                      type="button"
                      className={`gh-pill-tab ${exploreTab === "nearby" ? "is-active" : ""}`}
                      onClick={() => setExploreTab("nearby")}
                    >
                      4 Nearby Spots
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
                            borderRadius: 14,
                            padding: "9px 11px",
                            display: "flex",
                            alignItems: "center",
                            gap: 11
                          }}
                        >
                          <img
                            src={item.img}
                            alt={item.title}
                            width={50}
                            height={50}
                            loading="lazy"
                            style={{ width: 50, height: 50, borderRadius: 11, objectFit: "cover", flexShrink: 0 }}
                          />
                          <div style={{ minWidth: 0 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: "0.84rem", fontWeight: 700 }}>
                              <Icon size={13} color="#4B711D" style={{ flexShrink: 0 }} />
                              <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.title}</span>
                            </div>
                            <div style={{ fontSize: "0.73rem", color: "var(--gh-muted)", lineHeight: 1.35, marginTop: 2 }}>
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
                          borderRadius: 14,
                          padding: "11px 12px",
                          display: "flex",
                          alignItems: "center",
                          gap: 12
                        }}
                      >
                        <img
                          src={place.img}
                          alt={place.title}
                          width={58}
                          height={58}
                          loading="lazy"
                          style={{ width: 58, height: 58, borderRadius: 12, objectFit: "cover", flexShrink: 0 }}
                        />
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: "0.88rem", fontWeight: 700 }}>{place.title}</div>
                          <div style={{ fontSize: "0.75rem", color: "var(--gh-muted)", lineHeight: 1.4, marginTop: 2 }}>
                            {place.sub}
                          </div>
                        </div>
                      </div>
                    ))}
              </div>
            </div>
          </section>

          {/* ================= PAGE 05 / 06: MISTY COORG FILM & GUEST PRAISE ================= */}
          <section
            className="gh-page"
            data-idx={4}
            style={{ zIndex: 5 }}
            ref={(el) => {
              pageRefs.current[4] = el;
            }}
          >
            <div className="gh-sheet">
              <div>
                <div className="gh-folio-kicker">
                  <span className="gh-kicker-num">PAGE 05 / 06</span>
                  <span className="gh-kicker-label">COORG ATMOSPHERE</span>
                </div>
                <h2 className="gh-page-h">
                  Misty mornings <em>before you pack.</em>
                </h2>
              </div>

              <div className="gh-split">
                <div
                  style={{
                    position: "relative",
                    borderRadius: 18,
                    overflow: "hidden",
                    height: "clamp(185px, 28dvh, 285px)",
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
                  <span
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      padding: "4px 10px",
                      borderRadius: 999,
                      background: "rgba(20,32,18,0.8)",
                      color: "#F6F3EB",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.64rem"
                    }}
                  >
                    SAMPLE ESTATE WALKTHROUGH FILM
                  </span>
                  <button
                    type="button"
                    onClick={toggleSound}
                    style={{
                      position: "absolute",
                      bottom: 10,
                      right: 10,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      minHeight: 34,
                      padding: "0 13px",
                      borderRadius: 999,
                      border: "1px solid rgba(255,255,255,0.3)",
                      background: muted ? "rgba(20,32,18,0.85)" : "#4B711D",
                      color: "#F6F3EB",
                      fontSize: "0.74rem",
                      fontWeight: 600,
                      cursor: "pointer"
                    }}
                  >
                    {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                    <span>{muted ? "Tap for soothing rain sound" : "Rain sound on"}</span>
                  </button>
                </div>

                <div style={{ display: "grid", gap: 11 }}>
                  <div
                    style={{
                      background: "var(--gh-card)",
                      border: "1px solid var(--gh-line)",
                      borderRadius: 16,
                      padding: 15
                    }}
                  >
                    <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--gh-leaf)" }}>
                      ★★★★★ · {REVIEWS[reviewIdx].by}
                    </div>
                    <p style={{ margin: "6px 0 10px", fontSize: "0.84rem", lineHeight: 1.5, color: "var(--gh-ink)" }}>
                      &ldquo;{REVIEWS[reviewIdx].text}&rdquo;
                    </p>
                    <div style={{ display: "flex", gap: 6 }}>
                      {REVIEWS.map((r, idx) => (
                        <button
                          key={r.by}
                          type="button"
                          onClick={() => setReviewIdx(idx)}
                          aria-label={`Read review ${idx + 1}`}
                          style={{
                            width: idx === reviewIdx ? 20 : 7,
                            height: 7,
                            borderRadius: 999,
                            border: "none",
                            background: idx === reviewIdx ? "var(--gh-forest)" : "rgba(28,49,25,0.2)",
                            cursor: "pointer",
                            padding: 0
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  <div
                    style={{
                      padding: "11px 14px",
                      borderRadius: 14,
                      background: "var(--gh-moss)",
                      fontSize: "0.76rem",
                      color: "var(--gh-forest)",
                      lineHeight: 1.48
                    }}
                  >
                    <Film size={13} style={{ display: "inline", verticalAlign: "-2px", marginRight: 6 }} />
                    <strong>Optional ~40s Greenhouse Estate Film:</strong> We can
                    craft a signature film from your real Coorg cottage, bonfire
                    &amp; plantation visuals for this hero &amp; Instagram Reels.
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ================= PAGE 06 / 06: HOST DESK & FAQS ================= */}
          <section
            className="gh-page"
            data-idx={5}
            style={{ zIndex: 6 }}
            ref={(el) => {
              pageRefs.current[5] = el;
            }}
          >
            <div className="gh-sheet gh-sheet-alt">
              <div>
                <div className="gh-folio-kicker">
                  <span className="gh-kicker-num">PAGE 06 / 06</span>
                  <span className="gh-kicker-label">HOST DESK &amp; FAQS</span>
                </div>
                <h2 className="gh-page-h">
                  Find us on <em>Dubare Road.</em>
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
                          borderRadius: 14,
                          padding: "11px 14px"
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
                            fontSize: "0.84rem",
                            fontWeight: 700,
                            color: "var(--gh-ink)",
                            cursor: "pointer"
                          }}
                        >
                          <span>{f.q}</span>
                          <ChevronDown
                            size={16}
                            style={{
                              flexShrink: 0,
                              transform: isOpen ? "rotate(180deg)" : "none"
                            }}
                          />
                        </button>
                        {isOpen && (
                          <p style={{ margin: "7px 0 0", fontSize: "0.78rem", color: "var(--gh-muted)", lineHeight: 1.48 }}>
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
                    color: "#F6F3EB",
                    borderRadius: 20,
                    padding: "clamp(16px, 2.5vw, 24px)",
                    display: "grid",
                    gap: 12
                  }}
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.72rem", color: "#A8C488", fontWeight: 700 }}>
                      <ShieldCheck size={15} />
                      <span>GREENHOUSE HOMESTAY COORG</span>
                    </div>
                    <p style={{ margin: "6px 0 0", fontSize: "0.82rem", opacity: 0.9, lineHeight: 1.5 }}>
                      Dubare Road, near Elephant Camp, Rangasamudra, Kushalnagar,
                      Kodagu (Coorg), Karnataka 571234
                    </p>
                  </div>

                  <div style={{ display: "grid", gap: 8 }}>
                    <a
                      href={generalWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gh-btn-primary"
                      style={{ background: "#4B711D", width: "100%" }}
                    >
                      <MessageCircle size={15} />
                      <span>WhatsApp +91 93806 95521</span>
                    </a>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                      <a
                        href="tel:+919380695521"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 6,
                          minHeight: 38,
                          borderRadius: 999,
                          border: "1px solid rgba(246,243,235,0.28)",
                          color: "#F6F3EB",
                          textDecoration: "none",
                          fontSize: "0.79rem",
                          fontWeight: 600
                        }}
                      >
                        <Phone size={13} />
                        <span>Call Zayan</span>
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
                          minHeight: 38,
                          borderRadius: 999,
                          border: "1px solid rgba(246,243,235,0.28)",
                          color: "#F6F3EB",
                          textDecoration: "none",
                          fontSize: "0.79rem",
                          fontWeight: 600
                        }}
                      >
                        <MapPin size={13} />
                        <span>Google Maps</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
