export interface LiveProofItem {
  id: string;
  title: string;
  domain: string;
  tag: string;
  href: string;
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
  parent: "ODIN Systems",
  founder: "Yashveer Shukla",
  domain: "https://studio.odinsystems.in",
  email: "desk@odinsystems.in",
  whatsappDigits: "917398201362",
  whatsappDisplay: "+91 73982 01362",
  turnaround: "48 hours",
  standardPriceUsd: 600,
  standardPriceAed: 2200,
  standardPriceInr: 50000,
  depositUsd: 300,
  annualCareUsd: 50,
  annualCareAed: 180,
  annualCareInr: 4500,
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
    subtitle: "30-second WhatsApp consult desk",
    badge: "VISION · 0.4s Mobile",
    cta: "Book Consult",
    oldLabel: "Old Site · 6.2s",
    oldNote: "Slow form · Patients bounce",
    image: "/images/clinic-dubai.webp",
    alt: "Sunlit travertine aesthetic clinic reception in Jumeirah Dubai"
  },
  {
    id: "villa",
    tab: "Boutique Villa",
    brand: "Direct-Booking Sanctuary",
    subtitle: "Save 18% vs Airbnb & OTA fees",
    badge: "0% Platform Fee",
    cta: "Book Direct",
    oldLabel: "Airbnb Bio Link",
    oldNote: "18% lost every booking",
    image: "/images/villa-sanctuary.webp",
    alt: "Boutique sandstone heritage villa with tranquil plunge pool"
  },
  {
    id: "interiors",
    tab: "Interior Studio",
    brand: "Architectural Portfolio",
    subtitle: "Gallery rooms + private briefs",
    badge: "Editorial Craft",
    cta: "Book Viewing",
    oldLabel: "Heavy Template",
    oldNote: "Laggy scroll · High bounce",
    image: "/images/interiors-dubai.webp",
    alt: "Luxury Dubai living space with pale oak joinery and travertine"
  }
] as const;

export const LIVE_PROOF: LiveProofItem[] = [
  {
    id: "aeropulse",
    title: "AeroPulse Observatory",
    domain: "aero-pulse-one.vercel.app",
    tag: "3D WebGL & Visual Craft",
    href: "https://aero-pulse-one.vercel.app",
    image: "/images/aeropulse-live.webp",
    alt: "Live screenshot of AeroPulse Observatory horological 3D telemetry web interface"
  },
  {
    id: "odin-systems",
    title: "ODIN Systems",
    domain: "odinsystems.in",
    tag: "WhatsApp Conversion Engine",
    href: "https://odinsystems.in",
    image: "/images/odin-live.webp",
    alt: "Live screenshot of ODIN Systems WhatsApp automation storefront"
  }
];

export const MARQUEE_ITEMS = [
  "48-Hour Delivery",
  "Direct WhatsApp Booking",
  "Custom Editorial Design",
  "120fps Mobile Speed",
  "PayPal & UPI",
  "Global Edge Hosting & SSL",
  "Local SEO & Google Maps"
] as const;

