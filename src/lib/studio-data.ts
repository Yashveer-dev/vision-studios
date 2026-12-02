export interface WorkItem {
  id: string;
  number: string;
  title: string;
  category: string;
  location: string;
  summary: string;
  deliverable: string;
  href: string;
  external: boolean;
  image: {
    src: string;
    alt: string;
    creditName: string;
    creditUrl: string;
  };
}

export interface PreviewClientConfig {
  slug: string;
  brandName: string;
  city: string;
  regionLabel: string;
  niche: "clinic" | "interiors" | "hospitality";
  headline: string;
  subheadline: string;
  storyLead: string;
  storyBody: string;
  whatsappNumber: string;
  currency: "AED" | "USD" | "INR";
  rateLabel: string;
  nightlyOrConsultPrice: number;
  commissionSavingsPct?: number;
  heroImage: {
    src: string;
    alt: string;
    creditName: string;
    creditUrl: string;
  };
  secondaryImage: {
    src: string;
    alt: string;
    creditName: string;
    creditUrl: string;
  };
  offerings: Array<{
    number: string;
    name: string;
    detail: string;
    durationOrRate: string;
  }>;
  hours: Array<{
    day: string;
    time: string;
  }>;
  addressLine: string;
  previewNote: string;
}

export const STUDIO_INFO = {
  brand: "VISION Studios",
  parent: "A subsidiary of ODIN Systems",
  domain: "https://studio.odinsystems.in",
  email: "desk@odinsystems.in",
  whatsappDigits: "917398201362",
  whatsappDisplay: "+91 73982 01362",
  turnaround: "48 hours",
  standardPriceUsd: 550,
  standardPriceAed: 2020,
  depositUsd: 275,
  paymentMethods: "PayPal, Wise, Bank Wire, UPI"
} as const;

export function buildWhatsappHref(digits: string, message: string): string {
  const clean = digits.replace(/\D/g, "");
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

export const HERO_PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Jinan_Grand_Theater-20150520-RM-170343.jpg/1280px-Jinan_Grand_Theater-20150520-RM-170343.jpg",
  alt: "Architectural timber-ribbed foyer rising toward a daylight skylight",
  creditName: "Ermell",
  creditUrl: "https://commons.wikimedia.org/wiki/File:Jinan_Grand_Theater-20150520-RM-170343.jpg"
} as const;

