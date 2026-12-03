export interface LiveProofItem {
  id: string;
  title: string;
  domain: string;
  tag: string;
  href: string;
  image: string;
  alt: string;
}

export interface SpecialistMember {
  name: string;
  role: string;
  credential: string;
  focus: string;
}

export interface ClinicPreviewConfig {
  template: "clinic";
  slug: string;
  brandName: string;
  monogram: string;
  city: string;
  addressLine: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  advisorName?: string;
  ratingLabel: string;
  licenseBadge: string;
  hoursBadge: string;
  languages: string[];
  headline: string;
  headlineAccent: string;
  subheadline: string;
  trustPills: string[];
  heroImage: string;
  heroAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
  caseTag: string;
  caseBeforeNote: string;
  caseAfterNote: string;
  specialists: SpecialistMember[];
  departments: Array<{
    id: string;
    name: string;
    items: Array<{ title: string; detail: string; meta: string }>;
  }>;
  pathways: string[];
  timeSlots: string[];
  hours: Array<{ day: string; time: string }>;
}

export interface InteriorsPreviewConfig {
  template: "interiors";
  slug: string;
  brandName: string;
  monogram: string;
  founderNote: string;
  city: string;
  neighborhoods: string[];
  whatsappNumber: string;
  whatsappDisplay: string;
  headline: string;
  headlineAccent: string;
  subheadline: string;
  heroImage: string;
  heroAlt: string;
  heroSpecTag: string;
  collections: Array<{
    id: string;
    name: string;
    mood: string;
    materials: string[];
    swatches: [string, string, string, string];
    turnaround: string;
    image: string;
  }>;
  packages: Array<{
    id: string;
    name: string;
    badge: string;
    baseUsd: number;
    daysLabel: string;
    bonus: string;
    upliftPct: string;
  }>;
  plates: Array<{
    number: string;
    title: string;
    area: string;
    timeline: string;
    image: string;
  }>;
  hours: Array<{ day: string; time: string }>;
}

export interface SalonPreviewConfig {
  template: "salon";
  slug: string;
  brandName: string;
  monogram: string;
  city: string;
  addressLine: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  headline: string;
  headlineAccent: string;
  subheadline: string;
  heroImage: string;
  heroAlt: string;
  privateSuiteLabel: string;
  stylists: Array<{ name: string; role: string; specialty: string }>;
  rituals: Array<{
    id: string;
    category: string;
    name: string;
    detail: string;
    durationMin: number;
    priceUsd: number;
  }>;
  timeSlots: string[];
  hours: Array<{ day: string; time: string }>;
}

export interface VillaPreviewConfig {
  template: "villa";
  slug: string;
  brandName: string;
  monogram: string;
  tagline: string;
  headline: string;
  headlineAccent: string;
  subheadline: string;
  heroImage: string;
  heroAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
  whatsappNumber: string;
  commissionPct: number;
  suites: Array<{
    id: string;
    name: string;
    capacity: string;
    detail: string;
    nightlyUsd: number;
    perks: string;
  }>;
  highlights: string[];
  policies: Array<{ label: string; value: string }>;
}

export type PreviewConfig =
  | ClinicPreviewConfig
  | InteriorsPreviewConfig
  | SalonPreviewConfig
  | VillaPreviewConfig;

export const STUDIO_INFO = {
  brand: "VISION Studios",
  parent: "ODIN Systems",
  founder: "Yashveer Shukla",
  domain: "https://studio.odinsystems.in",
  email: "desk@odinsystems.in",
  whatsappDigits: "917398201362",
  turnaround: "48 hours",
  standardPriceUsd: 1000,
  standardPriceAed: 3650,
  standardPriceInr: 90000,
  depositUsd: 500,
  monthlyCareUsd: 50,
  monthlyCareAed: 185,
  monthlyCareInr: 4500,
  walkthroughUsd: 500,
  walkthroughAed: 1850,
  walkthroughInr: 45000,
  paymentMethods: "PayPal & UPI"
} as const;

