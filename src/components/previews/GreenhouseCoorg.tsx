"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Award,
  Calendar,
  Car,
  Check,
  Coffee,
  Compass,
  Film,
  Flame,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Trees,
  Users,
  Utensils,
  Volume2,
  VolumeX,
  Wifi
} from "lucide-react";

interface RoomCategory {
  id: string;
  tier: "couple" | "family" | "group";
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
    tier: "couple",
    tierBadge: "Most Loved · Private Forest Cottage",
    name: "Private Coffee Estate Cottage",
    bed: "King Bed · Pitched Red-Tile Roof · Attached Western Bath",
    maxGuests: 3,
    defaultGuests: 2,
    splitBasis: 2,
    directInr: 2940,
    otaInr: 3675,
    image: "/images/greenhouse/room-cottage.webp",
    summary:
      "Tucked beneath towering silver-oak and coffee trees in a quiet zone of the estate — private sit-out veranda, king bed, 24/7 hot geyser, and birdsong at dawn.",
    perks: ["Complimentary Breakfast", "Quiet Plantation Zone", "24/7 Hot Geyser"],
    zotelUrl: "https://www.zotel.ai/hotels/greenhouse-homestay"
  },
  {
    id: "balcony-king",
    tier: "couple",
    tierBadge: "Sunset Lake & Garden View",
    name: "Plantation Balcony King Room",
    bed: "King Bed · Private View Balcony · Attached Western Bath",
    maxGuests: 3,
    defaultGuests: 2,
    splitBasis: 2,
    directInr: 2688,
    otaInr: 3360,
    image: "/images/greenhouse/room-balcony.webp",
    summary:
      "Elevated private balcony overlooking misty greenery and evening sunset skies — guest favourite for slow Coorg filter coffee at dusk.",
    perks: ["Private View Balcony", "Complimentary Breakfast", "WFH-Ready WiFi"],
    zotelUrl: "https://www.zotel.ai/hotels/greenhouse-homestay"
  },
  {
    id: "deluxe-queen",
    tier: "couple",
    tierBadge: "Smart Couple Escape",
    name: "Deluxe Estate Queen Room",
    bed: "Queen Bed · Attached Western Bath & 24/7 Geyser",
    maxGuests: 3,
    defaultGuests: 2,
    splitBasis: 2,
    directInr: 2688,
    otaInr: 3360,
    image: "/images/greenhouse/room-deluxe.webp",
    summary:
      "Spotless, peaceful room steps from our open-air Coorg dining pavilion, garden lawn, and plantation walking trail.",
    perks: ["₹1,344 / guest (for 2)", "Complimentary Breakfast", "Free Gated Parking"],
    zotelUrl: "https://www.zotel.ai/hotels/greenhouse-homestay"
  },
  {
    id: "family-3bhk",
    tier: "family",
    tierBadge: "3 Private Bedrooms · Up to 9 Guests",
    name: "3BHK Private Family Residence",
    bed: "3 Bedrooms · Living Hall · Attached Western Baths & Geysers",
    maxGuests: 9,
    defaultGuests: 6,
    splitBasis: 6,
    directInr: 9629,
    otaInr: 12036,
    image: "/images/greenhouse/room-3bhk.webp",
    summary:
      "Three separate bedrooms with a shared family living space — ideal for parents, kids, and grandparents travelling together near Dubare.",
    perks: ["Elder-Friendly Easy Access", "Pure-Veg & Kodava Meals", "Up to 9 Guests"],
    zotelUrl: "https://www.zotel.ai/hotels/greenhouse-homestay"
  },
  {
    id: "family-5",
    tier: "family",
    tierBadge: "Single-Suite Family Stay · Up to 6",
    name: "Family 5-Sharing Suite",
    bed: "Spacious Multi-Bed Suite · Attached Western Bath & Geyser",
    maxGuests: 6,
    defaultGuests: 5,
    splitBasis: 5,
    directInr: 9440,
    otaInr: 11800,
    image: "/images/greenhouse/room-5share.webp",
    summary:
      "Generous single-suite layout so parents and children stay together comfortably with 100% privacy, power backup, and safe doorstep parking.",
    perks: ["Kids Under 6 Stay Free", "24/7 Caretaker Support", "Breakfast Included"],
    zotelUrl: "https://www.zotel.ai/hotels/greenhouse-homestay"
  },
  {
    id: "cottage-6",
    tier: "group",
    tierBadge: "Friends & Road-Trip Favourite · Up to 9",
    name: "Cottage 6-Sharing Group Retreat",
    bed: "Group King Layout · Attached Bath · Direct Lawn Access",
    maxGuests: 9,
    defaultGuests: 7,
    splitBasis: 9,
    directInr: 9440,
    otaInr: 11800,
    image: "/images/greenhouse/room-6share.webp",
    summary:
      "Built for Bengaluru & Mysuru friend groups — step right out onto the garden for badminton, lawn cricket, evening BBQ, and bonfire nights.",
    perks: ["₹1,049 / guest (for 9)", "Cricket, Badminton & Games", "Campfire Zone Access"],
    zotelUrl: "https://www.zotel.ai/hotels/greenhouse-homestay"
  },
  {
    id: "entire-villa",
    tier: "group",
    tierBadge: "Exclusive Estate Buyout · Up to 18 Guests",
    name: "Entire 6-Bedroom Estate Villa",
    bed: "6 Bedrooms · 6 Attached Baths · Private Lawn & Bonfire Arena",
    maxGuests: 18,
    defaultGuests: 14,
    splitBasis: 16,
    directInr: 47200,
    otaInr: 59000,
    image: "/images/greenhouse/room-villa.webp",
    summary:
      "Reserve the entire 6-bedroom villa, private garden lawn, and dedicated campfire circle exclusively for your family celebration, reunion, or team offsite.",
    perks: ["Save ₹11,800/night Direct", "100% Exclusive Villa & Lawn", "Custom Feast Concierge"],
    zotelUrl: "https://www.zotel.ai/hotels/greenhouse-homestay"
  }
];