export const WORK_INDEX: WorkItem[] = [
  {
    id: "aeropulse",
    number: "01",
    title: "AeroPulse Observatory",
    category: "Spatial WebGL interface",
    location: "Live production",
    summary:
      "Five-act scroll architecture built with Three.js, Lenis physics, procedural audio, and live atmospheric telemetry.",
    deliverable: "Custom WebGL, GSAP choreography, real-time API integration",
    href: "https://aero-pulse-one.vercel.app",
    external: true,
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/1_Mercado_do_Bolh%C3%A3o.jpg/1280px-1_Mercado_do_Bolh%C3%A3o.jpg",
      alt: "Architectural hall interior with stairs and galleries in monochrome daylight",
      creditName: "Afsalgado",
      creditUrl: "https://commons.wikimedia.org/wiki/File:1_Mercado_do_Bolh%C3%A3o.jpg"
    }
  },
  {
    id: "lumiere-derma-dubai",
    number: "02",
    title: "Lumière Derma & Dental",
    category: "Clinic booking prototype",
    location: "Dubai, UAE",
    summary:
      "Editorial aesthetic clinic experience engineered for direct WhatsApp appointment booking and local search visibility.",
    deliverable: "Interactive slot selector, WhatsApp desk handoff, LocalBusiness schema",
    href: "/preview/lumiere-derma-dubai",
    external: false,
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/001_2011_10_02_Einsamkeit.jpg/1280px-001_2011_10_02_Einsamkeit.jpg",
      alt: "Quiet sunlit gallery room with framed works on pale plaster walls",
      creditName: "Friedrich Haag",
      creditUrl: "https://commons.wikimedia.org/wiki/File:001_2011_10_02_Einsamkeit.jpg"
    }
  },
  {
    id: "maison-noor-interiors",
    number: "03",
    title: "Maison Noor Interiors",
    category: "Architecture studio prototype",
    location: "Dubai Design District",
    summary:
      "Catalogue-grade residential fit-out presentation pairing full-bleed project rooms with private studio consultations.",
    deliverable: "Editorial showcase, project enquiry card, Core Web Vitals optimization",
    href: "/preview/maison-noor-interiors",
    external: false,
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Restaurant_room_of_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg/1280px-Restaurant_room_of_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg",
      alt: "Sunlit white architectural dining room with linen tables and rattan chairs",
      creditName: "Basile Morin",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Restaurant_room_of_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg"
    }
  },
  {
    id: "cedar-house-rishikesh",
    number: "04",
    title: "Cedar House Sanctuary",
    category: "Direct-booking stay prototype",
    location: "Boutique hospitality",
    summary:
      "Zero-commission stay calculator and instant WhatsApp reservation desk built to convert social guests directly.",
    deliverable: "Live stay estimator, direct reservation flow, LodgingBusiness schema",
    href: "/preview/cedar-house-rishikesh",
    external: false,
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Lobby_lounge_of_Amantaka_Suite_Amantaka_luxury_Resort_%26_Hotel_Luang_Prabang_Laos.jpg/1280px-Lobby_lounge_of_Amantaka_Suite_Amantaka_luxury_Resort_%26_Hotel_Luang_Prabang_Laos.jpg",
      alt: "Boutique sanctuary lounge with teak daybed, cane armchair and shuttered doors",
      creditName: "Basile Morin",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Lobby_lounge_of_Amantaka_Suite_Amantaka_luxury_Resort_%26_Hotel_Luang_Prabang_Laos.jpg"
    }
  },
  {
    id: "odin-infrastructure",
    number: "05",
    title: "ODIN Systems Platform",
    category: "WhatsApp automation infrastructure",
    location: "Live production",
    summary:
      "Multi-tenant operational web software and automated WhatsApp follow-up architecture built by our parent house.",
    deliverable: "Next.js App Router, Supabase multi-tenancy, automated WhatsApp pipelines",
    href: "https://odinsystems.in",
    external: true,
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Spiralbinder%C3%BCcken_--_2022_--_9722.jpg/1280px-Spiralbinder%C3%BCcken_--_2022_--_9722.jpg",
      alt: "Close study of an architectural grid notebook bound in silver wire",
      creditName: "Dietmar Rabich",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Spiralbinder%C3%BCcken_--_2022_--_9722.jpg"
    }
  }
];

export const SCOPE_LEDGER = [
  {
    item: "Bespoke editorial design",
    detail: "Custom typography, spacing, and visual architecture matched to your brand — never a generic template."
  },
  {
    item: "Direct WhatsApp booking desk",
    detail: "Interactive date, service, or consultation selector that hands structured enquiries straight to your WhatsApp."
  },
  {
    item: "Technical SEO & Google Maps schema",
    detail: "Structured LocalBusiness or LodgingBusiness JSON-LD, clean OpenGraph cards, and fast mobile loading."
  },
  {
    item: "48-hour live delivery",
    detail: "Staged on a private preview link first, then connected to your custom domain with full code ownership."
  },
  {
    item: "Two revision rounds",
    detail: "Refinements to copy, photographs, and booking details included prior to final launch."
  }
] as const;

