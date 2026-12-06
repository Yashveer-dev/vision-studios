"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Calendar,
  Check,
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
  VolumeX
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

const PAGE_LABELS = [
  "Sanctuary",
  "7 Stays",
  "Direct Tariff",
  "Estate & Dubare",
  "Coorg Film",
  "Host Desk"
];

export function GreenhouseCoorg() {
  // Loading screen -> Center-card unfold state
  const [stage, setStage] = useState<"loading" | "unfolding" | "open">("loading");
  const [activePage, setActivePage] = useState<number>(0);

  // Room & Booking state
  const [roomIdx, setRoomIdx] = useState<number>(0);
  const [pickerOpen, setPickerOpen] = useState<boolean>(false);
  const [nights, setNights] = useState<number>(2);
  const [guests, setGuests] = useState<number>(2);
  const [elderFriendly, setElderFriendly] = useState<boolean>(false);
  const [includeMeals, setIncludeMeals] = useState<boolean>(false);

  // Page 4 & 5 & 6 interactive sub-states (keeps every page strictly 1-screen!)
  const [exploreTab, setExploreTab] = useState<"estate" | "nearby">("estate");
  const [muted, setMuted] = useState<boolean>(true);
  const [reviewIdx, setReviewIdx] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const deckRef = useRef<HTMLDivElement | null>(null);
  const pageRefs = useRef<(HTMLElement | null)[]>([]);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const pickerRef = useRef<HTMLDivElement | null>(null);

  const activeRoom = ROOMS[roomIdx] ?? ROOMS[0];

  // Stage 1 -> Stage 2 (Center-Card Unfold) -> Stage 3 (Interactive Deck)
  useEffect(() => {
    const t1 = window.setTimeout(() => setStage("unfolding"), 1050);
    const t2 = window.setTimeout(() => setStage("open"), 1800);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  // Close custom StayPicker on outside click
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setPickerOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  // Gentle auto-cycle reviews on Page 5
  useEffect(() => {
    const iv = window.setInterval(() => {
      setReviewIdx((i) => (i + 1) % REVIEWS.length);
    }, 4500);
    return () => window.clearInterval(iv);
  }, []);

  // 120fps GPU Page-Flip Scroll Engine
  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;

    let raf = 0;
    const updatePages = () => {
      raf = 0;
      const vh = deck.clientHeight || window.innerHeight || 1;
      const scrollTop = deck.scrollTop;
      const currentIdx = Math.min(
        PAGE_LABELS.length - 1,
        Math.max(0, Math.round(scrollTop / vh))
      );
      setActivePage((prev) => (prev === currentIdx ? prev : currentIdx));

      // Pause/play film only when Page 5 (index 4) is active
      const v = videoRef.current;
      if (v) {
        if (currentIdx === 4) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      }

      pageRefs.current.forEach((el, idx) => {
        if (!el) return;
        const progress = (scrollTop - idx * vh) / vh; // 0 = centered, >0 = scrolled past (departing upward), <0 = incoming below
        const inner = el.firstElementChild as HTMLElement | null;
        if (!inner) return;

        if (progress > 0.005 && progress < 1.1) {
          // Page being flipped over as next page rises
          const p = Math.min(1, progress);
          const scale = 1 - p * 0.065;
          const rotX = p * 8;
          const fade = 1 - p * 0.38;
          inner.style.transformOrigin = "center top";
          inner.style.transform = `perspective(1300px) translate3d(0, ${p * 26}px, 0) scale(${scale.toFixed(3)}) rotateX(${rotX.toFixed(2)}deg)`;
          inner.style.opacity = fade.toFixed(3);
        } else if (progress < -0.005 && progress > -1.1) {
          // Incoming page flipping into place from below
          const p = Math.min(1, Math.abs(progress));
          const rotX = -p * 5;
          const scale = 1 - p * 0.025;
          inner.style.transformOrigin = "center bottom";
          inner.style.transform = `perspective(1300px) scale(${scale.toFixed(3)}) rotateX(${rotX.toFixed(2)}deg)`;
          inner.style.opacity = "1";
        } else {
          inner.style.transform = "none";
          inner.style.opacity = "1";
        }
      });
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updatePages);
    };

    updatePages();
    deck.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      deck.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const jumpToPage = (idx: number) => {
    const deck = deckRef.current;
    if (!deck) return;
    deck.scrollTo({
      top: idx * deck.clientHeight,
      behavior: "smooth"
    });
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
      "Hi Yashveer, just opened the Greenhouse Homestay Coorg page-flip preview — let's discuss launching it live!"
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
          width: 100vw;
          height: 100dvh;
          overflow: hidden;
          background: var(--gh-deep);
          color: var(--gh-ink);
          font-family: var(--font-sans, 'Plus Jakarta Sans', system-ui, sans-serif);
        }

        /* 1. Bespoke Full-Screen Coorg Coracle & Tree-Over-Cottage Loading Screen */
        .gh-loader {
          position: fixed;
          inset: 0;
          z-index: 200;
          background: radial-gradient(circle at 50% 38%, #213B1D 0%, #122010 75%);
          color: #F6F3EB;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 24px;
          transition: opacity 0.42s ease, visibility 0.42s ease;
        }
        .gh-loader.is-done {
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
        }
        .gh-loader-card {
          width: min(320px, 86vw);
          padding: 28px 24px 24px;
          border-radius: 26px;
          background: rgba(246, 243, 235, 0.06);
          border: 1px solid rgba(168, 196, 136, 0.26);
          backdrop-filter: blur(12px);
          text-align: center;
          box-shadow: 0 28px 60px rgba(0, 0, 0, 0.35);
        }
        .gh-boat-anim {
          animation: ghCoracleGlide 1.5s ease-in-out infinite alternate;
          transform-origin: center;
        }
        .gh-steam-anim {
          animation: ghSteamFloat 1.2s ease-in-out infinite alternate;
        }
        @keyframes ghCoracleGlide {
          0% { transform: translateX(-5px) translateY(-1px) rotate(-1.5deg); }
          100% { transform: translateX(5px) translateY(2px) rotate(1.5deg); }
        }
        @keyframes ghSteamFloat {
          0% { opacity: 0.35; transform: translateY(2px); }
          100% { opacity: 0.95; transform: translateY(-4px); }
        }
        .gh-progress-track {
          width: 100%;
          height: 3px;
          border-radius: 999px;
          background: rgba(246, 243, 235, 0.14);
          overflow: hidden;
          margin-top: 18px;
        }
        .gh-progress-bar {
          height: 100%;
          width: 100%;
          background: linear-gradient(90deg, #8FB369, #E5C17B);
          transform-origin: left center;
          animation: ghFillProgress 1.02s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes ghFillProgress {
          from { transform: scaleX(0.08); }
          to { transform: scaleX(1); }
        }

        /* 2. Center-Card Unfold Opening Stage (Opens outward from middle like an invitation card!) */
        .gh-unfold-stage {
          width: 100%;
          height: 100dvh;
          will-change: clip-path, transform;
          transition:
            clip-path 0.76s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.76s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .gh-unfold-stage.is-folded {
          clip-path: inset(30% 34% 30% 34% round 28px);
          transform: scale(0.92);
        }
        @media (max-width: 640px) {
          .gh-unfold-stage.is-folded {
            clip-path: inset(26% 14% 26% 14% round 26px);
            transform: scale(0.92);
          }
        }
        .gh-unfold-stage.is-unfolding,
        .gh-unfold-stage.is-open {
          clip-path: inset(0% 0% 0% 0% round 0px);
          transform: scale(1);
        }

        /* Fixed Compact Folio Top Bar (52px) */
        .gh-topbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 54px;
          z-index: 80;
          background: rgba(246, 243, 235, 0.92);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--gh-line);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 clamp(12px, 3vw, 28px);
          gap: 10px;
        }
        .gh-dots {
          display: flex;
          align-items: center;
          gap: 5px;
        }
        .gh-dot-btn {
          appearance: none;
          border: none;
          background: rgba(28, 49, 25, 0.16);
          height: 7px;
          width: 7px;
          padding: 0;
          border-radius: 999px;
          cursor: pointer;
          transition: width 0.22s ease, background-color 0.22s ease;
        }
        .gh-dot-btn.is-active {
          width: 22px;
          background: var(--gh-forest);
        }

        /* 3. Smooth 100dvh Scroll-Snap Page-Flip Deck */
        .gh-deck {
          width: 100%;
          height: 100dvh;
          overflow-y: auto;
          overflow-x: hidden;
          scroll-snap-type: y mandatory;
          scroll-behavior: smooth;
          -webkit-overflow-scrolling: touch;
          overscroll-behavior-y: contain;
          scrollbar-width: none;
        }
        .gh-deck::-webkit-scrollbar {
          display: none;
        }
        .gh-page {
          width: 100%;
          height: 100dvh;
          scroll-snap-align: start;
          scroll-snap-stop: always;
          position: relative;
          display: flex;
          padding: 60px clamp(10px, 2.5vw, 26px) 10px;
          box-sizing: border-box;
        }
        .gh-sheet {
          width: 100%;
          max-width: 1120px;
          height: 100%;
          margin: 0 auto;
          background: var(--gh-paper);
          border: 1px solid rgba(28, 49, 25, 0.12);
          border-radius: 24px;
          box-shadow: 0 -14px 36px rgba(10, 18, 9, 0.22), 0 12px 30px rgba(10, 18, 9, 0.14);
          padding: clamp(14px, 2.4vh, 28px) clamp(14px, 3vw, 36px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow-y: auto;
          overflow-x: hidden;
          box-sizing: border-box;
          will-change: transform, opacity;
        }
        .gh-sheet-alt {
          background: #EFECE2;
        }

        /* Chapter Header (Strictly ONE Heading Per Page + Clean 2-Line Kicker!) */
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
          font-size: 0.63rem;
          color: var(--gh-muted);
          font-weight: 600;
        }
        .gh-kicker-label {
          font-size: 0.7rem;
          color: var(--gh-leaf);
          font-weight: 700;
        }
        .gh-page-h {
          font-family: var(--font-serif, 'Instrument Serif', Georgia, serif);
          font-weight: 400;
          font-size: clamp(1.65rem, 3.6vw, 2.65rem);
          line-height: 1.06;
          letter-spacing: -0.015em;
          margin: 4px 0 0;
          color: var(--gh-ink);
        }
        .gh-page-h em {
          font-style: italic;
          color: var(--gh-leaf);
        }

        /* Buttons & Pills */
        .gh-btn-primary {
          position: relative;
          overflow: hidden;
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
          font-size: 0.76rem;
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
          transition: border-color 0.16s ease, box-shadow 0.16s ease;
        }
        .gh-picker-trigger:focus-visible,
        .gh-picker-trigger.is-open {
          outline: none;
          border-color: var(--gh-forest);
          box-shadow: 0 0 0 3px rgba(75, 113, 29, 0.15);
        }
        .gh-picker-menu {
          position: absolute;
          top: calc(100% + 6px);
          left: 0;
          right: 0;
          z-index: 60;
          background: #FFFFFF;
          border: 1px solid rgba(28, 49, 25, 0.18);
          border-radius: 16px;
          box-shadow: 0 18px 40px rgba(15, 26, 14, 0.18);
          max-height: 240px;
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
        .gh-picker-opt:hover,
        .gh-picker-opt.is-picked {
          background: var(--gh-moss);
        }

        /* Responsive Two-Column Desktop -> Compact Single-Screen Mobile Grids */
        .gh-split {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: clamp(14px, 2.6vw, 30px);
          align-items: center;
          flex: 1;
          min-height: 0;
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
            flex: 0 0 auto;
            gap: 12px;
          }
          .gh-exp-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 8px;
          }
          .gh-hide-sm {
            display: none !important;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .gh-loader { display: none; }
          .gh-unfold-stage.is-folded { clip-path: none; transform: none; }
        }
      `}</style>

      {/* STAGE 1: Creative Full-Screen Coorg Coracle & Tree-House Loading Screen */}
      <div className={`gh-loader ${stage !== "loading" ? "is-done" : ""}`} aria-hidden="true">
        <div className="gh-loader-card">
          <svg width="108" height="86" viewBox="0 0 128 100" fill="none" style={{ margin: "0 auto" }}>
            {/* Rising Coorg morning coffee mist */}
            <path
              className="gh-steam-anim"
              d="M48 22c0-5 6-6 6-11M64 19c0-5 6-6 6-11M80 22c0-5 6-6 6-11"
              stroke="#A8C488"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Tree canopy & pitched cottage roof from Greenhouse Homestay's real logo */}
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
            {/* Traditional Dubare round coracle boat gliding on the Cauvery */}
            <g className="gh-boat-anim">
              <path
                d="M28 58C34 75 94 75 100 58H28Z"
                fill="#4B711D"
                stroke="#F6F3EB"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path
                d="M40 63L52 70M58 63L70 71M76 63L86 69"
                stroke="#F6F3EB"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.6"
              />
              <path d="M78 46L95 73" stroke="#E5C17B" strokeWidth="2.6" strokeLinecap="round" />
            </g>
            {/* Cauvery river ripples */}
            <path
              d="M14 81C28 76 42 85 56 81C70 76 84 85 98 81C106 78 112 81 116 82"
              stroke="#8FB369"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>

          <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem", marginTop: 8 }}>
            Greenhouse Homestay
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", letterSpacing: "0.1em", color: "#A8C488", marginTop: 4 }}>
            CROSSING TO 5 ACRES OF COFFEE CALM · COORG
          </div>
          <div className="gh-progress-track">
            <div className="gh-progress-bar" />
          </div>
        </div>
      </div>

      {/* STAGE 2: Center-Card Unfold Stage + 6-Page 100dvh Folio Deck */}
      <div
        className={`gh-unfold-stage ${
          stage === "loading"
            ? "is-folded"
            : stage === "unfolding"
            ? "is-unfolding"
            : "is-open"
        }`}
      >
        {/* Fixed Compact Top Folio Bar */}
        <header className="gh-topbar">
          <button
            type="button"
            onClick={() => jumpToPage(0)}
            style={{
              appearance: "none",
              border: "none",
              background: "transparent",
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: 0,
              cursor: "pointer",
              minWidth: 0
            }}
          >
            <img
              src="/images/greenhouse/logo.webp"
              alt="Greenhouse Homestay Coorg"
              width={42}
              height={30}
              style={{ objectFit: "contain", flexShrink: 0 }}
            />
            <div style={{ textAlign: "left", minWidth: 0 }}>
              <div
                style={{
                  fontSize: "clamp(0.76rem, 2.4vw, 0.88rem)",
                  fontWeight: 700,
                  color: "var(--gh-forest)",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  maxWidth: "36vw"
                }}
              >
                Greenhouse Homestay
              </div>
              <div className="gh-hide-sm" style={{ fontSize: "0.67rem", color: "var(--gh-muted)" }}>
                Dubare Road · Kushalnagar, Coorg
              </div>
            </div>
          </button>

          {/* Page Flip Progress Dots (01..06) */}
          <nav className="gh-dots" aria-label="Folio pages">
            {PAGE_LABELS.map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                className={`gh-dot-btn ${activePage === idx ? "is-active" : ""}`}
                onClick={() => jumpToPage(idx)}
                aria-label={`Jump to page ${idx + 1}: ${lbl}`}
                title={`0${idx + 1} · ${lbl}`}
              />
            ))}
          </nav>

          <a
            href={yashveerWaHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              padding: "6px 12px",
              borderRadius: 999,
              background: "var(--gh-forest)",
              color: "#F6F3EB",
              fontSize: "0.73rem",
              fontWeight: 600,
              textDecoration: "none",
              whiteSpace: "nowrap",
              flexShrink: 0
            }}
          >
            <span>Go Live</span>
            <span className="gh-hide-sm">· Chat with Yashveer</span>
            <ArrowUpRight size={13} />
          </a>
        </header>

        {/* 6-Page 100dvh Scroll-Snap Folio Deck */}
        <div className="gh-deck" ref={deckRef}>
          {/* ================= PAGE 01 / 06: THE SANCTUARY ================= */}
          <section
            className="gh-page"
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
                      <span>Flip Through 7 Stays</span>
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
                      height: "clamp(165px, 24dvh, 250px)",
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

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.72rem", color: "var(--gh-muted)" }}>
                <span>Smooth Tarmac Access · Free Gated Parking · Pure-Veg &amp; Kodava Kitchen</span>
                <button
                  type="button"
                  onClick={() => jumpToPage(1)}
                  style={{ appearance: "none", border: "none", background: "none", color: "var(--gh-forest)", fontWeight: 700, cursor: "pointer", padding: 0 }}
                >
                  Swipe Up to Flip Page ↓
                </button>
              </div>
            </div>
          </section>

          {/* ================= PAGE 02 / 06: 7 STAYS DECK ================= */}
          <section
            className="gh-page"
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

              {/* Single-Screen Interactive Room Folio Card */}
              <div
                className="gh-split"
                style={{
                  background: "var(--gh-card)",
                  border: "1px solid var(--gh-line)",
                  borderRadius: 20,
                  padding: "clamp(12px, 2vw, 22px)",
                  margin: "10px 0"
                }}
              >
                <div style={{ position: "relative", borderRadius: 14, overflow: "hidden", height: "clamp(165px, 24dvh, 245px)" }}>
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

              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.72rem", color: "var(--gh-muted)" }}>
                <span>Check-in 1:00 PM · Check-out 11:00 AM</span>
                <button type="button" onClick={() => jumpToPage(2)} style={{ appearance: "none", border: "none", background: "none", color: "var(--gh-forest)", fontWeight: 700, cursor: "pointer", padding: 0 }}>
                  Next Page: Direct Tariff ↓
                </button>
              </div>
            </div>
          </section>

          {/* ================= PAGE 03 / 06: DIRECT TARIFF CALCULATOR ================= */}
          <section
            className="gh-page"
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

              <div className="gh-split" style={{ margin: "8px 0" }}>
                <div style={{ display: "grid", gap: 11 }}>
                  {/* FIXED 2-LINE CUSTOM STAY CATEGORY PICKER — ZERO TRUNCATION! */}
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
                          transform: pickerOpen ? "rotate(180deg)" : "none",
                          transition: "transform 0.18s ease"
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

                  {/* Nights + Guests Stepper Row */}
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

                  {/* Family & Meal Toggles */}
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

                {/* Summary Box */}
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

              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.72rem", color: "var(--gh-muted)" }}>
                <span>Free 72h date reschedule via WhatsApp</span>
                <button type="button" onClick={() => jumpToPage(3)} style={{ appearance: "none", border: "none", background: "none", color: "var(--gh-forest)", fontWeight: 700, cursor: "pointer", padding: 0 }}>
                  Next Page: Estate Life ↓
                </button>
              </div>
            </div>
          </section>

          {/* ================= PAGE 04 / 06: ESTATE LIFE & DUBARE ================= */}
          <section
            className="gh-page"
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
                      4 Nearby Coorg Spots
                    </button>
                  </div>
                </div>
              </div>

              <div className="gh-exp-grid" style={{ margin: "10px 0" }}>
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
                            width={52}
                            height={52}
                            loading="lazy"
                            style={{ width: 52, height: 52, borderRadius: 11, objectFit: "cover", flexShrink: 0 }}
                          />
                          <div style={{ minWidth: 0 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: "0.84rem", fontWeight: 700 }}>
                              <Icon size={13} color="#4B711D" style={{ flexShrink: 0 }} />
                              <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.title}</span>
                            </div>
                            <div style={{ fontSize: "0.74rem", color: "var(--gh-muted)", lineHeight: 1.35, marginTop: 2 }}>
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
                          width={60}
                          height={60}
                          loading="lazy"
                          style={{ width: 60, height: 60, borderRadius: 12, objectFit: "cover", flexShrink: 0 }}
                        />
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: "0.88rem", fontWeight: 700 }}>{place.title}</div>
                          <div style={{ fontSize: "0.76rem", color: "var(--gh-muted)", lineHeight: 1.4, marginTop: 2 }}>
                            {place.sub}
                          </div>
                        </div>
                      </div>
                    ))}
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.72rem", color: "var(--gh-muted)" }}>
                <span>Curated on-site by Host Zayan &amp; Caretaker Mr. Nizam</span>
                <button type="button" onClick={() => jumpToPage(4)} style={{ appearance: "none", border: "none", background: "none", color: "var(--gh-forest)", fontWeight: 700, cursor: "pointer", padding: 0 }}>
                  Next Page: Coorg Film ↓
                </button>
              </div>
            </div>
          </section>

          {/* ================= PAGE 05 / 06: MISTY COORG FILM & GUEST PRAISE ================= */}
          <section
            className="gh-page"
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

              <div className="gh-split" style={{ margin: "10px 0" }}>
                <div
                  style={{
                    position: "relative",
                    borderRadius: 18,
                    overflow: "hidden",
                    aspectRatio: "16 / 9",
                    maxHeight: "34dvh",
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

                <div style={{ display: "grid", gap: 12 }}>
                  <div
                    style={{
                      background: "var(--gh-card)",
                      border: "1px solid var(--gh-line)",
                      borderRadius: 16,
                      padding: 16
                    }}
                  >
                    <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--gh-leaf)" }}>
                      ★★★★★ · {REVIEWS[reviewIdx].by}
                    </div>
                    <p style={{ margin: "6px 0 10px", fontSize: "0.85rem", lineHeight: 1.5, color: "var(--gh-ink)" }}>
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
                            padding: 0,
                            transition: "width 0.2s ease"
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
                      fontSize: "0.77rem",
                      color: "var(--gh-forest)",
                      lineHeight: 1.48
                    }}
                  >
                    <Film size={13} style={{ display: "inline", verticalAlign: "-2px", marginRight: 6 }} />
                    <strong>Optional ~40s Greenhouse Estate Film:</strong> We can
                    turn your real Coorg cottage, bonfire &amp; plantation
                    visuals into a soothing signature film for this hero &amp;
                    Instagram Reels.
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.72rem", color: "var(--gh-muted)" }}>
                <span>4.4★ Rated · 303 Verified Google Reviews</span>
                <button type="button" onClick={() => jumpToPage(5)} style={{ appearance: "none", border: "none", background: "none", color: "var(--gh-forest)", fontWeight: 700, cursor: "pointer", padding: 0 }}>
                  Final Page: Host Desk ↓
                </button>
              </div>
            </div>
          </section>

          {/* ================= PAGE 06 / 06: HOST DESK & FAQS ================= */}
          <section
            className="gh-page"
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

              <div className="gh-split" style={{ margin: "8px 0" }}>
                {/* Compact Single-Open Accordion FAQs (Zero overflow on phone!) */}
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
                              transform: isOpen ? "rotate(180deg)" : "none",
                              transition: "transform 0.18s ease"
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

                {/* Direct Contact Card */}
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

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 8,
                  fontSize: "0.72rem",
                  color: "var(--gh-muted)"
                }}
              >
                <div style={{ display: "flex", gap: 14 }}>
                  <Link href="/preview/greenhouse-coorg/privacy" style={{ color: "var(--gh-forest)", fontWeight: 600 }}>
                    Privacy &amp; Guest Policy
                  </Link>
                  <button
                    type="button"
                    onClick={() => jumpToPage(0)}
                    style={{ appearance: "none", border: "none", background: "none", color: "var(--gh-forest)", fontWeight: 600, cursor: "pointer", padding: 0 }}
                  >
                    ↑ Back to Page 01
                  </button>
                </div>
                <a href={yashveerWaHref} target="_blank" rel="noopener noreferrer" style={{ color: "var(--gh-leaf)", fontWeight: 700 }}>
                  Crafted by Yashveer · VISION Studios
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