const EXPERIENCES = [
  {
    title: "Pure-Veg & Kodava Home Kitchen",
    tag: "Breakfast Free · Lunch/Dinner to Order",
    desc: "Fresh South Indian pure-veg & authentic Coorg non-veg meals cooked to order — mild kids' meals & warm milk happily arranged.",
    img: "/images/greenhouse/exp-dining.webp",
    icon: Utensils
  },
  {
    title: "Starlit Campfire & Evening Music",
    tag: "Dedicated Garden Bonfire Zone",
    desc: "Unwind beside a crackling outdoor campfire with music under the stars (respecting Kodagu 10:00 PM quiet hours for peaceful sleep).",
    img: "/images/greenhouse/exp-campfire.webp",
    icon: Flame
  },
  {
    title: "Live Outdoor Veg & Non-Veg BBQ",
    tag: "Freshly Grilled by the Fire",
    desc: "Smoky, freshly marinated vegetarian and non-vegetarian barbecue platters served hot right beside your evening bonfire.",
    img: "/images/greenhouse/exp-bbq.webp",
    icon: Sparkles
  },
  {
    title: "5-Acre Coffee & Pepper Walk",
    tag: "Complimentary On-Estate Trail",
    desc: "Guided morning walk through our own 5-acre coffee & spice plantation — breathe misty Kodagu air with fresh estate filter coffee.",
    img: "/images/greenhouse/exp-plantation.webp",
    icon: Trees
  },
  {
    title: "Off-Road Forest Jeep Safari",
    tag: "Curated by Host Zayan",
    desc: "4x4 off-road jeep adventures across scenic Coorg ridges, forest streams, and misty viewpoints arranged right from our gate.",
    img: "/images/greenhouse/exp-jeep.webp",
    icon: Compass
  },
  {
    title: "Trekking, Cricket & Badminton",
    tag: "Indoor & Lawn Activities",
    desc: "Guided morning hill treks plus on-estate lawn cricket, badminton, football, chess, and cards for kids, families, and groups.",
    img: "/images/greenhouse/exp-trekking.webp",
    icon: MapPin
  }
];

const NEARBY = [
  {
    name: "Dubare Elephant River Camp",
    dist: "1.2 km · 3 min drive",
    desc: "Watch & feed elephants bathing along the Cauvery River bank right down Dubare Road.",
    img: "/images/greenhouse/near-dubare.webp"
  },
  {
    name: "Kaveri Nisargadhama Bamboo Island",
    dist: "6.5 km · 12 min drive",
    desc: "64-acre Cauvery river island with hanging rope bridge, bamboo groves, and deer park.",
    img: "/images/greenhouse/near-nisargadhama.webp"
  },
  {
    name: "Kushalnagar Town & NH-275",
    dist: "9 km · 15 min smooth tarmac",
    desc: "Easy sedan-friendly paved access from Mysuru/Bengaluru highway, Golden Temple (Bylakuppe), ATMs & pharmacies.",
    img: "/images/greenhouse/estate-view.webp"
  },
  {
    name: "Harangi Backwaters & Madikeri",
    dist: "14 km / 28 km scenic drive",
    desc: "Tranquil sunset reservoir backwaters (14 km) and Madikeri's Raja's Seat & Abbey Falls (28 km).",
    img: "/images/greenhouse/near-harangi.webp"
  }
];

const REVIEWS = [
  {
    guest: "Sharmishtha · Group Stay",
    quote:
      "Cozy rooms, great food, and an awesome bonfire setup. The coffee plantation is just metres away — special mention to Zayan for managing everything smoothly!"
  },
  {
    guest: "Kiran · Family Holiday",
    quote:
      "Without doubt one of my favourite homestays in Coorg. Warmly welcomed by Zayan and the staff — the atmosphere truly felt like home."
  },
  {
    guest: "Pratik · Family with Elders",
    quote:
      "Very peaceful and right near Dubare Camp. Caretaker Mr. Nizam is so supportive and helpful, and the home-cooked dinner was delicious."
  },
  {
    guest: "Shekar · Couple & Kids",
    quote:
      "Spotless hygiene and 24-hour hospitality near Dubare Elephant Camp. We planned for only one night and extended another day because of the service!"
  }
];

function CoorgLazyImage({
  src,
  alt,
  eager = false,
  aspectRatio = "16 / 10"
}: {
  src: string;
  alt: string;
  eager?: boolean;
  aspectRatio?: string;
}) {
  const [loaded, setLoaded] = useState(eager);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (imgRef.current?.complete) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <div className="gh-lazy-wrap" style={{ aspectRatio }}>
      {!loaded && (
        <div className="gh-lazy-mist" aria-hidden="true">
          <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
            <path
              d="M24 8L9 21h5v16h20V21h5L24 8z"
              stroke="#2C4A2E"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.45"
            />
            <path
              d="M16 7c3-4 13-4 16 0"
              stroke="#4D7A32"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.55"
            />
          </svg>
        </div>
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding={eager ? "sync" : "async"}
        fetchPriority={eager ? "high" : "auto"}
        onLoad={() => setLoaded(true)}
        className={`gh-lazy-img ${loaded ? "is-loaded" : ""}`}
      />
    </div>
  );
}

/**
 * Non-blocking Floating Dubare Coracle & Tree-House Toast (~0.9s):
 * Never blocks hero LCP paint (< 1s LCP!) while giving guests a memorable
 * Coorg river coracle + Greenhouse tree-over-cottage welcome animation.
 */
function CoorgCoracleBadge() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setGone(true), 1350);
    return () => window.clearTimeout(t);
  }, []);

  if (gone) return null;

  return (
    <div className="gh-coracle-toast" aria-hidden="true">
      <svg width="46" height="38" viewBox="0 0 120 96" fill="none">
        <path
          className="gh-mist-wisp"
          d="M46 22c0-5 6-6 6-11M60 20c0-5 6-6 6-11M74 22c0-5 6-6 6-11"
          stroke="#A8C488"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M42 40L60 25L78 40"
          stroke="#F6F4EC"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g className="gh-coracle-boat">
          <path
            d="M28 54C33 70 87 70 92 54H28Z"
            fill="#50731E"
            stroke="#F6F4EC"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M74 43L89 68"
            stroke="#D9B471"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </g>
        <path
          d="M16 75C28 71 40 79 52 75C64 71 76 79 88 75C96 72 102 75 106 76"
          stroke="#A8C488"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <div>
        <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.02rem", color: "#F6F4EC", lineHeight: 1.1 }}>
          Welcome to Coorg&rsquo;s 5-Acre Sanctuary
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "#A8C488", letterSpacing: "0.06em", marginTop: 2 }}>
          DUBARE ROAD · KUSHALNAGAR
        </div>
      </div>
    </div>
  );
}

/**
 * Dedicated Coorg Misty Homestay Film Player (No city-flat bleed!)
 */
function CoorgEstateFilmSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        }
      },
      { threshold: 0.25 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    const next = !muted;
    v.muted = next;
    setMuted(next);
    if (!next) v.play().catch(() => {});
  };

  return (
    <section className="cl-band">
      <div className="pv-wrap">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: 26,
            alignItems: "center",
            background: "var(--gh-card)",
            border: "1px solid rgba(30,51,27,0.12)",
            borderRadius: 22,
            padding: "clamp(18px, 3vw, 28px)"
          }}
        >
          <div>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                padding: "5px 12px",
                borderRadius: 999,
                background: "var(--gh-moss)",
                color: "var(--gh-forest)",
                fontSize: "0.73rem",
                fontWeight: 700
              }}
            >
              <Film size={14} />
              <span>COORG MONSOON &amp; WINTER MOOD</span>
            </span>
            <h2 className="cl-h2" style={{ marginTop: 10 }}>
              Feel the misty plantation calm <em>before</em> you pack.
            </h2>
            <p style={{ margin: "10px 0 0", fontSize: "0.9rem", color: "var(--gh-muted)", lineHeight: 1.6 }}>
              Rain-kissed timber verandas, steaming filter coffee at dawn, and
              five quiet acres of green Kodagu canopy — tap the sound button on
              the film to hear the gentle rain &amp; acoustic ambience.
            </p>
            <p
              style={{
                margin: "12px 0 0",
                padding: "10px 13px",
                borderRadius: 12,
                background: "#F1F4EC",
                fontSize: "0.79rem",
                color: "var(--gh-forest)",
                lineHeight: 1.5
              }}
            >
              <strong>Note for Greenhouse Homestay:</strong> We can also produce
              a bespoke <strong>~40-second Signature Estate Walkthrough Film</strong>{" "}
              from your real cottages, bonfire &amp; plantation paths for both
              this website and Instagram Reels (zero camera crew needed).
            </p>
          </div>

          <div
            style={{
              position: "relative",
              borderRadius: 18,
              overflow: "hidden",
              aspectRatio: "16 / 9",
              background: "#162114"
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
                top: 12,
                left: 12,
                padding: "4px 10px",
                borderRadius: 999,
                background: "rgba(22,33,20,0.78)",
                color: "#F6F4EC",
                fontFamily: "var(--font-mono)",
                fontSize: "0.66rem"
              }}
            >
              MISTY ESTATE WALKTHROUGH SAMPLE
            </span>
            <button
              type="button"
              onClick={toggleSound}
              style={{
                position: "absolute",
                bottom: 12,
                right: 12,
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                minHeight: 36,
                padding: "0 14px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.28)",
                background: muted ? "rgba(22,33,20,0.84)" : "#4B711D",
                color: "#F6F4EC",
                fontSize: "0.76rem",
                fontWeight: 600,
                cursor: "pointer"
              }}
            >
              {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              <span>{muted ? "Tap for soothing rain sound" : "Ambient sound on"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function GreenhouseCoorg() {
  const [personaFilter, setPersonaFilter] = useState<"all" | "couple" | "family" | "group">("all");
  const [selectedRoomId, setSelectedRoomId] = useState<string>("estate-cottage");
  const [nights, setNights] = useState<number>(2);
  const [guests, setGuests] = useState<number>(2);
  const [guestName, setGuestName] = useState<string>("");
  const [checkIn, setCheckIn] = useState<string>("");
  const [elderFriendly, setElderFriendly] = useState<boolean>(false);
  const [includeMeals, setIncludeMeals] = useState<boolean>(false);

  const visibleRooms =
    personaFilter === "all" ? ROOMS : ROOMS.filter((r) => r.tier === personaFilter);

  const activeRoom = ROOMS.find((r) => r.id === selectedRoomId) ?? ROOMS[0];

  const handleSelectRoom = (room: RoomCategory) => {
    setSelectedRoomId(room.id);
    setGuests(room.defaultGuests);
    document.getElementById("direct-booking")?.scrollIntoView({ behavior: "smooth" });
  };

  const directTotal = activeRoom.directInr * nights;
  const otaTotal = activeRoom.otaInr * nights;
  const totalSaved = otaTotal - directTotal;
  const perPersonPerNight = Math.round(
    activeRoom.directInr / Math.max(1, Math.min(guests, activeRoom.maxGuests))
  );

  // Clean general availability WhatsApp link for Hero / Contact
  const generalWaHref =
    "https://wa.me/919380695521?text=" +
    encodeURIComponent(
      "Hi Zayan! Checking room availability & direct website tariff at Greenhouse Homestay Coorg."
    );

  // Detailed calculator WhatsApp link
  const calcWaMessage = [
    `Hi Zayan & Greenhouse Homestay team!`,
    `I'd like to reserve direct via your website (Direct Estate Tariff):`,
    `• Stay: ${activeRoom.name}`,
    `• Duration: ${nights} ${nights === 1 ? "Night" : "Nights"} · ${guests} ${guests === 1 ? "Guest" : "Guests"}`,
    checkIn ? `• Check-in Date: ${checkIn}` : null,
    guestName.trim() ? `• Guest Name: ${guestName.trim()}` : null,
    elderFriendly ? `• Note: Travelling with family/seniors (prefer easy ground access)` : null,
    includeMeals ? `• Add-on: Please share home-cooked Veg/Kodava dinner & BBQ options` : null,
    `• Direct Tariff: ₹${directTotal.toLocaleString("en-IN")} incl. GST & breakfast (saving ₹${totalSaved.toLocaleString("en-IN")} vs OTA)`
  ]
    .filter(Boolean)
    .join("\n");

  const calcWaHref = `https://wa.me/919380695521?text=${encodeURIComponent(calcWaMessage)}`;

  const yashveerWaHref =
    "https://wa.me/917398201362?text=" +
    encodeURIComponent(
      "Hi Yashveer, just checked the custom Greenhouse Homestay Coorg website preview — let's discuss taking it live on greenhousehomestay.com!"
    );

  return (
    <div className="w-clinic gh-root">
      <CoorgCoracleBadge />

      <style>{`
        .gh-root {
          --gh-forest: #1E331B;
          --gh-leaf: #4B711D;
          --gh-moss: #EAF0E3;
          --gh-canvas: #F6F4EC;
          --gh-card: #FCFBF7;
          --gh-gold: #C89B4B;
          --gh-ink: #182316;
          --gh-muted: #53614F;
          background: var(--gh-canvas);
          color: var(--gh-ink);
          scroll-behavior: smooth;
          padding-bottom: 68px;
        }
        @media (min-width: 768px) {
          .gh-root { padding-bottom: 0; }
        }
        .gh-coracle-toast {
          position: fixed;
          bottom: 22px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 9999;
          background: rgba(26, 45, 23, 0.94);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(168, 196, 136, 0.35);
          box-shadow: 0 18px 40px rgba(0,0,0,0.22);
          border-radius: 999px;
          padding: 10px 20px 10px 14px;
          display: inline-flex;
          align-items: center;
          gap: 12px;
          pointer-events: none;
          white-space: nowrap;
          animation: ghToastIn 0.28s ease, ghToastOut 0.35s ease 1.0s forwards;
        }
        @keyframes ghToastIn {
          from { opacity: 0; transform: translate(-50%, 12px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
        @keyframes ghToastOut {
          to { opacity: 0; transform: translate(-50%, 8px); visibility: hidden; }
        }
        .gh-coracle-boat {
          animation: ghBob 0.9s ease-in-out infinite alternate;
          transform-origin: center;
        }
        .gh-mist-wisp {
          animation: ghMistRise 1.1s ease-in-out infinite alternate;
        }
        @keyframes ghBob {
          0% { transform: translateY(-2px) rotate(-1.5deg); }
          100% { transform: translateY(2px) rotate(1.5deg); }
        }
        @keyframes ghMistRise {
          0% { opacity: 0.35; transform: translateY(2px); }
          100% { opacity: 0.95; transform: translateY(-3px); }
        }
        .gh-lazy-wrap {
          position: relative;
          width: 100%;
          overflow: hidden;
          background: #E5E9DD;
        }
        .gh-lazy-mist {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          background: linear-gradient(110deg, #E5E9DD 25%, #F1F4EC 45%, #E5E9DD 65%);
          background-size: 200% 100%;
          animation: ghShimmer 1.5s linear infinite;
        }
        @keyframes ghShimmer {
          to { background-position-x: -200%; }
        }
        .gh-lazy-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          opacity: 0;
          transform: scale(1.02);
          transition: opacity 0.42s ease, transform 0.5s ease;
        }
        .gh-lazy-img.is-loaded {
          opacity: 1;
          transform: scale(1);
        }
        .gh-beam-card {
          position: relative;
          border-radius: 24px;
          padding: 2px;
          background: linear-gradient(135deg, rgba(75,113,29,0.32), rgba(200,155,75,0.4), rgba(30,51,27,0.22));
          overflow: hidden;
        }
        .gh-beam-card::before {
          content: "";
          position: absolute;
          inset: -60%;
          background: conic-gradient(from 0deg, transparent 74%, #4B711D 87%, #D9B471 95%, transparent 100%);
          animation: ghSpinBeam 8s linear infinite;
        }
        @keyframes ghSpinBeam {
          to { transform: rotate(360deg); }
        }
        .gh-beam-inner {
          position: relative;
          z-index: 1;
          background: var(--gh-card);
          border-radius: 22px;
          padding: clamp(18px, 3.2vw, 34px);
        }
        .gh-shimmer-btn {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 46px;
          padding: 0 20px;
          border-radius: 999px;
          background: var(--gh-forest);
          color: #F6F4EC;
          font-weight: 600;
          font-size: 0.9rem;
          text-decoration: none;
          border: none;
          cursor: pointer;
          transition: transform 0.16s ease, background-color 0.2s ease;
        }
        .gh-shimmer-btn:hover {
          transform: translateY(-1px);
          background: #142412;
        }
        .gh-shimmer-btn::after {
          content: "";
          position: absolute;
          top: 0;
          left: -120%;
          width: 65%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          animation: ghBtnSweep 3.8s ease-in-out infinite;
        }
        @keyframes ghBtnSweep {
          0%, 58% { left: -120%; }
          100% { left: 160%; }
        }
        .gh-marquee {
          overflow: hidden;
          mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
        }
        .gh-marquee-track {
          display: flex;
          gap: 16px;
          width: max-content;
          animation: ghScrollMarquee 36s linear infinite;
        }
        .gh-marquee-track:hover {
          animation-play-state: paused;
        }
        @keyframes ghScrollMarquee {
          to { transform: translateX(-50%); }
        }
        .gh-room-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
          gap: 20px;
          margin-top: 24px;
        }
        .gh-room-card {
          background: var(--gh-card);
          border: 1px solid rgba(30, 51, 27, 0.12);
          border-radius: 20px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .gh-room-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 34px rgba(24, 35, 22, 0.08);
          border-color: var(--gh-leaf);
        }
        .gh-room-card.is-selected {
          border: 2px solid var(--gh-forest);
          box-shadow: 0 14px 30px rgba(30, 51, 27, 0.12);
        }
        .gh-mobile-bar {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 90;
          background: rgba(24, 35, 22, 0.96);
          backdrop-filter: blur(12px);
          color: #F6F4EC;
          padding: 10px 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          border-top: 1px solid rgba(168,196,136,0.22);
        }
        @media (min-width: 768px) {
          .gh-mobile-bar { display: none; }
        }
        .gh-root .cl-tab {
          appearance: none;
          border: 1px solid rgba(30, 51, 27, 0.18);
          background: #FCFBF7;
          color: var(--gh-ink);
          padding: 8px 14px;
          border-radius: 999px;
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease;
        }
        .gh-root .cl-tab:hover {
          border-color: var(--gh-forest);
        }
        .gh-root .cl-tab.is-active {
          background: var(--gh-forest);
          border-color: var(--gh-forest);
          color: #F6F4EC;
        }
        .gh-sticky-header {
          position: sticky;
          top: 0;
          z-index: 60;
        }
        .gh-footer {
          padding: 28px 0;
          font-size: 0.84rem;
        }
        .gh-footer-inner {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
        }
        @media (max-width: 480px) {
          .gh-header-cta {
            padding: 0 12px !important;
            font-size: 0.76rem !important;
            white-space: nowrap;
          }
          .gh-root .cl-brand-name {
            font-size: 0.96rem;
          }
        }
        .gh-claim-sub { display: inline; }
        @media (max-width: 640px) {
          .gh-claim-sub { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .gh-coracle-toast { display: none; }
          .gh-beam-card::before, .gh-shimmer-btn::after, .gh-marquee-track { animation: none; }
        }
      `}</style>

      {/* Compact Owner Preview Ribbon (Zero USD/$1,000 bounce — routes straight to Yashveer on WhatsApp) */}
      <div className="vs-claim-bar">
        <div className="vs-claim-inner">
          <span className="vs-claim-left">
            <span className="vs-claim-dot" aria-hidden="true" />
            <span>
              Custom Preview for Greenhouse Homestay
              <span className="gh-claim-sub"> · Plugs into your existing Zotel UPI &amp; WhatsApp</span>
            </span>
          </span>
          <div className="vs-claim-actions">
            <a
              href={yashveerWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="vs-claim-cta"
            >
              <span>Go Live on greenhousehomestay.com · Chat with Yashveer</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Header with Real Greenhouse Logo */}
      <header
        className="cl-header gh-sticky-header"
        style={{
          background: "rgba(246, 244, 236, 0.94)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(30, 51, 27, 0.1)"
        }}
      >
        <div className="pv-wrap cl-header-inner">
          <a href="#top" className="cl-brand" style={{ textDecoration: "none", minWidth: 0 }}>
            <img
              src="/images/greenhouse/logo.webp"
              alt="Greenhouse Homestay Coorg Logo"
              width={48}
              height={34}
              style={{ objectFit: "contain", display: "block", flexShrink: 0 }}
            />
            <div style={{ minWidth: 0 }}>
              <div className="cl-brand-name" style={{ color: "var(--gh-forest)", whiteSpace: "nowrap" }}>
                Greenhouse Homestay
              </div>
              <div style={{ fontSize: "0.71rem", color: "var(--gh-muted)", whiteSpace: "nowrap" }}>
                Dubare Rd · Coorg
              </div>
            </div>
          </a>

          <nav className="cl-nav" aria-label="Greenhouse Homestay navigation">
            <a href="#stays">Rooms &amp; Villa</a>
            <a href="#direct-booking">Direct Tariff</a>
            <a href="#experiences">Estate Life</a>
            <a href="#nearby">Near Dubare</a>
            <a href="#faqs">FAQs</a>
          </nav>

          <a href="#direct-booking" className="gh-shimmer-btn gh-header-cta" style={{ minHeight: 38, padding: "0 15px", fontSize: "0.82rem", flexShrink: 0 }}>
            <Calendar size={14} />
            <span>Book Direct</span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="cl-hero">
          <div className="pv-wrap cl-hero-grid">
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "6px 13px",
                  borderRadius: 999,
                  background: "var(--gh-moss)",
                  color: "var(--gh-forest)",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  marginBottom: 16
                }}
              >
                <Award size={14} />
                <span>300+ Happy Guest Reviews · 1.2 km from Dubare Elephant Camp</span>
              </div>

              <h1 className="cl-h1" style={{ color: "var(--gh-ink)" }}>
                Five acres of <em>coffee-estate</em> calm on Dubare Road.
              </h1>

              <p className="cl-sub" style={{ color: "var(--gh-muted)" }}>
                A gated Coorg coffee &amp; pepper sanctuary in Kushalnagar —
                private forest cottages for couples, spacious 3BHK &amp; family
                suites, and an exclusive 6-bedroom villa buyout with home-cooked
                Kodava meals, bonfire nights, and{" "}
                <strong>privileged 20% direct estate tariffs</strong>.
              </p>

              {/* Quick Persona Jump Pills */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 18 }}>
                <button
                  type="button"
                  className="cl-pill"
                  style={{ cursor: "pointer", border: "1px solid rgba(30,51,27,0.18)" }}
                  onClick={() => {
                    setPersonaFilter("couple");
                    handleSelectRoom(ROOMS[0]);
                  }}
                >
                  Couples: Cottages from ₹2,688
                </button>
                <button
                  type="button"
                  className="cl-pill"
                  style={{ cursor: "pointer", border: "1px solid rgba(30,51,27,0.18)" }}
                  onClick={() => {
                    setPersonaFilter("family");
                    handleSelectRoom(ROOMS[3]);
                  }}
                >
                  Families: 3BHK Residence ₹9,629
                </button>
                <button
                  type="button"
                  className="cl-pill"
                  style={{ cursor: "pointer", border: "1px solid rgba(30,51,27,0.18)" }}
                  onClick={() => {
                    setPersonaFilter("group");
                    handleSelectRoom(ROOMS[6]);
                  }}
                >
                  Full 6BR Villa Buyout: ₹47,200
                </button>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 24 }}>
                <a href="#stays" className="gh-shimmer-btn">
                  <span>Explore All 7 Stays</span>
                  <ArrowUpRight size={16} />
                </a>
                <a
                  href={generalWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cl-btn cl-btn-ghost"
                  style={{ minHeight: 46 }}
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp Host Zayan</span>
                </a>
              </div>
            </div>

            <div className="cl-hero-frame">
              <CoorgLazyImage
                src="/images/greenhouse/room-cottage.webp"
                alt="Private red-tiled roof coffee estate cottage at Greenhouse Homestay Coorg"
                eager
                aspectRatio="16 / 11"
              />
              <div className="cl-hero-caption">
                <strong>Private Coffee Estate Cottage · Kushalnagar</strong>
                <span style={{ color: "var(--gh-leaf)", fontWeight: 700 }}>
                  ₹2,940 Direct · Breakfast Included
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Magic UI Guest Review Marquee */}
        <section style={{ padding: "14px 0 32px" }}>
          <div className="pv-wrap">
            <div className="gh-marquee" aria-label="Verified guest reviews">
              <div className="gh-marquee-track">
                {[...REVIEWS, ...REVIEWS].map((r, i) => (
                  <div
                    key={`${r.guest}-${i}`}
                    style={{
                      width: 330,
                      background: "var(--gh-card)",
                      border: "1px solid rgba(30, 51, 27, 0.1)",
                      borderRadius: 16,
                      padding: "14px 18px",
                      flexShrink: 0
                    }}
                  >
                    <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--gh-leaf)" }}>
                      ★★★★★ · {r.guest}
                    </div>
                    <p style={{ margin: "6px 0 0", fontSize: "0.83rem", color: "var(--gh-ink)", lineHeight: 1.5 }}>
                      &ldquo;{r.quote}&rdquo;
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* All 7 Real Rooms & Villas with Persona Filters */}
        <section id="stays" className="cl-band" style={{ background: "#EFECE1" }}>
          <div className="pv-wrap">
            {/* Family, Senior, WFH & Driveway Trust Strip */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
                gap: 10,
                marginBottom: 24
              }}
            >
              {[
                "Smooth Tarmac Driveway · Free Gated Sedan/SUV Parking",
                "Pure-Veg South Indian & Kodava Kitchen · Kids' Mild Meals",
                "24/7 Hot Geysers, Western Baths, WiFi & Power Backup",
                "Quiet Couple Cottages Separated from Evening Bonfire Lawn"
              ].map((assurance) => (
                <div
                  key={assurance}
                  style={{
                    background: "var(--gh-card)",
                    border: "1px solid rgba(30,51,27,0.1)",
                    borderRadius: 12,
                    padding: "10px 13px",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    color: "var(--gh-forest)"
                  }}
                >
                  <Check size={14} color="#4B711D" style={{ flexShrink: 0 }} />
                  <span>{assurance}</span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16 }}>
              <div>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.73rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--gh-leaf)", fontWeight: 600 }}>
                  17 ROOMS ACROSS 5 ACRES · CHECK-IN 1:00 PM / CHECK-OUT 11:00 AM
                </span>
                <h2 className="cl-h2" style={{ marginTop: 6 }}>
                  Crafted for <em>every</em> kind of Coorg stay.
                </h2>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }} role="group" aria-label="Filter rooms by traveller type">
                {[
                  { id: "all", label: "All 7 Stays" },
                  { id: "couple", label: "Couples & Quiet Cottages" },
                  { id: "family", label: "Families & Seniors (Up to 9)" },
                  { id: "group", label: "Groups & 6BR Villa Buyout" }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={personaFilter === tab.id}
                    className={`cl-tab ${personaFilter === tab.id ? "is-active" : ""}`}
                    onClick={() => setPersonaFilter(tab.id as typeof personaFilter)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="gh-room-grid">
              {visibleRooms.map((room) => {
                const isSelected = room.id === activeRoom.id;
                const honestPerGuest = Math.round(room.directInr / room.splitBasis);
                return (
                  <article
                    key={room.id}
                    className={`gh-room-card ${isSelected ? "is-selected" : ""}`}
                  >
                    <div>
                      <div style={{ position: "relative" }}>
                        <CoorgLazyImage src={room.image} alt={room.name} aspectRatio="16 / 10" />
                        <span
                          style={{
                            position: "absolute",
                            top: 12,
                            left: 12,
                            background: "rgba(24, 35, 22, 0.86)",
                            color: "#F6F4EC",
                            fontSize: "0.69rem",
                            fontWeight: 600,
                            padding: "4px 10px",
                            borderRadius: 999
                          }}
                        >
                          {room.tierBadge}
                        </span>
                      </div>

                      <div style={{ padding: "18px 18px 12px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                          <div className="num" style={{ fontSize: "1.22rem", fontWeight: 700, color: "var(--gh-forest)" }}>
                            ₹{room.directInr.toLocaleString("en-IN")}
                            <span style={{ fontSize: "0.76rem", fontWeight: 500, color: "var(--gh-muted)" }}> / night</span>
                          </div>
                          <span className="num" style={{ fontSize: "0.78rem", color: "#8B5E34", textDecoration: "line-through" }}>
                            ₹{room.otaInr.toLocaleString("en-IN")} OTA
                          </span>
                        </div>

                        <div style={{ fontSize: "0.74rem", color: "var(--gh-leaf)", fontWeight: 600, marginTop: 2 }}>
                          Incl. GST &amp; breakfast · ₹{honestPerGuest.toLocaleString("en-IN")}/guest (for {room.splitBasis}) · Max {room.maxGuests}
                        </div>

                        <h3 style={{ margin: "10px 0 5px", fontSize: "1.08rem", color: "var(--gh-ink)" }}>
                          {room.name}
                        </h3>
                        <div style={{ fontSize: "0.77rem", color: "var(--gh-muted)", fontWeight: 500 }}>
                          {room.bed}
                        </div>
                        <p style={{ margin: "8px 0 0", fontSize: "0.84rem", color: "var(--gh-muted)", lineHeight: 1.52 }}>
                          {room.summary}
                        </p>

                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
                          {room.perks.map((p) => (
                            <span
                              key={p}
                              style={{
                                fontSize: "0.72rem",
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
                      </div>
                    </div>

                    <div style={{ padding: "12px 18px 18px" }}>
                      <button
                        type="button"
                        onClick={() => handleSelectRoom(room)}
                        className="gh-shimmer-btn"
                        style={{ width: "100%", minHeight: 42, fontSize: "0.84rem" }}
                      >
                        {isSelected ? <Check size={15} /> : <Calendar size={15} />}
                        <span>{isSelected ? "Selected in Tariff Calculator" : "Select & Check Direct Tariff"}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Magic UI Border-Beam Direct Booking & Per-Guest Calculator */}
        <section id="direct-booking" className="cl-band">
          <div className="pv-wrap">
            <div className="gh-beam-card">
              <div className="gh-beam-inner">
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 272px), 1fr))",
                    gap: 26,
                    alignItems: "center"
                  }}
                >
                  <div>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "4px 11px",
                        borderRadius: 999,
                        background: "var(--gh-moss)",
                        color: "var(--gh-forest)",
                        fontSize: "0.73rem",
                        fontWeight: 700
                      }}
                    >
                      <span>PRIVILEGED DIRECT ESTATE TARIFF · INCL. GST &amp; BREAKFAST</span>
                    </span>

                    <h2 className="cl-h2" style={{ marginTop: 10 }}>
                      Reserve directly with <em>Host Zayan.</em>
                    </h2>
                    <p style={{ margin: "8px 0 16px", fontSize: "0.89rem", color: "var(--gh-muted)", lineHeight: 1.55 }}>
                      Zero MakeMyTrip/Booking.com commission markup — pay
                      instantly via UPI on our live Zotel calendar, or confirm
                      on WhatsApp with flexible 72-hour date reschedule support.
                    </p>

                    <label htmlFor="gh-room-sel" style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "var(--gh-muted)", marginBottom: 6 }}>
                      Stay Category
                    </label>
                    <select
                      id="gh-room-sel"
                      value={activeRoom.id}
                      onChange={(e) => {
                        const found = ROOMS.find((r) => r.id === e.target.value);
                        if (found) {
                          setSelectedRoomId(found.id);
                          setGuests(found.defaultGuests);
                        }
                      }}
                      style={{
                        width: "100%",
                        minWidth: 0,
                        minHeight: 44,
                        padding: "0 12px",
                        borderRadius: 12,
                        border: "1px solid rgba(30,51,27,0.2)",
                        background: "#FFF",
                        fontSize: "1rem",
                        fontWeight: 600,
                        color: "var(--gh-ink)"
                      }}
                    >
                      {ROOMS.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.name} — ₹{r.directInr.toLocaleString("en-IN")}/night (Up to {r.maxGuests})
                        </option>
                      ))}
                    </select>

                    {/* Responsive Nights & Guests (Zero 390px iOS overflow) */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 175px), 1fr))",
                        gap: 12,
                        marginTop: 14
                      }}
                    >
                      <div>
                        <span style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "var(--gh-muted)", marginBottom: 6 }}>
                          Nights (1 PM In / 11 AM Out)
                        </span>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          {[1, 2, 3, 4].map((n) => (
                            <button
                              key={n}
                              type="button"
                              className={`cl-tab num ${nights === n ? "is-active" : ""}`}
                              onClick={() => setNights(n)}
                              style={{ padding: "6px 12px" }}
                            >
                              {n}N
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="gh-guests" style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "var(--gh-muted)", marginBottom: 6 }}>
                          Total Guests (Kids &lt;6 Free · Max {activeRoom.maxGuests})
                        </label>
                        <input
                          id="gh-guests"
                          type="number"
                          min={1}
                          max={activeRoom.maxGuests}
                          value={guests}
                          onChange={(e) =>
                            setGuests(Math.max(1, Math.min(activeRoom.maxGuests, Number(e.target.value) || 1)))
                          }
                          style={{
                            width: "100%",
                            minWidth: 0,
                            minHeight: 40,
                            padding: "0 12px",
                            borderRadius: 10,
                            border: "1px solid rgba(30,51,27,0.2)",
                            background: "#FFF",
                            fontWeight: 600
                          }}
                        />
                      </div>
                    </div>

                    {/* Responsive Name & Date (16px font = zero iOS auto-zoom + visible labels) */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 175px), 1fr))",
                        gap: 12,
                        marginTop: 12
                      }}
                    >
                      <div>
                        <label htmlFor="gh-name" style={{ display: "block", fontSize: "0.76rem", fontWeight: 600, color: "var(--gh-muted)", marginBottom: 4 }}>
                          Your Name (Optional)
                        </label>
                        <input
                          id="gh-name"
                          type="text"
                          placeholder="e.g. Karthik"
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          style={{
                            width: "100%",
                            minWidth: 0,
                            minHeight: 42,
                            padding: "0 12px",
                            borderRadius: 10,
                            border: "1px solid rgba(30,51,27,0.18)",
                            background: "#FFF",
                            fontSize: "1rem"
                          }}
                        />
                      </div>
                      <div>
                        <label htmlFor="gh-date" style={{ display: "block", fontSize: "0.76rem", fontWeight: 600, color: "var(--gh-muted)", marginBottom: 4 }}>
                          Check-in Date (Optional)
                        </label>
                        <input
                          id="gh-date"
                          type="date"
                          value={checkIn}
                          onChange={(e) => setCheckIn(e.target.value)}
                          style={{
                            width: "100%",
                            minWidth: 0,
                            maxWidth: "100%",
                            minHeight: 42,
                            padding: "0 12px",
                            borderRadius: 10,
                            border: "1px solid rgba(30,51,27,0.18)",
                            background: "#FFF",
                            fontSize: "1rem"
                          }}
                        />
                      </div>
                    </div>

                    {/* Family & Meal Customization Checkboxes */}
                    <div style={{ display: "grid", gap: 8, marginTop: 14, fontSize: "0.82rem", color: "var(--gh-ink)" }}>
                      <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                        <input
                          type="checkbox"
                          checked={elderFriendly}
                          onChange={(e) => setElderFriendly(e.target.checked)}
                        />
                        <span>Travelling with seniors / young kids (prefer easy ground-level access)</span>
                      </label>
                      <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                        <input
                          type="checkbox"
                          checked={includeMeals}
                          onChange={(e) => setIncludeMeals(e.target.checked)}
                        />
                        <span>Include home-cooked Pure-Veg / Kodava Dinner &amp; BBQ menu on WhatsApp</span>
                      </label>
                    </div>
                  </div>

                  {/* Summary Card */}
                  <div
                    style={{
                      background: "var(--gh-forest)",
                      color: "#F6F4EC",
                      borderRadius: 20,
                      padding: 24,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: 18
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.71rem", letterSpacing: "0.08em", color: "#A8C488" }}>
                        ALL-INCLUSIVE DIRECT TARIFF · NO HIDDEN FEES
                      </div>
                      <div className="num" style={{ fontFamily: "var(--font-serif)", fontSize: "2.45rem", lineHeight: 1.05, marginTop: 8 }}>
                        ₹{directTotal.toLocaleString("en-IN")}
                      </div>
                      <div className="num" style={{ fontSize: "0.84rem", color: "#C6DDB0", marginTop: 6, lineHeight: 1.5 }}>
                        <strong>₹{perPersonPerNight.toLocaleString("en-IN")} / guest / night</strong> for {guests}{" "}
                        {guests === 1 ? "guest" : "guests"} · Direct privilege saves{" "}
                        <strong>₹{totalSaved.toLocaleString("en-IN")}</strong> vs OTA rate (₹{otaTotal.toLocaleString("en-IN")})
                      </div>

                      <div style={{ display: "grid", gap: 7, marginTop: 16, fontSize: "0.81rem", opacity: 0.92 }}>
                        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                          <Check size={15} color="#A8C488" style={{ flexShrink: 0 }} />
                          <span>Complimentary breakfast &amp; estate filter coffee included</span>
                        </div>
                        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                          <Check size={15} color="#A8C488" style={{ flexShrink: 0 }} />
                          <span>Zero extra-person surprises up to room capacity</span>
                        </div>
                        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                          <Check size={15} color="#A8C488" style={{ flexShrink: 0 }} />
                          <span>Free 72-hour date reschedule support via Zayan on WhatsApp</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: "grid", gap: 10 }}>
                      <a
                        href={calcWaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gh-shimmer-btn"
                        style={{ background: "#4B711D", color: "#FFF", width: "100%" }}
                      >
                        <MessageCircle size={16} />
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
                          gap: 8,
                          minHeight: 44,
                          borderRadius: 999,
                          border: "1px solid rgba(246,244,236,0.28)",
                          color: "#F6F4EC",
                          textDecoration: "none",
                          fontSize: "0.84rem",
                          fontWeight: 600
                        }}
                      >
                        <Calendar size={15} />
                        <span>Instant UPI Booking on Zotel</span>
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6 Signature Estate Experiences — Tack-Sharp 3x Retina Horizontal Media Cards */}
        <section id="experiences" className="cl-band" style={{ background: "#EFECE1" }}>
          <div className="pv-wrap">
            <h2 className="cl-h2">
              More than a room — <em>estate living.</em>
            </h2>
            <p style={{ marginTop: 6, color: "var(--gh-muted)", maxWidth: "42rem" }}>
              Every stay blends slow plantation mornings with warm Kodagu
              hospitality looked after by host Zayan and caretaker Mr. Nizam.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
                gap: 16,
                marginTop: 24
              }}
            >
              {EXPERIENCES.map((exp) => {
                const Icon = exp.icon;
                return (
                  <article
                    key={exp.title}
                    style={{
                      background: "var(--gh-card)",
                      borderRadius: 18,
                      padding: 16,
                      border: "1px solid rgba(30,51,27,0.1)",
                      display: "flex",
                      gap: 14,
                      alignItems: "flex-start"
                    }}
                  >
                    <img
                      src={exp.img}
                      alt={exp.title}
                      width={82}
                      height={82}
                      loading="lazy"
                      style={{
                        width: 82,
                        height: 82,
                        borderRadius: 14,
                        objectFit: "cover",
                        flexShrink: 0,
                        background: "#E5E9DD"
                      }}
                    />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.71rem", fontWeight: 700, color: "var(--gh-leaf)" }}>
                        <Icon size={13} style={{ flexShrink: 0 }} />
                        <span>{exp.tag}</span>
                      </div>
                      <h3 style={{ margin: "4px 0 5px", fontSize: "0.98rem" }}>{exp.title}</h3>
                      <p style={{ margin: 0, fontSize: "0.82rem", color: "var(--gh-muted)", lineHeight: 1.48 }}>
                        {exp.desc}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Dedicated Coorg Misty Estate Film Section */}
        <CoorgEstateFilmSection />

        {/* Cleaned-Up Nearby Attractions — Crisp Retina Media Cards */}
        <section id="nearby" className="cl-band" style={{ background: "#EFECE1" }}>
          <div className="pv-wrap">
            <h2 className="cl-h2">
              Right in the heart of <em>Kushalnagar &amp; Dubare.</em>
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
                gap: 16,
                marginTop: 24
              }}
            >
              {NEARBY.map((place) => (
                <article
                  key={place.name}
                  style={{
                    background: "var(--gh-card)",
                    borderRadius: 18,
                    padding: 16,
                    border: "1px solid rgba(30,51,27,0.1)",
                    display: "flex",
                    gap: 14,
                    alignItems: "center"
                  }}
                >
                  <img
                    src={place.img}
                    alt={place.name}
                    width={84}
                    height={84}
                    loading="lazy"
                    style={{
                      width: 84,
                      height: 84,
                      borderRadius: 14,
                      objectFit: "cover",
                      flexShrink: 0,
                      background: "#E5E9DD"
                    }}
                  />
                  <div style={{ minWidth: 0 }}>
                    <span className="num" style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--gh-leaf)", fontWeight: 700 }}>
                      {place.dist}
                    </span>
                    <h3 style={{ margin: "3px 0 4px", fontSize: "0.96rem" }}>{place.name}</h3>
                    <p style={{ margin: 0, fontSize: "0.8rem", color: "var(--gh-muted)", lineHeight: 1.46 }}>
                      {place.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs + Clean Direct Contact & Google Maps */}
        <section id="faqs" className="cl-band">
          <div className="pv-wrap">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 28 }}>
              <div>
                <h2 className="cl-h2">
                  Quick answers before <em>you arrive.</em>
                </h2>
                <div style={{ display: "grid", gap: 12, marginTop: 20 }}>
                  {[
                    {
                      q: "What meals are included, and do you serve Pure-Veg & Kids' food?",
                      a: "Complimentary freshly prepared breakfast and morning estate filter coffee/tea are included. Both pure-veg South Indian and homestyle Kodava non-veg lunches, dinners, and evening BBQs are cooked fresh to order (with mild kids' meals & warm milk available)."
                    },
                    {
                      q: "Is the estate comfortable for elderly parents, couples, and WFH?",
                      a: "Yes — we have smooth tarmac road access off Kushalnagar/NH-275 (sedan-friendly), doorstep gated parking, attached Western bathrooms with 24/7 hot geysers, power backup, estate-wide WiFi, and quiet hours after 10:00 PM."
                    },
                    {
                      q: "What are the check-in and check-out timings?",
                      a: "Check-in is from 1:00 PM (13:00) and check-out is by 11:00 AM."
                    },
                    {
                      q: "How close are you to Dubare Elephant Camp?",
                      a: "We are right on Dubare Road — the Cauvery river elephant bathing spot is just 1.2 km away (a 3-minute drive)."
                    }
                  ].map((f) => (
                    <div
                      key={f.q}
                      style={{
                        background: "var(--gh-card)",
                        border: "1px solid rgba(30,51,27,0.1)",
                        borderRadius: 14,
                        padding: 16
                      }}
                    >
                      <strong style={{ display: "block", fontSize: "0.92rem" }}>{f.q}</strong>
                      <p style={{ margin: "6px 0 0", fontSize: "0.84rem", color: "var(--gh-muted)", lineHeight: 1.52 }}>
                        {f.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{
                  background: "var(--gh-card)",
                  border: "1px solid rgba(30,51,27,0.14)",
                  borderRadius: 22,
                  padding: 24,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 18
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--gh-leaf)", fontWeight: 700, fontSize: "0.8rem" }}>
                    <ShieldCheck size={16} />
                    <span>DIRECT ESTATE DESK · KUSHALNAGAR, COORG</span>
                  </div>
                  <h3 style={{ margin: "10px 0 8px", fontSize: "1.45rem", fontFamily: "var(--font-serif)" }}>
                    Find us on Dubare Road
                  </h3>
                  <p style={{ margin: 0, fontSize: "0.89rem", color: "var(--gh-muted)", lineHeight: 1.6 }}>
                    Greenhouse Homestay, Dubare Road, near Elephant Camp,
                    Rangasamudra, Kushalnagar, Kodagu (Coorg), Karnataka 571234
                  </p>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 18, fontSize: "0.81rem", color: "var(--gh-ink)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                      <Coffee size={15} color="#4B711D" />
                      <span>Breakfast Included</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                      <Car size={15} color="#4B711D" />
                      <span>Free Gated Parking</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                      <Wifi size={15} color="#4B711D" />
                      <span>WFH Estate WiFi</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                      <Users size={15} color="#4B711D" />
                      <span>Couples to 18 Guests</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: "grid", gap: 10 }}>
                  <a
                    href={generalWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gh-shimmer-btn"
                    style={{ width: "100%" }}
                  >
                    <MessageCircle size={16} />
                    <span>WhatsApp +91 93806 95521</span>
                  </a>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    <a
                      href="tel:+919380695521"
                      className="cl-btn cl-btn-ghost"
                      style={{ justifyContent: "center", minHeight: 42, fontSize: "0.84rem" }}
                    >
                      <Phone size={14} />
                      <span>Call Zayan</span>
                    </a>
                    <a
                      href="https://maps.google.com/?cid=6915589598049962417"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cl-btn cl-btn-ghost"
                      style={{ justifyContent: "center", minHeight: 42, fontSize: "0.84rem" }}
                    >
                      <MapPin size={14} />
                      <span>Google Maps</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Slim iPhone-First Sticky Bottom Direct Booking Bar */}
      <div className="gh-mobile-bar">
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: "0.7rem", color: "#A8C488", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {activeRoom.name}
          </div>
          <div className="num" style={{ fontSize: "0.92rem", fontWeight: 700 }}>
            ₹{activeRoom.directInr.toLocaleString("en-IN")}/night{" "}
            <span style={{ fontSize: "0.72rem", fontWeight: 500, opacity: 0.8 }}>· Save 20%</span>
          </div>
        </div>
        <a
          href={calcWaHref}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            minHeight: 40,
            padding: "0 16px",
            borderRadius: 999,
            background: "#4B711D",
            color: "#FFF",
            fontWeight: 700,
            fontSize: "0.82rem",
            textDecoration: "none",
            flexShrink: 0
          }}
        >
          <MessageCircle size={15} />
          <span>WhatsApp Direct</span>
        </a>
      </div>

      {/* Footer */}
      <footer
        className="gh-footer"
        style={{
          background: "#182615",
          color: "rgba(246, 244, 236, 0.8)"
        }}
      >
        <div className="pv-wrap gh-footer-inner">
          <div>
            © 2026 Greenhouse Homestay · Dubare Road, Kushalnagar, Coorg 571234
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            <Link href="/preview/greenhouse-coorg/privacy" style={{ color: "#F6F4EC", textDecoration: "underline" }}>
              Privacy &amp; Guest Policy
            </Link>
            <a
              href={yashveerWaHref}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#A8C488", textDecoration: "underline" }}
            >
              Bespoke Coorg Edition by Yashveer · VISION Studios
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