export const PREVIEW_CLIENTS: Record<string, PreviewClientConfig> = {
  "lumiere-derma-dubai": {
    slug: "lumiere-derma-dubai",
    brandName: "Lumière Derma & Dental",
    city: "Jumeirah, Dubai",
    regionLabel: "Concept preview prepared by VISION Studios",
    niche: "clinic",
    headline: "Quiet clinical precision, booked in thirty seconds.",
    subheadline:
      "Aesthetic dermatology and cosmetic dentistry on Jumeirah Beach Road, with instant WhatsApp scheduling.",
    storyLead:
      "Designed for private Dubai practices whose patients expect the calm of a boutique hotel before they ever step into reception.",
    storyBody:
      "Replace slow multi-page forms with a single editorial booking card. Patients select their treatment, pick a preferred window, and send a formatted WhatsApp appointment request directly to your front desk — day or night.",
    whatsappNumber: STUDIO_INFO.whatsappDigits,
    currency: "AED",
    rateLabel: "Private consultation from AED 350",
    nightlyOrConsultPrice: 350,
    heroImage: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/001_2011_10_02_Einsamkeit.jpg/1280px-001_2011_10_02_Einsamkeit.jpg",
      alt: "Minimal pale-plaster consultation gallery bathed in natural daylight",
      creditName: "Friedrich Haag",
      creditUrl: "https://commons.wikimedia.org/wiki/File:001_2011_10_02_Einsamkeit.jpg"
    },
    secondaryImage: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Restaurant_room_of_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg/1280px-Restaurant_room_of_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg",
      alt: "Warm sunlit reception room in linen and pale stone",
      creditName: "Basile Morin",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Restaurant_room_of_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg"
    },
    offerings: [
      {
        number: "01",
        name: "Porcelain Veneers & Smile Design",
        detail: "Digital smile preview, minimal-prep ceramic veneers, and specialist prosthetic finish.",
        durationOrRate: "45 min consult"
      },
      {
        number: "02",
        name: "Clinical Laser & Skin Restoration",
        detail: "Dermatologist-led pigmentation, vascular, and collagen protocols calibrated for GCC climates.",
        durationOrRate: "30 min consult"
      },
      {
        number: "03",
        name: "Invisible Aligners & Bite Architecture",
        detail: "3D intraoral scan with staged treatment roadmap and direct orthodontist supervision.",
        durationOrRate: "40 min consult"
      },
      {
        number: "04",
        name: "Preventive Hygiene & Whitening Suite",
        detail: "Guided biofilm therapy and clinical-grade shade restoration in a single afternoon visit.",
        durationOrRate: "60 min visit"
      }
    ],
    hours: [
      { day: "Monday to Friday", time: "09:30 to 20:30" },
      { day: "Saturday", time: "10:00 to 19:00" },
      { day: "Sunday", time: "By private appointment" }
    ],
    addressLine: "Jumeirah Beach Road, Umm Suqeim, Dubai, UAE",
    previewNote:
      "This live preview demonstrates how VISION Studios upgrades a clinic into a calm, high-conversion WhatsApp booking experience in 48 hours."
  },
  "maison-noor-interiors": {
    slug: "maison-noor-interiors",
    brandName: "Maison Noor Interiors",
    city: "Dubai Design District",
    regionLabel: "Concept preview prepared by VISION Studios",
    niche: "interiors",
    headline: "Residential architecture shaped around desert light.",
    subheadline:
      "Turnkey villa fit-out and bespoke joinery across Palm Jumeirah, Emirates Hills, and Dubai Hills.",
    storyLead:
      "Built for interior studios whose real work belongs in Architectural Digest — not trapped inside a slow, dated template.",
    storyBody:
      "Every room is presented on cotton-paper proportions with zero visual clutter, leading straight into a private WhatsApp project briefing where villa owners share location, scope, and timeline in one tap.",
    whatsappNumber: STUDIO_INFO.whatsappDigits,
    currency: "AED",
    rateLabel: "Private site walkthrough by appointment",
    nightlyOrConsultPrice: 1500,
    heroImage: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Jinan_Grand_Theater-20150520-RM-170343.jpg/1280px-Jinan_Grand_Theater-20150520-RM-170343.jpg",
      alt: "Timber-ribbed interior volume rising to natural skylight",
      creditName: "Ermell",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Jinan_Grand_Theater-20150520-RM-170343.jpg"
    },
    secondaryImage: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Lobby_lounge_of_Amantaka_Suite_Amantaka_luxury_Resort_%26_Hotel_Luang_Prabang_Laos.jpg/1280px-Lobby_lounge_of_Amantaka_Suite_Amantaka_luxury_Resort_%26_Hotel_Luang_Prabang_Laos.jpg",
      alt: "Quiet timber and cane lounge opening onto shaded shutters",
      creditName: "Basile Morin",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Lobby_lounge_of_Amantaka_Suite_Amantaka_luxury_Resort_%26_Hotel_Luang_Prabang_Laos.jpg"
    },
    offerings: [
      {
        number: "01",
        name: "Full Villa Shell & Core Fit-Out",
        detail: "Spatial reconfiguration, travertine stonework, MEP coordination, and site supervision.",
        durationOrRate: "16 to 28 weeks"
      },
      {
        number: "02",
        name: "Bespoke Joinery & Kitchen Millwork",
        detail: "Rift-cut oak cabinetry, honed marble islands, and concealed architectural lighting.",
        durationOrRate: "8 to 12 weeks"
      },
      {
        number: "03",
        name: "Penthouse Furnishing & Art Curation",
        detail: "Custom upholstery, European textile sourcing, and turnkey handover styling.",
        durationOrRate: "6 to 10 weeks"
      }
    ],
    hours: [
      { day: "Monday to Friday", time: "09:00 to 18:30" },
      { day: "Saturday", time: "Private client viewings" },
      { day: "Sunday", time: "Closed" }
    ],
    addressLine: "Building 7, Dubai Design District (d3), Dubai, UAE",
    previewNote:
      "This live preview demonstrates how VISION Studios pairs catalogue-grade architectural framing with instant WhatsApp project intake."
  },
  "cedar-house-rishikesh": {
    slug: "cedar-house-rishikesh",
    brandName: "Cedar House Sanctuary",
    city: "Tapovan Hills, Rishikesh",
    regionLabel: "Direct-booking stay preview by VISION Studios",
    niche: "hospitality",
    headline: "Book the villa directly, with zero platform fee.",
    subheadline:
      "Four sunlit timber suites overlooking the foothills, reserved straight with the house on WhatsApp.",
    storyLead:
      "Third-party booking platforms quietly take 15% to 20% from every peak-season night — without owning your guest relationship.",
    storyBody:
      "This direct-booking architecture sits right in your Instagram bio. Guests select their nights, see their transparent direct rate with zero platform markup, and confirm availability directly with the property host on WhatsApp.",
    whatsappNumber: STUDIO_INFO.whatsappDigits,
    currency: "INR",
    rateLabel: "Direct house rate ₹14,500 per night",
    nightlyOrConsultPrice: 14500,
    commissionSavingsPct: 18,
    heroImage: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Lobby_lounge_of_Amantaka_Suite_Amantaka_luxury_Resort_%26_Hotel_Luang_Prabang_Laos.jpg/1280px-Lobby_lounge_of_Amantaka_Suite_Amantaka_luxury_Resort_%26_Hotel_Luang_Prabang_Laos.jpg",
      alt: "Sunlit boutique villa lounge with teak daybed and green shuttered doors",
      creditName: "Basile Morin",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Lobby_lounge_of_Amantaka_Suite_Amantaka_luxury_Resort_%26_Hotel_Luang_Prabang_Laos.jpg"
    },
    secondaryImage: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Restaurant_room_of_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg/1280px-Restaurant_room_of_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg",
      alt: "White linen dining terrace inside a private resort house",
      creditName: "Basile Morin",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Restaurant_room_of_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg"
    },
    offerings: [
      {
        number: "01",
        name: "The Veranda Suite",
        detail: "King suite with private shaded deck, rain shower, and morning breakfast tray.",
        durationOrRate: "₹14,500 / night"
      },
      {
        number: "02",
        name: "Full Four-Bedroom Villa Buyout",
        detail: "Private heated plunge pool, house chef on call, and bonfire courtyard for up to 10 guests.",
        durationOrRate: "₹52,000 / night"
      },
      {
        number: "03",
        name: "Direct Guest Benefit",
        detail: "Late 1 PM checkout and airport pickup coordination included exclusively on direct bookings.",
        durationOrRate: "Included direct"
      }
    ],
    hours: [
      { day: "Check-in", time: "14:00 onwards" },
      { day: "Check-out", time: "11:00 (13:00 direct guests)" },
      { day: "Host WhatsApp desk", time: "08:00 to 22:00 daily" }
    ],
    addressLine: "Upper Tapovan Ridge, Rishikesh, Uttarakhand",
    previewNote:
      "This live direct-booking preview demonstrates how boutique stays eliminate 18% Airbnb and OTA commissions straight from their Instagram bio."
  }
};