export function buildWhatsappHref(digits: string, message: string): string {
  const clean = digits.replace(/\D/g, "");
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

export const HERO_COMPARE_PRESETS = [
  {
    id: "clinics",
    tab: "Clinics",
    brand: "Private Clinic Flagship",
    subtitle: "30s Specialist Triage & Instant Booking",
    badge: "0.4s Mobile Load",
    cta: "Book Consult",
    oldTitle: "Dated Clinic Template",
    oldUrl: "slow-wordpress-site.com",
    oldIssues: ["Cluttered 50-link menu", "Generic callback form", "Patients message rivals"],
    image: "/images/clinic-dubai.webp",
    alt: "Sunlit travertine aesthetic clinic reception",
    demoHref: "/clinics"
  },
  {
    id: "designers",
    tab: "Designers",
    brand: "Architectural Fit-Out Atelier",
    subtitle: "Material Swatches + Live Budget Estimator",
    badge: "Monograph & ROI",
    cta: "Estimate Project",
    oldTitle: "Static Portfolio / Bio Link",
    oldUrl: "studio@gmail.com",
    oldIssues: ["No project budget qualifier", "Heavy unoptimized PDFs", "Lost high-ticket leads"],
    image: "/images/joon-palm-villa.webp",
    alt: "Double-height architectural luxury residence",
    demoHref: "/designers"
  },
  {
    id: "boutique",
    tab: "Boutique",
    brand: "Editorial Boutique & Salon",
    subtitle: "Multi-Ritual Cart · 0% Marketplace Fee",
    badge: "Direct Chair Lock",
    cta: "Lock Visit",
    oldTitle: "Marketplace Listing",
    oldUrl: "third-party-booking-app",
    oldIssues: ["20% new-client commission", "Rivals shown below you", "Zero brand ownership"],
    image: "/images/salon-velvet.webp",
    alt: "Editorial champagne silk boutique salon sanctuary",
    demoHref: "/boutique"
  },
  {
    id: "villas",
    tab: "Airbnb Villas",
    brand: "Direct-Booking Villa Sanctuary",
    subtitle: "Live Stay Calculator · Save 18% OTA Fees",
    badge: "0% Platform Fee",
    cta: "Book Direct",
    oldTitle: "Airbnb-Only Bio Link",
    oldUrl: "airbnb.com/h/property",
    oldIssues: ["18% commission lost nightly", "No guest list ownership", "Zero Google Search rank"],
    image: "/images/villa-sanctuary.webp",
    alt: "Luxury sandstone private villa overlooking hills and plunge pool",
    demoHref: "/villas"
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
    tag: "Direct Conversion Architecture",
    href: "https://odinsystems.in",
    image: "/images/odin-live.webp",
    alt: "Live screenshot of ODIN Systems commercial storefront"
  }
];

export const DOMAIN_WORLDS = [
  {
    id: "clinics",
    label: "Clinics & Aesthetics",
    title: "Medical & Dental Flagship",
    signature: "Specialist roster, department tabs & 30-second consultation triage",
    image: "/images/clinic-dubai.webp",
    href: "/clinics"
  },
  {
    id: "designers",
    label: "Interior Designers",
    title: "Architecture & Fit-Out Atelier",
    signature: "Material swatches, spatial plates & live project scope estimator",
    image: "/images/joon-palm-villa.webp",
    href: "/designers"
  },
  {
    id: "boutique",
    label: "Boutiques & Salons",
    title: "Velvet Editorial Lounge",
    signature: "Multi-ritual appointment cart, duration tally & private suite toggle",
    image: "/images/salon-velvet.webp",
    href: "/boutique"
  },
  {
    id: "villas",
    label: "Airbnb & Luxury Villas",
    title: "Direct-Booking Sanctuary",
    signature: "Zero-commission nights calculator showing instant 18% OTA savings",
    image: "/images/villa-sanctuary.webp",
    href: "/villas"
  }
] as const;

export const MARQUEE_ITEMS = [
  "48-Hour Delivery",
  "4 Bespoke Domain Worlds",
  "Direct Booking Concierge",
  "120fps Mobile Speed",
  "Managed Cloud & Monthly Care",
  "Cinematic Walkthrough Films",
  "PayPal · Card · UPI"
] as const;

export const PAYBACK_BENCHMARKS = [
  {
    id: "clinics",
    label: "Clinic",
    avgTicketUsd: "$4,500",
    avgTicketAed: "AED 16,500",
    avgTicketInr: "₹1,80,000",
    paybackMultiple: "4.5×",
    note: "One aesthetic or dental case covers the entire website 4.5× over."
  },
  {
    id: "designers",
    label: "Designers",
    avgTicketUsd: "$24,000",
    avgTicketAed: "AED 88,000",
    avgTicketInr: "₹18,00,000",
    paybackMultiple: "24×",
    note: "One turnkey apartment or villa fit-out covers the website & walkthrough film 16×+ over."
  },
  {
    id: "villas",
    label: "Villas / Boutique",
    avgTicketUsd: "$3,200",
    avgTicketAed: "AED 11,800",
    avgTicketInr: "₹2,40,000",
    paybackMultiple: "3×",
    note: "A handful of direct zero-commission villa stays or bridal bookings pays it back in Week 1."
  }
] as const;

// =========================================================================
// 4 PURE, BRAND-NEUTRAL, LOCATION-FREE DOMAIN FLAGSHIPS
// =========================================================================
export const DOMAIN_DEMOS: {
  clinics: ClinicPreviewConfig;
  designers: InteriorsPreviewConfig;
  boutique: SalonPreviewConfig;
  villas: VillaPreviewConfig;
} = {
  clinics: {
    template: "clinic",
    slug: "clinics",
    brandName: "Private Aesthetic & Dental Clinic",
    monogram: "AC",
    city: "Bespoke Clinical Edition",
    addressLine: "Your Clinic Address & Private Valet Entry",
    whatsappNumber: STUDIO_INFO.whatsappDigits,
    whatsappDisplay: "Direct Reception Desk",
    ratingLabel: "4.9★ Verified Patient Reviews",
    licenseBadge: "Licensed Multi-Specialty Clinical Practice",
    hoursBadge: "Extended Clinic Hours · Same-Day Consults",
    languages: ["English", "Arabic", "Multilingual"],
    headline: "Quiet clinical precision —",
    headlineAccent: "routed straight to your specialist.",
    subheadline:
      "A calm, luxury medical flagship engineered for cosmetic dentistry, dermatology, and aesthetic clinics to convert mobile visitors into booked consultations in 30 seconds.",
    trustPills: [
      "Direct Insurance & Self-Pay Triage",
      "International Fly-In Video Consults",
      "0.4s Mobile Speed · Zero Clutter"
    ],
    heroImage: "/images/clinic-dubai.webp",
    heroAlt: "Sunlit honed travertine private aesthetic clinic reception",
    secondaryImage: "/images/clinic-ceramist.webp",
    secondaryAlt: "Hand-finished porcelain dental veneers on travertine plinth",
    caseTag: "Bespoke Clinical Edition · Built in 48 Hours",
    caseBeforeNote: "Slow generic form & drop-off",
    caseAfterNote: "30-second specialist WhatsApp triage",
    specialists: [
      {
        name: "Dr. Lead Cosmetic Dentist",
        role: "Veneers & Smile Architecture",
        credential: "In-House Digital Smile Design",
        focus: "Porcelain Veneers & Implants"
      },
      {
        name: "Dr. Specialist Orthodontist",
        role: "Aligners & Bite Harmony",
        credential: "3D Intraoral Diagnostics",
        focus: "Clear Aligners & Braces"
      },
      {
        name: "Dr. Aesthetic Dermatologist",
        role: "Skin, Laser & Injectables",
        credential: "Clinical Dermatology",
        focus: "Laser, Boosters & Balancing"
      },
      {
        name: "Dr. Reconstructive Specialist",
        role: "Surgical & Implant Care",
        credential: "Private Operating Suite",
        focus: "Guided Implants & Aesthetics"
      }
    ],
    departments: [
      {
        id: "dental",
        name: "Cosmetic Dental",
        items: [
          {
            title: "Hand-Layered Porcelain Veneers",
            detail: "Natural translucency smile design with live trial mock-up before any irreversible work.",
            meta: "2–3 Visits"
          },
          {
            title: "3D-Guided Dental Implants",
            detail: "Precision implant placement and custom ceramic crowns with transparent written quotes.",
            meta: "3D CBCT"
          },
          {
            title: "Invisible Aligners & Orthodontics",
            detail: "Specialist-supervised digital alignment with instant projected outcome previews.",
            meta: "3D Scan"
          }
        ]
      },
      {
        id: "derma",
        name: "Dermatology & Laser",
        items: [
          {
            title: "Facial Balancing, Botox & Skin Boosters",
            detail: "Physician-led subtle rejuvenation, hydration boosters, and regenerative skin protocols.",
            meta: "30 Min Suite"
          },
          {
            title: "Medical Laser & Collagen Remodeling",
            detail: "Next-generation non-surgical tightening, pigmentation care, and resurfacing.",
            meta: "FDA-Cleared"
          },
          {
            title: "Preventive Wellness & IV Suites",
            detail: "Tailored diagnostic lab panels and restorative infusions in a private lounge.",
            meta: "Same-Day Slot"
          }
        ]
      },
      {
        id: "international",
        name: "Fly-In & VIP",
        items: [
          {
            title: "Pre-Arrival Video Smile Assessment",
            detail: "Remote specialist review with a fixed written schedule before booking flights.",
            meta: "Remote Review"
          },
          {
            title: "Private VIP Suite Scheduling",
            detail: "Discreet after-hours appointments and dedicated patient coordinator handoff.",
            meta: "Concierge Desk"
          }
        ]
      }
    ],
    pathways: [
      "Private Consultation",
      "Verify Health Insurance",
      "International Video Assessment",
      "Sending Smile / Skin Photo"
    ],
    timeSlots: [
      "Morning (10:30)",
      "Midday (13:30)",
      "Afternoon (16:30)",
      "Evening (18:30)"
    ],
    hours: [
      { day: "Clinic Reception", time: "10:00 – 20:00 Daily" },
      { day: "Instant Desk", time: "24/7 Structured Intake" }
    ]
  },

  designers: {
    template: "interiors",
    slug: "designers",
    brandName: "Architectural & Interior Atelier",
    monogram: "IA",
    founderNote: "Bespoke Residential, Commercial & Turnkey Furnishing Edition",
    city: "Custom Architectural Domain",
    neighborhoods: [
      "Private Villas",
      "Luxury Penthouses",
      "Short-Stay / Airbnb",
      "Commercial Suites"
    ],
    whatsappNumber: STUDIO_INFO.whatsappDigits,
    whatsappDisplay: "Studio Briefing Desk",
    headline: "Architectural spaces crafted to live in —",
    headlineAccent: "and command premium yield.",
    subheadline:
      "An editorial monograph built for interior designers & fit-out studios — pairing tactile material swatches with a live project estimator that pre-qualifies serious budgets before you ever hop on a call.",
    heroImage: "/images/joon-palm-villa.webp",
    heroAlt: "Double-height smoked walnut architectural luxury residence",
    heroSpecTag: "RESIDENTIAL MONOGRAPH · 4,850 SQ.FT · TURNKEY FIT-OUT",
    collections: [
      {
        id: "walnut",
        name: "Smoked Walnut & Stone",
        mood: "Sculptural dark timber millwork, honed travertine monoliths, and warm architectural linear lighting for flagship villas and penthouses.",
        materials: ["Smoked Walnut", "Honed Travertine", "Brushed Bronze", "Cream Bouclé"],
        swatches: ["#3B2B22", "#D9CFC1", "#A8875B", "#F3EEE6"],
        turnaround: "21 – 45 days",
        image: "/images/joon-palm-villa.webp"
      },
      {
        id: "plaster",
        name: "Warm Travertine Minimal",
        mood: "Sunlit limewash plaster, rift-cut pale oak joinery, and quiet gallery calm tailored for luxury residences and boutique offices.",
        materials: ["Warm Limewash", "Rift-Cut Oak", "Veined Limestone", "Raw Linen"],
        swatches: ["#E5DACB", "#B7966F", "#C8C1B4", "#F7F3EC"],
        turnaround: "14 – 30 days",
        image: "/images/interiors-dubai.webp"
      },
      {
        id: "sanctuary",
        name: "Resort & Short-Stay Yield",
        mood: "Durable hospitality-grade finishes engineered to photograph effortlessly and elevate nightly occupancy and rental returns.",
        materials: ["Natural Sandstone", "Teak Timber", "Woven Cane", "Performance Linen"],
        swatches: ["#EFEBE3", "#C7BEB0", "#8D857B", "#FFFFFF"],
        turnaround: "7 – 14 days",
        image: "/images/villa-sanctuary.webp"
      }
    ],
    packages: [
      {
        id: "turnkey",
        name: "Turnkey Furnishing & Styling",
        badge: "Complete Procurement + Styling · 7–14 Days",
        baseUsd: 8000,
        daysLabel: "7 – 14 Days",
        bonus: "Concept, Furniture, Installation & Photo Styling",
        upliftPct: "+18%–24% Rental Yield"
      },
      {
        id: "fitout",
        name: "Full Renovation & Custom Joinery",
        badge: "3D Renders, BOQ, Carpentry & Handover",
        baseUsd: 28000,
        daysLabel: "21 – 45 Days",
        bonus: "3D Walkthrough, Itemized BOQ & Site Supervision",
        upliftPct: "+25%–32% Asset Value"
      }
    ],
    plates: [
      {
        number: "01",
        title: "Double-Height Waterfront Living & Millwork",
        area: "450 m² · 4,850 sq.ft",
        timeline: "Full Fit-Out · 38 Days",
        image: "/images/joon-palm-villa.webp"
      },
      {
        number: "02",
        title: "Daylight Travertine Lounge & Joinery",
        area: "260 m² · 2,800 sq.ft",
        timeline: "Turnkey Styling · 14 Days",
        image: "/images/interiors-dubai.webp"
      }
    ],
    hours: [
      { day: "Studio Briefs", time: "24/7 Structured Qualification" },
      { day: "Walkthrough Film Add-On", time: "+$500 Cinematic 3D/Room Film" }
    ]
  },

  boutique: {
    template: "salon",
    slug: "boutique",
    brandName: "Velvet Atelier & Boutique Lounge",
    monogram: "VA",
    city: "Editorial Boutique Edition",
    addressLine: "Your Boutique Flagship Location",
    whatsappNumber: STUDIO_INFO.whatsappDigits,
    whatsappDisplay: "Direct Chair Concierge",
    headline: "Couture beauty, styling & calm —",
    headlineAccent: "booked in one visit.",
    subheadline:
      "Replace 20% marketplace commissions with your own high-fashion flagship. Guests combine rituals, see exact duration and total upfront, and lock their appointment directly.",
    heroImage: "/images/salon-velvet.webp",
    heroAlt: "Sunlit luxury boutique salon sanctuary with arched rose-gold mirrors",
    privateSuiteLabel: "Private VIP / Ladies' Suite Available",
    stylists: [
      {
        name: "Creative Director",
        role: "Colour & Editorial Styling",
        specialty: "Lived-In Balayage & Gloss"
      },
      {
        name: "Senior Bridal Artist",
        role: "Events & Bespoke Looks",
        specialty: "Bridal Hair & Soft Glam"
      },
      {
        name: "Master Nail Architect",
        role: "Precision Care",
        specialty: "Russian Manicure & BIAB"
      }
    ],
    rituals: [
      {
        id: "balayage",
        category: "Hair & Colour",
        name: "Bespoke Lived-In Balayage & Gloss",
        detail: "Hand-painted tonal dimension, bond protector, and signature blowout.",
        durationMin: 150,
        priceUsd: 210
      },
      {
        id: "blowout",
        category: "Hair & Colour",
        name: "Signature Blowout & Molecular Repair",
        detail: "Deep peptide treatment finished with effortless editorial volume.",
        durationMin: 60,
        priceUsd: 75
      },
      {
        id: "biab",
        category: "Nails",
        name: "Russian E-File Manicure + BIAB Overlay",
        detail: "Precision cuticle architecture with clean builder gel strengthening.",
        durationMin: 75,
        priceUsd: 65
      },
      {
        id: "pedi",
        category: "Nails",
        name: "Botanical Spa Gel Pedicure",
        detail: "Mineral exfoliation, detailed care, and sheer pearl gel finish.",
        durationMin: 60,
        priceUsd: 60
      },
      {
        id: "lashes",
        category: "Lashes & Brows",
        name: "Keratin Lash Lift & Brow Lamination",
        detail: "Custom tint, arch sculpting, and nourishing keratin seal.",
        durationMin: 65,
        priceUsd: 95
      },
      {
        id: "bridal",
        category: "Bridal & Events",
        name: "Event Hair & Soft-Focus Makeup Suite",
        detail: "Private suite styling tailored for gala, bridal, or editorial occasions.",
        durationMin: 120,
        priceUsd: 260
      }
    ],
    timeSlots: [
      "Morning (10:30)",
      "Midday (13:00)",
      "Afternoon (15:30)",
      "Evening (18:00)"
    ],
    hours: [
      { day: "Salon Hours", time: "10:00 – 21:00" },
      { day: "Private Suite", time: "Available on request" }
    ]
  },

  villas: {
    template: "villa",
    slug: "villas",
    brandName: "Private Villa & Boutique Sanctuary",
    monogram: "VS",
    tagline: "Zero-Commission Direct Booking Flagship",
    headline: "Reserve the sanctuary directly —",
    headlineAccent: "with zero platform fees.",
    subheadline:
      "Stop surrendering 15%–20% of every peak-season booking to Airbnb and OTAs. Guests choose their suite, calculate their direct rate & instant savings, and confirm directly with the host.",
    heroImage: "/images/villa-sanctuary.webp",
    heroAlt: "Sunlit sandstone private villa veranda overlooking hills and plunge pool",
    secondaryImage: "/images/interiors-dubai.webp",
    secondaryAlt: "Warm sunlit boutique suite living room in travertine and pale oak",
    whatsappNumber: STUDIO_INFO.whatsappDigits,
    commissionPct: 18,
    suites: [
      {
        id: "veranda",
        name: "The Veranda Suite",
        capacity: "Up to 2 Guests · Private Deck",
        detail: "Sunlit king residence with shaded veranda, stone rain shower, and morning breakfast tray.",
        nightlyUsd: 240,
        perks: "Complimentary late 1 PM checkout"
      },
      {
        id: "plunge",
        name: "The Pool Pavilion",
        capacity: "Up to 4 Guests · Heated Plunge Pool",
        detail: "Private heated courtyard pool, living salon, and sunset dining terrace.",
        nightlyUsd: 420,
        perks: "Private airport transfer included"
      },
      {
        id: "estate",
        name: "Full Private Villa Buyout",
        capacity: "Up to 10 Guests · 4 Suites + Chef",
        detail: "Exclusive access to the entire property, dedicated private chef, and curated evening dining.",
        nightlyUsd: 890,
        perks: "Dedicated house concierge + chef"
      }
    ],
    highlights: [
      "0% Airbnb / Booking.com service fees",
      "Instant direct host confirmation",
      "Direct-only late checkout & transfers",
      "Optional +$500 Cinematic Property Walkthrough Film"
    ],
    policies: [
      { label: "Check-in / Check-out", value: "14:00 / 11:00 (13:00 Direct Guests)" },
      { label: "Direct Booking Benefit", value: "Guaranteed 18% below OTA rates" },
      { label: "Host Concierge", value: "Instant structured reservation inquiry" }
    ]
  }
};

// Keep yesterday's 5 sent Dubai links silently alive so zero sent links ever 404!
export const PREVIEW_CLIENTS: Record<string, PreviewConfig> = {
  "amir-beladi-dubai": {
    ...DOMAIN_DEMOS.clinics,
    slug: "amir-beladi-dubai",
    brandName: "Amir Beladi Polyclinic",
    monogram: "AB",
    city: "Al Wasl Road, Jumeirah, Dubai",
    addressLine: "351 Al Wasl Road, Al Bada'a, Jumeirah, Dubai, UAE",
    whatsappNumber: "971548881488",
    whatsappDisplay: "+971 54 888 1488",
    hoursBadge: "Mon–Sat · 10:00 – 20:00 GST"
  },
  "queens-elite-marina": {
    ...DOMAIN_DEMOS.clinics,
    slug: "queens-elite-marina",
    brandName: "Queen's Elite Medical Center",
    monogram: "QE",
    city: "Dubai Marina",
    addressLine: "King Salman Bin Abdulaziz Al Saud St, Dubai Marina, Dubai, UAE",
    whatsappNumber: "971505865747",
    whatsappDisplay: "+971 50 586 5747",
    heroImage: "/images/clinic-marina.webp",
    hoursBadge: "Open 7 Days · 10:00 – 22:00 GST"
  },
  "creative-arts-jumeirah": {
    ...DOMAIN_DEMOS.clinics,
    slug: "creative-arts-jumeirah",
    brandName: "Creative Arts Aesthetic & Dental",
    monogram: "CA",
    city: "Jumeirah 3, Dubai",
    addressLine: "614 Jumeira St, Jumeirah 3, Dubai, UAE",
    whatsappNumber: "971566777537",
    whatsappDisplay: "+971 56 677 7537",
    heroImage: "/images/clinic-ceramist.webp",
    advisorName: "Arwaa (Patient Advisor)"
  },
  "joon-interiors-dubai": {
    ...DOMAIN_DEMOS.designers,
    slug: "joon-interiors-dubai",
    brandName: "JOON Interiors",
    monogram: "JN",
    whatsappNumber: "971552829466",
    whatsappDisplay: "+971 55 282 9466"
  },
  "lvl11-interiors-dubai": {
    ...DOMAIN_DEMOS.designers,
    slug: "lvl11-interiors-dubai",
    brandName: "LVL11 Interior Design",
    monogram: "11",
    heroImage: "/images/interiors-dubai.webp",
    whatsappNumber: "971526051603",
    whatsappDisplay: "+971 52 605 1603"
  },
  "velvet-lounge-salon": DOMAIN_DEMOS.boutique
};
