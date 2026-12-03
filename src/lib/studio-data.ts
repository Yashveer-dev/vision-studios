export interface WorkItem {
  id: string;
  number: string;
  title: string;
  category: string;
  location: string;
  outcome: string;
  summary: string;
  deliverable: string;
  href: string;
  external: boolean;
  image: {
    src: string;
    alt: string;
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
  };
  secondaryImage: {
    src: string;
    alt: string;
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
    brand: "Lumière Derma & Dental",
    subtitle: "Jumeirah · 30-second WhatsApp consults",
    badge: "VISION · 0.4s Mobile",
    cta: "Book Consult",
    oldLabel: "Old Site · 6.2s",
    oldNote: "Slow form · Patients bounce",
    image: "/images/clinic-dubai.jpg",
    alt: "Sunlit travertine aesthetic clinic reception in Jumeirah Dubai"
  },
  {
    id: "villa",
    tab: "Boutique Villa",
    brand: "Cedar House Sanctuary",
    subtitle: "Direct ₹18,000/night · Save 18% vs Airbnb",
    badge: "0% Platform Commission",
    cta: "Book Direct",
    oldLabel: "Airbnb Link",
    oldNote: "18% lost per night",
    image: "/images/villa-sanctuary.jpg",
    alt: "Boutique heritage stone villa overlooking sunlit hills and plunge pool"
  },
  {
    id: "interiors",
    tab: "Interior Studio",
    brand: "Maison Noor Interiors",
    subtitle: "Dubai Design District · Private walkthroughs",
    badge: "Editorial Showcase",
    cta: "Request Visit",
    oldLabel: "Slow Site",
    oldNote: "Heavy layout · High bounce",
    image: "/images/interiors-dubai.jpg",
    alt: "Architectural Dubai villa living room with oak joinery and travertine"
  }
] as const;

export const WORK_INDEX: WorkItem[] = [
  {
    id: "lumiere-derma-dubai",
    number: "01",
    title: "Lumière Derma & Dental",
    category: "Aesthetic clinic flagship",
    location: "Jumeirah, Dubai",
    outcome: "30-second WhatsApp consult booking",
    summary:
      "Calm clinical aesthetic built for high-ticket dermatology and veneer practices, routing patient enquiries straight to front-desk WhatsApp.",
    deliverable: "Interactive slot selector, mobile-first build, LocalBusiness schema",
    href: "/preview/lumiere-derma-dubai",
    external: false,
    image: {
      src: "/images/clinic-dubai.jpg",
      alt: "Sunlit travertine reception of Lumière Derma & Dental in Jumeirah Dubai"
    }
  },
  {
    id: "cedar-house-rishikesh",
    number: "02",
    title: "Cedar House Sanctuary",
    category: "Direct-booking boutique villa",
    location: "Udaipur & Foothills",
    outcome: "Built to eliminate 18% OTA fees",
    summary:
      "Commission-free direct reservation site for luxury villas with a live stay estimator and instant host confirmation on WhatsApp.",
    deliverable: "Direct stay calculator, WhatsApp host desk, LodgingBusiness schema",
    href: "/preview/cedar-house-rishikesh",
    external: false,
    image: {
      src: "/images/villa-sanctuary.jpg",
      alt: "Sandstone heritage veranda and private plunge pool at Cedar House Sanctuary"
    }
  },
  {
    id: "maison-noor-interiors",
    number: "03",
    title: "Maison Noor Interiors",
    category: "Architectural studio flagship",
    location: "Dubai Design District",
    outcome: "Editorial framing + private briefs",
    summary:
      "Catalogue-grade residential fit-out presentation pairing warm daylight interiors with structured WhatsApp site-walkthrough intake.",
    deliverable: "Editorial showcase, private briefing card, Core Web Vitals tuning",
    href: "/preview/maison-noor-interiors",
    external: false,
    image: {
      src: "/images/interiors-dubai.jpg",
      alt: "Honed travertine and pale oak living room designed by Maison Noor Interiors"
    }
  },
  {
    id: "aeropulse",
    number: "04",
    title: "AeroPulse Observatory",
    category: "Live 3D & spatial engineering",
    location: "Production build",
    outcome: "Custom interactive craft showcase",
    summary:
      "Our live interactive engineering benchmark combining Three.js, inertial scroll physics, and real-time environmental telemetry.",
    deliverable: "Custom WebGL, GSAP choreography, live Open-Meteo integration",
    href: "https://aero-pulse-one.vercel.app",
    external: true,
    image: {
      src: "/images/interiors-dubai.jpg",
      alt: "Spatial architecture lighting study for AeroPulse Observatory"
    }
  },
  {
    id: "odin-infrastructure",
    number: "05",
    title: "ODIN Systems",
    category: "WhatsApp automation suite",
    location: "Production platform",
    outcome: "Automated client follow-up engine",
    summary:
      "Our parent operational platform powering multi-tenant business dashboards and automated WhatsApp renewal workflows.",
    deliverable: "Next.js App Router, Supabase architecture, automated messaging",
    href: "https://odinsystems.in",
    external: true,
    image: {
      src: "/images/clinic-dubai.jpg",
      alt: "Architectural studio workspace representing ODIN Systems platform"
    }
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
    item: "60fps mobile-first engineering",
    detail:
      "Lightweight Next.js build tuned for instant opening on iPhone & Android — zero heavy lag or broken layouts."
  },
  {
    item: "Google Maps & local SEO foundation",
    detail:
      "Clean LocalBusiness or LodgingBusiness structured data, OpenGraph cards, and Core Web Vitals optimization."
  },
  {
    item: "48-hour staging & full ownership",
    detail:
      "Preview live within 48 hours, refine across two revision rounds, then connect to your custom domain with 100% source code ownership and zero monthly retainer."
  }
] as const;

