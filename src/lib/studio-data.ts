export interface LiveProofItem {
  id: string;
  number: string;
  title: string;
  role: string;
  objective: string;
  summary: string;
  href: string;
  ctaLabel: string;
  image: string;
  alt: string;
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
  heroImage: { src: string; alt: string };
  secondaryImage: { src: string; alt: string };
  offerings: Array<{
    number: string;
    name: string;
    detail: string;
    durationOrRate: string;
  }>;
  hours: Array<{ day: string; time: string }>;
  addressLine: string;
  previewNote: string;
}

export const STUDIO_INFO = {
  brand: "VISION Studios",
  parent: "Design & engineering house by ODIN Systems",
  founder: "Yashveer Shukla",
  domain: "https://studio.odinsystems.in",
  email: "desk@odinsystems.in",
  whatsappDigits: "917398201362",
  whatsappDisplay: "+91 73982 01362",
  turnaround: "48 hours",
  standardPriceUsd: 600,
  standardPriceAed: 2200,
  standardPriceInr: 49000,
  depositUsd: 300,
  paymentMethods: "PayPal & UPI"
} as const;

export function buildWhatsappHref(digits: string, message: string): string {
  const clean = digits.replace(/\D/g, "");
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

export const HERO_COMPARE_PRESETS = [
  {
    id: "clinic",
    tab: "Dubai Clinic",
    brand: "Aesthetic & Dental Flagship",
    subtitle: "30-second WhatsApp consultation desk",
    badge: "VISION · Instant Mobile",
    cta: "Book Consult",
    oldLabel: "Old Site · 6.2s",
    oldNote: "Slow form · Patients message rivals",
    image: "/images/clinic-dubai.webp",
    alt: "Sunlit travertine aesthetic clinic reception in Jumeirah Dubai"
  },
  {
    id: "villa",
    tab: "Boutique Villa",
    brand: "Direct-Booking Sanctuary",
    subtitle: "Save 18% vs Airbnb & OTA commissions",
    badge: "0% Platform Fee",
    cta: "Book Direct",
    oldLabel: "Airbnb Bio Link",
    oldNote: "18% lost on every booking",
    image: "/images/villa-sanctuary.webp",
    alt: "Boutique sandstone heritage villa with tranquil plunge pool"
  },
  {
    id: "interiors",
    tab: "Interior Studio",
    brand: "Architectural Portfolio",
    subtitle: "Editorial rooms + private walkthrough briefs",
    badge: "Gallery Craft",
    cta: "Book Viewing",
    oldLabel: "Heavy Template",
    oldNote: "Laggy scroll · High mobile bounce",
    image: "/images/interiors-dubai.webp",
    alt: "Luxury Dubai living space with pale oak joinery and travertine"
  }
] as const;

export const LIVE_PROOF: LiveProofItem[] = [
  {
    id: "aeropulse",
    number: "01",
    title: "AeroPulse Observatory",
    role: "Proves Visual & Interactive Craft",
    objective: "What your brand can look and feel like",
    summary:
      "Live production web experience featuring custom WebGL, smooth interactive telemetry, and horological UI precision — proving we build far beyond standard templates.",
    href: "https://aero-pulse-one.vercel.app",
    ctaLabel: "Open AeroPulse live",
    image: "/images/interiors-dubai.webp",
    alt: "Editorial architectural presentation for AeroPulse Observatory"
  },
  {
    id: "odin-systems",
    number: "02",
    title: "ODIN Systems",
    role: "Proves Conversion & WhatsApp Architecture",
    objective: "How we turn traffic into direct bookings",
    summary:
      "Our live commercial infrastructure platform combining fast Next.js front-ends, structured local SEO, and automated WhatsApp client workflows.",
    href: "https://odinsystems.in",
    ctaLabel: "Open ODIN Systems live",
    image: "/images/clinic-dubai.webp",
    alt: "Clean commercial studio presentation for ODIN Systems"
  }
];

export const SCOPE_LEDGER = [
  {
    item: "Custom editorial design",
    detail:
      "Tailored typography, photography framing, and calm visual hierarchy matched to your brand — zero generic templates."
  },
  {
    item: "Direct WhatsApp concierge desk",
    detail:
      "Structured service, date, or stay selector that lands pre-formatted enquiries straight into your WhatsApp."
  },
  {
    item: "Feather-light mobile engineering",
    detail:
      "Built for instant loading and native 120fps scrolling on iPhone & Android — zero heavy lag."
  },
  {
    item: "Google Maps & local SEO foundation",
    detail:
      "Clean LocalBusiness or LodgingBusiness structured data, OpenGraph cards, and Core Web Vitals optimization."
  },
  {
    item: "48-hour staging & full ownership",
    detail:
      "Preview live within 48 hours, refine across two revision rounds, then launch on your custom domain with 100% code ownership."
  }
] as const;

// Kept cleanly for bespoke prospect preview links (/preview/[slug])
export const PREVIEW_CLIENTS: Record<string, PreviewClientConfig> = {
  "lumiere-derma-dubai": {
    slug: "lumiere-derma-dubai",
    brandName: "Lumière Derma & Dental",
    city: "Jumeirah, Dubai",
    regionLabel: "Interactive preview prepared by VISION Studios",
    niche: "clinic",
    headline: "Quiet clinical precision, booked in thirty seconds.",
    subheadline:
      "Aesthetic dermatology and cosmetic dentistry on Jumeirah Beach Road, with direct WhatsApp scheduling.",
    storyLead:
      "Designed for private Dubai practices whose patients expect the calm of a boutique hotel before stepping into reception.",
    storyBody:
      "Replace slow multi-page forms with a single editorial booking card. Patients select their treatment, pick a preferred window, and send a formatted WhatsApp appointment request directly to your front desk.",
    whatsappNumber: STUDIO_INFO.whatsappDigits,
    currency: "AED",
    rateLabel: "Private consultation from AED 350",
    nightlyOrConsultPrice: 350,
    heroImage: {
      src: "/images/clinic-dubai.webp",
      alt: "Sunlit travertine aesthetic clinic reception in Jumeirah Dubai"
    },
    secondaryImage: {
      src: "/images/interiors-dubai.webp",
      alt: "Warm sunlit private consultation lounge"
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
      }
    ],
    hours: [
      { day: "Monday to Friday", time: "09:30 to 20:30" },
      { day: "Saturday", time: "10:00 to 19:00" },
      { day: "Sunday", time: "By private appointment" }
    ],
    addressLine: "Jumeirah Beach Road, Umm Suqeim, Dubai, UAE",
    previewNote:
      "This live preview demonstrates how VISION Studios upgrades a private clinic into a calm, high-conversion WhatsApp booking flagship in 48 hours."
  },
  "maison-noor-interiors": {
    slug: "maison-noor-interiors",
    brandName: "Maison Noor Interiors",
    city: "Dubai Design District",
    regionLabel: "Interactive preview prepared by VISION Studios",
    niche: "interiors",
    headline: "Residential architecture shaped around desert light.",
    subheadline:
      "Turnkey villa fit-out and bespoke joinery across Palm Jumeirah, Emirates Hills, and Dubai Hills.",
    storyLead:
      "Built for interior studios whose real work belongs in Architectural Digest — not trapped inside a dated template.",
    storyBody:
      "Every room is presented on calm gallery proportions with zero clutter, leading directly into a private WhatsApp project brief.",
    whatsappNumber: STUDIO_INFO.whatsappDigits,
    currency: "AED",
    rateLabel: "Private site walkthrough by appointment",
    nightlyOrConsultPrice: 1500,
    heroImage: {
      src: "/images/interiors-dubai.webp",
      alt: "Luxury Dubai villa living room with honed travertine and pale oak joinery"
    },
    secondaryImage: {
      src: "/images/clinic-dubai.webp",
      alt: "Minimalist limestone architectural corridor bathed in morning light"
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
    city: "Udaipur & Foothills",
    regionLabel: "Direct-booking stay preview by VISION Studios",
    niche: "hospitality",
    headline: "Book the villa directly, with zero platform fee.",
    subheadline:
      "Four sunlit heritage suites overlooking the hills, reserved directly with the property host on WhatsApp.",
    storyLead:
      "Third-party booking platforms take 15% to 20% from every peak-season night — without owning your guest relationship.",
    storyBody:
      "This direct-booking flagship sits right in your Instagram bio. Guests select their nights, see their transparent direct rate with zero platform markup, and confirm availability straight with the host on WhatsApp.",
    whatsappNumber: STUDIO_INFO.whatsappDigits,
    currency: "INR",
    rateLabel: "Direct house rate ₹18,000 per night",
    nightlyOrConsultPrice: 18000,
    commissionSavingsPct: 18,
    heroImage: {
      src: "/images/villa-sanctuary.webp",
      alt: "Heritage sandstone veranda and tranquil plunge pool overlooking sunlit hills"
    },
    secondaryImage: {
      src: "/images/interiors-dubai.webp",
      alt: "Sunlit private suite interior in natural stone and timber"
    },
    offerings: [
      {
        number: "01",
        name: "The Veranda Suite",
        detail: "King suite with private shaded deck, rain shower, and morning breakfast tray.",
        durationOrRate: "₹18,000 / night"
      },
      {
        number: "02",
        name: "Full Four-Bedroom Villa Buyout",
        detail: "Private heated plunge pool, house chef on call, and courtyard dining for up to 10 guests.",
        durationOrRate: "₹64,000 / night"
      }
    ],
    hours: [
      { day: "Check-in", time: "14:00 onwards" },
      { day: "Check-out", time: "11:00 (13:00 direct guests)" },
      { day: "Host WhatsApp desk", time: "08:00 to 22:00 daily" }
    ],
    addressLine: "Private Ridge Estate, Rajasthan / Uttarakhand",
    previewNote:
      "This live direct-booking preview demonstrates how boutique properties eliminate 18% Airbnb and OTA commissions straight from their Instagram bio."
  }
};