// Kept cleanly for bespoke prospect preview links (/preview/[slug])
export const PREVIEW_CLIENTS: Record<string, PreviewClientConfig> = {
  "lumiere-derma-dubai": {
    slug: "lumiere-derma-dubai",
    brandName: "Lumière Derma & Dental",
    city: "Jumeirah, Dubai",
    regionLabel: "Interactive preview by VISION Studios",
    niche: "clinic",
    headline: "Quiet clinical precision, booked in thirty seconds.",
    subheadline:
      "Aesthetic dermatology and cosmetic dentistry on Jumeirah Beach Road, with direct WhatsApp scheduling.",
    storyLead:
      "Designed for private Dubai practices whose patients expect the calm of a boutique hotel before stepping into reception.",
    storyBody:
      "Patients select their treatment, pick a preferred window, and send a formatted WhatsApp appointment request directly to your front desk.",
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
      "Interactive industry demo built by VISION Studios — live in 48 hours."
  },
  "maison-noor-interiors": {
    slug: "maison-noor-interiors",
    brandName: "Maison Noor Interiors",
    city: "Dubai Design District",
    regionLabel: "Interactive preview by VISION Studios",
    niche: "interiors",
    headline: "Residential architecture shaped around desert light.",
    subheadline:
      "Turnkey villa fit-out and bespoke joinery across Palm Jumeirah, Emirates Hills, and Dubai Hills.",
    storyLead:
      "Built for interior studios whose real work belongs in Architectural Digest — not trapped inside a dated template.",
    storyBody:
      "Every room is presented on calm gallery proportions leading directly into a private WhatsApp project brief.",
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
      "Interactive industry demo built by VISION Studios — live in 48 hours."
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
      "Third-party booking platforms take 15% to 20% from every peak-season night.",
    storyBody:
      "Guests select their nights, see their transparent direct rate with zero platform markup, and confirm availability straight with the host on WhatsApp.",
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
      "Direct-booking stay demo built by VISION Studios — live in 48 hours."
  },
  "amir-beladi-dubai": {
    slug: "amir-beladi-dubai",
    brandName: "Amir Beladi Polyclinic",
    city: "Al Wasl Road, Jumeirah, Dubai",
    regionLabel: "Private redesign preview prepared by VISION Studios",
    niche: "clinic",
    headline: "Dental, derma & aesthetic care on Al Wasl Road.",
    subheadline:
      "Private consultations across smile design, dermatology, and hair restoration — booked directly on WhatsApp in thirty seconds.",
    storyLead:
      "Calm clinical presence engineered for Jumeirah patients browsing from Instagram and Google Maps.",
    storyBody:
      "Patients choose their department, select a convenient window between 10:30 AM and 8:00 PM, and send a formatted WhatsApp consultation request directly to your Jumeirah reception desk.",
    whatsappNumber: "971548881488",
    currency: "AED",
    rateLabel: "Open daily · 10:30 AM – 8:00 PM",
    nightlyOrConsultPrice: 350,
    heroImage: {
      src: "/images/clinic-dubai.webp",
      alt: "Calm sunlit travertine clinic reception in Jumeirah Dubai"
    },
    secondaryImage: {
      src: "/images/interiors-dubai.webp",
      alt: "Minimalist private consultation suite"
    },
    offerings: [
      {
        number: "01",
        name: "Cosmetic Dentistry & Smile Care",
        detail: "Veneers, digital smile diagnostics, implants, and restorative dental protocols.",
        durationOrRate: "Jumeirah Suite"
      },
      {
        number: "02",
        name: "Clinical Dermatology & Skin",
        detail: "Targeted laser treatments, medical facials, and bespoke skin restoration.",
        durationOrRate: "By Appointment"
      },
      {
        number: "03",
        name: "Hair & Aesthetic Wellness",
        detail: "Specialist scalp therapy, injectables, and tailored non-surgical rejuvenation.",
        durationOrRate: "Daily 10:30–20:00"
      }
    ],
    hours: [
      { day: "Monday to Sunday", time: "10:30 to 20:00" },
      { day: "WhatsApp Reception", time: "+971 54 888 1488" }
    ],
    addressLine: "Al Wasl Road, Jumeirah, Dubai, UAE",
    previewNote:
      "Prepared exclusively for Amir Beladi Polyclinic by VISION Studios — ready to connect to your domain in 48 hours."
  },
  "lvl11-interiors-dubai": {
    slug: "lvl11-interiors-dubai",
    brandName: "LVL11 Interior Design",
    city: "Dubai, UAE",
    regionLabel: "Private flagship preview prepared by VISION Studios",
    niche: "interiors",
    headline: "Minimalist Dubai interiors, crafted for living & short-stay ROI.",
    subheadline:
      "Turnkey interior styling for Dubai residences and luxury Airbnb properties — book a site walkthrough directly on WhatsApp.",
    storyLead:
      "Turn Instagram Reel viewers into qualified villa & Airbnb furnishing consultations without sending them to an unbranded email address.",
    storyBody:
      "Homeowners and Airbnb investors browse your aesthetic, choose residential or short-stay furnishing scope, and land a structured project brief straight into your WhatsApp.",
    whatsappNumber: "971526051603",
    currency: "AED",
    rateLabel: "Private Dubai site walkthroughs by appointment",
    nightlyOrConsultPrice: 1500,
    heroImage: {
      src: "/images/interiors-dubai.webp",
      alt: "Minimalist Dubai luxury residential living room in travertine and pale oak"
    },
    secondaryImage: {
      src: "/images/clinic-dubai.webp",
      alt: "Sunlit warm stone interior hallway"
    },
    offerings: [
      {
        number: "01",
        name: "Luxury Airbnb & Holiday-Home Styling",
        detail: "Turnkey minimalist furnishing engineered to command premium nightly rates in Dubai.",
        durationOrRate: "Fast Turnkey"
      },
      {
        number: "02",
        name: "Private Apartment & Villa Design",
        detail: "Full material palette, custom furniture sourcing, lighting, and handover styling.",
        durationOrRate: "Bespoke Scope"
      }
    ],
    hours: [
      { day: "Monday to Saturday", time: "09:30 to 19:00" },
      { day: "Direct Studio WhatsApp", time: "+971 52 605 1603" }
    ],
    addressLine: "Dubai, United Arab Emirates",
    previewNote:
      "Prepared exclusively for LVL11 Interior Design by VISION Studios — ready to go live on your custom domain in 48 hours."
  }
};