export const PREVIEW_CLIENTS: Record<string, PreviewClientConfig> = {
  "lumiere-derma-dubai": {
    slug: "lumiere-derma-dubai",
    brandName: "Lumière Derma & Dental",
    city: "Jumeirah, Dubai",
    regionLabel: "Interactive industry demo by VISION Studios",
    niche: "clinic",
    headline: "Quiet clinical precision, booked in thirty seconds.",
    subheadline:
      "Aesthetic dermatology and cosmetic dentistry on Jumeirah Beach Road, with direct WhatsApp scheduling.",
    storyLead:
      "Designed for private Dubai practices whose patients expect the calm of a boutique hotel before they step into reception.",
    storyBody:
      "Replace slow multi-page forms with a single editorial booking card. Patients select their treatment, pick a preferred window, and send a formatted WhatsApp appointment request directly to your front desk.",
    whatsappNumber: STUDIO_INFO.whatsappDigits,
    currency: "AED",
    rateLabel: "Private consultation from AED 350",
    nightlyOrConsultPrice: 350,
    heroImage: {
      src: "/images/clinic-dubai.jpg",
      alt: "Sunlit travertine aesthetic clinic reception in Jumeirah Dubai"
    },
    secondaryImage: {
      src: "/images/interiors-dubai.jpg",
      alt: "Warm sunlit private consultation lounge"
    },
    offerings: [
      {
        number: "01",
        name: "Porcelain Veneers & Smile Design",
        detail:
          "Digital smile preview, minimal-prep ceramic veneers, and specialist prosthetic finish.",
        durationOrRate: "45 min consult"
      },
      {
        number: "02",
        name: "Clinical Laser & Skin Restoration",
        detail:
          "Dermatologist-led pigmentation, vascular, and collagen protocols calibrated for GCC climates.",
        durationOrRate: "30 min consult"
      },
      {
        number: "03",
        name: "Invisible Aligners & Bite Architecture",
        detail:
          "3D intraoral scan with staged treatment roadmap and direct orthodontist supervision.",
        durationOrRate: "40 min consult"
      },
      {
        number: "04",
        name: "Preventive Hygiene & Whitening Suite",
        detail:
          "Guided biofilm therapy and clinical-grade shade restoration in a single afternoon visit.",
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
      "This live demo illustrates how VISION Studios upgrades a private clinic into a calm, high-conversion WhatsApp booking flagship in 48 hours."
  },
  "maison-noor-interiors": {
    slug: "maison-noor-interiors",
    brandName: "Maison Noor Interiors",
    city: "Dubai Design District",
    regionLabel: "Interactive industry demo by VISION Studios",
    niche: "interiors",
    headline: "Residential architecture shaped around desert light.",
    subheadline:
      "Turnkey villa fit-out and bespoke joinery across Palm Jumeirah, Emirates Hills, and Dubai Hills.",
    storyLead:
      "Built for interior studios whose real work belongs in Architectural Digest — not trapped inside a dated template.",
    storyBody:
      "Every room is presented on calm gallery proportions with zero clutter, leading directly into a private WhatsApp project brief where villa owners share location, scope, and timeline in one tap.",
    whatsappNumber: STUDIO_INFO.whatsappDigits,
    currency: "AED",
    rateLabel: "Private site walkthrough by appointment",
    nightlyOrConsultPrice: 1500,
    heroImage: {
      src: "/images/interiors-dubai.jpg",
      alt: "Luxury Dubai villa living room with honed travertine and pale oak joinery"
    },
    secondaryImage: {
      src: "/images/clinic-dubai.jpg",
      alt: "Minimalist limestone architectural corridor bathed in morning light"
    },
    offerings: [
      {
        number: "01",
        name: "Full Villa Shell & Core Fit-Out",
        detail:
          "Spatial reconfiguration, travertine stonework, MEP coordination, and site supervision.",
        durationOrRate: "16 to 28 weeks"
      },
      {
        number: "02",
        name: "Bespoke Joinery & Kitchen Millwork",
        detail:
          "Rift-cut oak cabinetry, honed marble islands, and concealed architectural lighting.",
        durationOrRate: "8 to 12 weeks"
      },
      {
        number: "03",
        name: "Penthouse Furnishing & Art Curation",
        detail:
          "Custom upholstery, European textile sourcing, and turnkey handover styling.",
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
      "This live demo illustrates how VISION Studios pairs catalogue-grade architectural framing with instant WhatsApp project intake."
  },
  "cedar-house-rishikesh": {
    slug: "cedar-house-rishikesh",
    brandName: "Cedar House Sanctuary",
    city: "Udaipur & Foothills",
    regionLabel: "Direct-booking stay demo by VISION Studios",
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
      src: "/images/villa-sanctuary.jpg",
      alt: "Heritage sandstone veranda and tranquil plunge pool overlooking sunlit hills"
    },
    secondaryImage: {
      src: "/images/interiors-dubai.jpg",
      alt: "Sunlit private suite interior in natural stone and timber"
    },
    offerings: [
      {
        number: "01",
        name: "The Veranda Suite",
        detail:
          "King suite with private shaded deck, rain shower, and morning breakfast tray.",
        durationOrRate: "₹18,000 / night"
      },
      {
        number: "02",
        name: "Full Four-Bedroom Villa Buyout",
        detail:
          "Private heated plunge pool, house chef on call, and courtyard dining for up to 10 guests.",
        durationOrRate: "₹64,000 / night"
      },
      {
        number: "03",
        name: "Direct Guest Privilege",
        detail:
          "Late 1 PM checkout and private airport transfer coordination included exclusively on direct bookings.",
        durationOrRate: "Included direct"
      }
    ],
    hours: [
      { day: "Check-in", time: "14:00 onwards" },
      { day: "Check-out", time: "11:00 (13:00 direct guests)" },
      { day: "Host WhatsApp desk", time: "08:00 to 22:00 daily" }
    ],
    addressLine: "Private Ridge Estate, Rajasthan / Uttarakhand",
    previewNote:
      "This live direct-booking demo illustrates how boutique properties eliminate 18% Airbnb and OTA commissions straight from their Instagram bio."
  }
};
