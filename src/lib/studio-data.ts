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
    baseAed: number;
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
    priceAed: number;
  }>;
  timeSlots: string[];
  hours: Array<{ day: string; time: string }>;
}

export type PreviewConfig =
  | ClinicPreviewConfig
  | InteriorsPreviewConfig
  | SalonPreviewConfig;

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
    brand: "Amir Beladi Polyclinic",
    subtitle: "Al Wasl Rd · 30s Doctor & Insurance Triage",
    badge: "VISION · 0.4s Mobile",
    cta: "Book Dr. Yasaman",
    oldTitle: "Old WordPress Clinic",
    oldUrl: "clinic-site.com/wp-login",
    oldIssues: ["Blank Google reviews box", "Leaked wp-login form", "Zero doctor & insurance triage"],
    image: "/images/clinic-dubai.webp",
    alt: "Sunlit travertine aesthetic clinic reception in Jumeirah Dubai",
    demoHref: "/preview/amir-beladi-dubai"
  },
  {
    id: "interiors",
    tab: "Interior Studio",
    brand: "JOON Interiors",
    subtitle: "Palm Jumeirah · Live AED Fit-Out Estimator",
    badge: "Monograph & Yield",
    cta: "Estimate Fit-Out",
    oldTitle: "Broken Bio / Squarespace",
    oldUrl: "studio@gmail.com",
    oldIssues: ["Unconfigured form error", "Zero sq.ft budget filter", "Empty '+ years' counters"],
    image: "/images/joon-palm-villa.webp",
    alt: "Double-height smoked walnut Palm Jumeirah luxury villa living room",
    demoHref: "/preview/joon-interiors-dubai"
  },
  {
    id: "salon",
    tab: "Luxury Salon",
    brand: "Velvet Atelier Lounge",
    subtitle: "Jumeirah · Multi-Ritual Chair Cart",
    badge: "0% Marketplace Fee",
    cta: "Lock My Chair",
    oldTitle: "Marketplace Listing",
    oldUrl: "fresha / linktr.ee",
    oldIssues: ["20% new-client fee", "No private suite toggle", "Rivals shown below you"],
    image: "/images/salon-velvet.webp",
    alt: "Vogue editorial ladies luxury hair salon in Jumeirah with arched rose-gold mirrors",
    demoHref: "/preview/velvet-lounge-salon"
  },
  {
    id: "villa",
    tab: "Airbnb Turnkey",
    brand: "LVL11 Interior Design",
    subtitle: "Dubai · DET-Ready Holiday-Home & Villa Fit-Out",
    badge: "14-Day Turnkey",
    cta: "Estimate AED",
    oldTitle: "IG Bio + Gmail Only",
    oldUrl: "lvl11.interior@gmail.com",
    oldIssues: ["No owned studio domain", "Zero AED budget filter", "Invisible on Google Search"],
    image: "/images/interiors-dubai.webp",
    alt: "Minimalist Dubai travertine and oak turnkey apartment interior",
    demoHref: "/preview/lvl11-interiors-dubai"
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

export const FLAGSHIP_WORLDS = [
  {
    id: "clinic",
    label: "Aesthetic & Dental Clinic",
    title: "Amir Beladi Polyclinic",
    location: "Al Wasl Rd, Jumeirah",
    signature: "Named DHA doctor roster + department pathways + WhatsApp triage",
    image: "/images/clinic-dubai.webp",
    href: "/preview/amir-beladi-dubai"
  },
  {
    id: "interiors",
    label: "Villa & Airbnb Interiors",
    title: "JOON Interiors",
    location: "Palm Jumeirah & Al Barari",
    signature: "Interactive AED fit-out & Airbnb ROI estimator + material swatches",
    image: "/images/joon-palm-villa.webp",
    href: "/preview/joon-interiors-dubai"
  },
  {
    id: "salon",
    label: "Luxury Ladies Salon",
    title: "Velvet Atelier Lounge",
    location: "Jumeirah, Dubai",
    signature: "One-morning multi-ritual AED chair cart + private suite toggle",
    image: "/images/salon-velvet.webp",
    href: "/preview/velvet-lounge-salon"
  }
] as const;

export const MARQUEE_ITEMS = [
  "48-Hour Delivery",
  "Direct WhatsApp Concierge",
  "3 Bespoke Niche Engines",
  "120fps Mobile Speed",
  "PayPal · Card · UPI",
  "Managed Cloud & SSL",
  "Local SEO & Google Maps"
] as const;

export const PAYBACK_BENCHMARKS = [
  {
    id: "clinic",
    label: "Dental / Derma Clinic",
    avgTicketAed: "AED 18,000",
    avgTicketUsd: "$4,900",
    avgTicketInr: "₹1,50,000",
    paybackMultiple: "8×",
    note: "One single porcelain veneer or laser package covers the website 8× over."
  },
  {
    id: "interiors",
    label: "Interior / Fit-Out Studio",
    avgTicketAed: "AED 85,000",
    avgTicketUsd: "$23,000",
    avgTicketInr: "₹12,00,000",
    paybackMultiple: "38×",
    note: "One turnkey 1BR furnishing or villa inquiry covers the entire build 38× over."
  },
  {
    id: "salon",
    label: "Luxury Salon / Villa",
    avgTicketAed: "AED 2,400",
    avgTicketUsd: "$650",
    avgTicketInr: "₹54,000",
    paybackMultiple: "1×",
    note: "Just 2 bridal/balayage bookings or 3 direct villa nights pay it back in Week 1."
  }
] as const;

export const PREVIEW_CLIENTS: Record<string, PreviewConfig> = {
  // =========================================================================
  // 1. AMIR BELADI POLYCLINIC (AL WASL RD, JUMEIRAH) — CLINIC ENGINE
  // =========================================================================
  "amir-beladi-dubai": {
    template: "clinic",
    slug: "amir-beladi-dubai",
    brandName: "Amir Beladi Polyclinic",
    monogram: "AB",
    city: "Al Wasl Road, Jumeirah, Dubai",
    addressLine: "351 Al Wasl Road, Al Bada'a, Jumeirah, Dubai, UAE",
    whatsappNumber: "971548881488",
    whatsappDisplay: "+971 54 888 1488",
    ratingLabel: "4.9★ (170+ Google Reviews)",
    licenseBadge: "DHA-Licensed · 15 Years · 20,000+ Patients",
    hoursBadge: "Mon–Sat · 10:00 – 20:00 GST",
    languages: ["English", "Arabic", "Farsi"],
    headline: "Al Wasl Road dental, skin & surgical artistry —",
    headlineAccent: "routed straight to your specialist.",
    subheadline:
      "Porcelain veneers, specialist orthodontics, aesthetic dermatology, and plastic surgery under one private Jumeirah roof.",
    trustPills: [
      "NAS · Nextcare · Neuron · WHealth · Almadallah",
      "UK Fly-In Veneer Program (2–3 Visits)",
      "On-Site 3D CBCT & Lab Tests from AED 99"
    ],
    heroImage: "/images/clinic-dubai.webp",
    heroAlt: "Sunlit honed travertine reception of Amir Beladi Polyclinic on Al Wasl Road",
    secondaryImage: "/images/clinic-ceramist.webp",
    secondaryAlt: "Hand-finished porcelain veneers prepared on travertine plinth",
    caseTag: "E-max Porcelain Veneers · 2-Visit Protocol",
    caseBeforeNote: "Worn enamel & uneven symmetry",
    caseAfterNote: "Custom-layered BL2 ceramic finish",
    specialists: [
      {
        name: "Dr. Amir Beladi",
        role: "Founder & Specialist Orthodontist",
        credential: "15+ Years · Jumeirah",
        focus: "Clear Aligners & Braces"
      },
      {
        name: "Dr. Yasaman Omrani",
        role: "Aesthetic Dentist & Implantologist",
        credential: "UK Dental Tourism Lead",
        focus: "E-max Veneers & Implants"
      },
      {
        name: "Dr. Tooba Khan",
        role: "Aesthetic Medicine Physician",
        credential: "DHA-Licensed Dermatology",
        focus: "Botox, Fillers & Skin Boosters"
      },
      {
        name: "Dr. Hossein Abdali",
        role: "Specialist Plastic Surgeon",
        credential: "Surgical Aesthetics",
        focus: "Rhinoplasty & Blepharoplasty"
      }
    ],
    departments: [
      {
        id: "dental",
        name: "Veneers & Ortho",
        items: [
          {
            title: "E-max & Porcelain Veneers",
            detail: "Minimal-prep custom ceramic shades with Dr. Yasaman Omrani (2–3 visit UK fly-in schedule available).",
            meta: "2–3 Visits"
          },
          {
            title: "Specialist Clear Aligners & Braces",
            detail: "Orthodontist-led bite alignment and digital 3D CBCT planning with Dr. Amir Beladi.",
            meta: "3D CBCT Scan"
          },
          {
            title: "Dental Implants & Zirconia Crowns",
            detail: "Precision implant placement and natural translucency crowns with written treatment plan.",
            meta: "Written Quote"
          }
        ]
      },
      {
        id: "skin",
        name: "Derma & IV Wellness",
        items: [
          {
            title: "Botox, Dermal Fillers & Skin Boosters",
            detail: "Subtle facial balancing, hydration boosters, and mesotherapy by Dr. Tooba Khan.",
            meta: "30 Min Suite"
          },
          {
            title: "HydraFacial & Laser Hair Removal",
            detail: "Medical-grade skin resurfacing and gentle multi-skin-type laser protocols.",
            meta: "Same-Day Slot"
          },
          {
            title: "IV Drips & Preventive Lab Panels",
            detail: "Vitamin infusions and diagnostic wellness blood panels starting from AED 99.",
            meta: "From AED 99"
          }
        ]
      },
      {
        id: "surgery",
        name: "Plastic Surgery",
        items: [
          {
            title: "Rhinoplasty & Facial Contouring",
            detail: "Private surgical assessment and anatomical harmony planning with Dr. Hossein Abdali.",
            meta: "Private Consult"
          },
          {
            title: "Blepharoplasty & Body Aesthetics",
            detail: "Specialist eyelid rejuvenation and tailored surgical aftercare in Jumeirah.",
            meta: "By Appointment"
          }
        ]
      }
    ],
    pathways: [
      "Self-Pay Consultation",
      "Check Insurance (NAS / Nextcare / Neuron)",
      "UK / International Video Consult",
      "Sending Smile Photo"
    ],
    timeSlots: [
      "Morning (10:30)",
      "Midday (13:30)",
      "Afternoon (16:30)",
      "Evening (18:30)"
    ],
    hours: [
      { day: "Monday to Saturday", time: "10:00 – 20:00" },
      { day: "Sunday", time: "Closed" }
    ]
  },

  // =========================================================================
  // 2. QUEEN'S ELITE MEDICAL CENTER (DUBAI MARINA) — CLINIC ENGINE
  // =========================================================================
  "queens-elite-marina": {
    template: "clinic",
    slug: "queens-elite-marina",
    brandName: "Queen's Elite Medical Center",
    monogram: "QE",
    city: "Dubai Marina (Marina Walk / JBR)",
    addressLine: "King Salman Bin Abdulaziz Al Saud St, Dubai Marina, Dubai, UAE",
    whatsappNumber: "971505865747",
    whatsappDisplay: "+971 50 586 5747",
    ratingLabel: "Dubai Marina Flagship · Open Till 10 PM",
    licenseBadge: "MOH License 4379691 · In-House Dental Lab",
    hoursBadge: "Open 7 Days · 10:00 – 22:00 GST",
    languages: ["English", "Arabic", "Hindi", "Tagalog"],
    headline: "Cosmetic dentistry & laser aesthetics —",
    headlineAccent: "open until 10 PM in Dubai Marina.",
    subheadline:
      "Straumann 3D-guided implants, E-max veneers, Invisalign, Morpheus8 Pro, and Endolift — with instant mobile WhatsApp scheduling.",
    trustPills: [
      "Open 7 Days: 10 AM – 10 PM",
      "Straumann Implants · Philips Zoom · EMS Airflow",
      "Morpheus8 Pro · Endolift · ASCE+ Exosomes"
    ],
    heroImage: "/images/clinic-marina.webp",
    heroAlt: "Luxury dental suite overlooking Dubai Marina skyline with warm oak and champagne chair",
    secondaryImage: "/images/clinic-dubai.webp",
    secondaryAlt: "Calm travertine private clinic lounge",
    caseTag: "Marina Smile & Morpheus8 Suite · 7 Days",
    caseBeforeNote: "Uneven ceramic shade & mild crowding",
    caseAfterNote: "Hand-layered E-max veneers & Philips Zoom finish",
    specialists: [
      {
        name: "Dr. Haroon Malik",
        role: "Co-Founder · Implantologist & Dentist",
        credential: "DHA-00196809-002",
        focus: "Straumann Implants & Veneers"
      },
      {
        name: "Dr. Divij Joshi",
        role: "Specialist Orthodontist",
        credential: "DHA-42423902-002",
        focus: "Invisalign & iTero 3D Scans"
      },
      {
        name: "Dr. Luth Costa",
        role: "Implantologist",
        credential: "DHA-28131777-003",
        focus: "All-on-4 & Guided Implants"
      },
      {
        name: "Dr. Shah Zara",
        role: "Specialist Orthodontics",
        credential: "DHA-00071112-005",
        focus: "Ceramic Braces & Aligners"
      }
    ],
    departments: [
      {
        id: "cosmetic",
        name: "Smile & Implants",
        items: [
          {
            title: "E-max & Feldspathic Veneers",
            detail: "Custom Hollywood or natural shade design paired with our in-house Marina dental laboratory.",
            meta: "In-House Lab"
          },
          {
            title: "3D-Guided Straumann & All-on-4 Implants",
            detail: "Same-day implant planning with Dr. Haroon Malik and Dr. Luth Costa.",
            meta: "Straumann"
          },
          {
            title: "Philips Zoom & EMS Airflow GBT",
            detail: "Pain-free Swiss Guided Biofilm Therapy and clinical whitening before evening events.",
            meta: "Open Till 10 PM"
          }
        ]
      },
      {
        id: "ortho",
        name: "Invisalign & Ortho",
        items: [
          {
            title: "Invisalign & iTero 3D Simulation",
            detail: "See your projected smile outcome in minutes with Dr. Divij Joshi or Dr. Shah Zara.",
            meta: "iTero 3D"
          },
          {
            title: "Damon & 3M Ceramic Braces",
            detail: "Precision orthodontic correction for teens and adults in Dubai Marina.",
            meta: "Flexible Plans"
          }
        ]
      },
      {
        id: "derma",
        name: "Morpheus8 & Laser",
        items: [
          {
            title: "Morpheus8 Pro & Endolift Laser",
            detail: "Non-surgical facial sculpting, skin tightening, and deep collagen remodeling.",
            meta: "FDA-Cleared"
          },
          {
            title: "Profhilo, Exosomes (ASCE+) & Clarity II",
            detail: "Regenerative skin boosters, Juvederm/Restylane, and Clarity II laser protocols.",
            meta: "7 Days / Week"
          }
        ]
      }
    ],
    pathways: [
      "Same-Day Marina Appointment",
      "Evening Slot (After 6 PM)",
      "Emergency Dental Care",
      "Free WhatsApp Smile Assessment"
    ],
    timeSlots: [
      "Morning (10:30)",
      "Afternoon (14:30)",
      "Evening (18:00)",
      "Late Marina (20:30)"
    ],
    hours: [
      { day: "Sunday to Saturday", time: "10:00 – 22:00" },
      { day: "Emergency & Walk-Ins", time: "Marina Walk · Same Day" }
    ]
  },

  // =========================================================================
  // 3. CREATIVE ARTS AESTHETIC & DENTAL (JUMEIRAH 3) — CLINIC ENGINE
  // =========================================================================
  "creative-arts-jumeirah": {
    template: "clinic",
    slug: "creative-arts-jumeirah",
    brandName: "Creative Arts Aesthetic & Dental",
    monogram: "CA",
    city: "Jumeirah 3 (Umm Suqeim 1), Dubai",
    addressLine: "614 Jumeira St, Jumeirah 3, Dubai, UAE",
    whatsappNumber: "971566777537",
    whatsappDisplay: "+971 56 677 7537",
    advisorName: "Arwaa (Patient Advisor)",
    ratingLabel: "4.8★ (242 Google Reviews)",
    licenseBadge: "Own In-Building Ceramic Lab · Est. 1999 (27 Yrs)",
    hoursBadge: "Open Daily · 10:00 – 20:00 GST",
    languages: ["English", "Arabic", "Russian", "Ukrainian"],
    headline: "Ceramist & cosmetic dentist in the same Jumeirah building —",
    headlineAccent: "since 1999.",
    subheadline:
      "Complimentary first consultation, live in-mouth trial mock-up before any tooth is touched, and daylight shade matching by our in-house master ceramists.",
    trustPills: [
      "Complimentary First Consultation",
      "27-Year Same-Building Ceramic Lab",
      "Wear Your Trial Smile Before Prepping"
    ],
    heroImage: "/images/clinic-ceramist.webp",
    heroAlt: "Hand-crafted porcelain veneers and brass ceramist tools inside Creative Art Dental Lab",
    secondaryImage: "/images/clinic-dubai.webp",
    secondaryAlt: "Sunlit Jumeirah 3 villa dental reception",
    caseTag: "Same-Building Ceramist · Trial Mock-Up Included",
    caseBeforeNote: "Old mismatched crowns or spacing",
    caseAfterNote: "Daylight-matched hand-layered veneers",
    specialists: [
      {
        name: "Dr. Khalid Saeed",
        role: "Co-Founder & Cosmetic Dentist",
        credential: "Full-Arch & Veneers",
        focus: "Smile Makeovers & Implants"
      },
      {
        name: "Dr. Duaa Emran",
        role: "Cosmetic Dentist",
        credential: "Female Smile Specialist",
        focus: "Digital Smile Design & Veneers"
      },
      {
        name: "Dr. Kinan Bonni",
        role: "Cosmetic & Implant Dentist",
        credential: "DHA 00180966",
        focus: "Natural Ceramic Veneers"
      },
      {
        name: "Dr. Marina Antoniuk",
        role: "Aesthetic Rehabilitation",
        credential: "DHA 14454461 · RU/UKR",
        focus: "Functional & Aesthetic Cases"
      }
    ],
    departments: [
      {
        id: "veneers",
        name: "Veneers & Lab",
        items: [
          {
            title: "Natural Hand-Layered Ceramic Veneers (10 / 20 Arch)",
            detail: "Ceramist walks downstairs from Creative Art Dental Lab to match shade in natural Jumeirah light.",
            meta: "Complimentary Consult"
          },
          {
            title: "In-Mouth Trial Smile Mock-Up",
            detail: "Preview shape, length, and proportion live in the mirror before any irreversible work.",
            meta: "Zero Guesswork"
          },
          {
            title: "Old Veneer & Crown Renewal",
            detail: "Replace bulky or discolored dental work with ultra-thin lifelike ceramic.",
            meta: "Same-Building Lab"
          }
        ]
      },
      {
        id: "surgery",
        name: "Implants & Surgery",
        items: [
          {
            title: "Oral & Maxillofacial Surgery (IV Sedation)",
            detail: "In-clinic operating suite with Dr. Firas Osman (EN/AR/RU) for anxiety-free implants & grafts.",
            meta: "In-Clinic OR"
          },
          {
            title: "Microscope Endodontics",
            detail: "High-magnification tooth preservation with Dr. Iuliia Savitskaia.",
            meta: "Microscope"
          }
        ]
      },
      {
        id: "ortho",
        name: "Ortho & TMJ",
        items: [
          {
            title: "Invisalign & Hidden Lingual Braces",
            detail: "Discreet orthodontic alignment with Dr. Muhannad Kazzaz.",
            meta: "Hidden Options"
          },
          {
            title: "TMJ & Jaw Function Calibration",
            detail: "Bite harmony assessment with Dr. Valeriia Kozachenko before aesthetic work.",
            meta: "Specialist TMJ"
          }
        ]
      }
    ],
    pathways: [
      "Book Complimentary Consultation",
      "Send Daylight Smile Photos to Arwaa",
      "10-Veneer Upper Arch Plan",
      "20-Veneer Full Smile Plan (Fly-In)"
    ],
    timeSlots: [
      "Morning (10:30)",
      "Midday (13:00)",
      "Afternoon (16:00)",
      "Evening (18:30)"
    ],
    hours: [
      { day: "Monday to Sunday (Open Daily)", time: "10:00 – 20:00" },
      { day: "Patient Advisor", time: "Arwaa · Direct WhatsApp" }
    ]
  },

  // =========================================================================
  // 4. JOON INTERIORS (PALM JUMEIRAH / AL BARARI) — INTERIORS ATELIER ENGINE
  // =========================================================================
  "joon-interiors-dubai": {
    template: "interiors",
    slug: "joon-interiors-dubai",
    brandName: "JOON Interiors",
    monogram: "JN",
    founderNote: "Led by Sohila Mohammadi · 29.4K Community · Tabby & Tamara Available",
    city: "Dubai, UAE",
    neighborhoods: [
      "Palm Jumeirah",
      "Al Barari",
      "Nad Al Sheba 1",
      "Arabian Ranches",
      "Town Square"
    ],
    whatsappNumber: "971552829466",
    whatsappDisplay: "+971 55 282 9466",
    headline: "Design-led Dubai spaces, ready to live in or",
    headlineAccent: "yield from day one.",
    subheadline:
      "Turnkey furnishing from AED 25,000 in 7 days (JOON Ready) or bespoke villa renovations (JOON Transform) — with complimentary AED 2,000 architectural photography.",
    heroImage: "/images/joon-palm-villa.webp",
    heroAlt: "Double-height smoked walnut Palm Jumeirah residence by JOON Interiors",
    heroSpecTag: "PALM JUMEIRAH · 4,850 SQ.FT · JOON TRANSFORM",
    collections: [
      {
        id: "soho",
        name: "JOON SOHO",
        mood: "Sculptural smoked walnut, brushed bronze lighting, and warm travertine built for Downtown & Marina penthouses.",
        materials: ["Smoked Walnut", "Honed Travertine", "Brushed Bronze", "Cream Bouclé"],
        swatches: ["#3B2B22", "#D9CFC1", "#A8875B", "#F3EEE6"],
        turnaround: "From 7–14 days",
        image: "/images/joon-palm-villa.webp"
      },
      {
        id: "heritage",
        name: "JOON HERITAGE",
        mood: "Timeless warm plaster, classical millwork, and curated European linen tailored for Al Barari & Arabian Ranches villas.",
        materials: ["Warm Limewash", "Rift-Cut Oak", "Veined Limestone", "Raw Linen"],
        swatches: ["#E5DACB", "#B7966F", "#C8C1B4", "#F7F3EC"],
        turnaround: "14–35 days",
        image: "/images/interiors-dubai.webp"
      },
      {
        id: "nord",
        name: "JOON NORD",
        mood: "Bright minimalist daylight palettes engineered for high-occupancy short-stay & long-term Dubai rental yield.",
        materials: ["Bleached Ash", "Matte Plaster", "Soft Stone", "Woven Wool"],
        swatches: ["#EFEBE3", "#C7BEB0", "#8D857B", "#FFFFFF"],
        turnaround: "From 7 days",
        image: "/images/villa-sanctuary.webp"
      }
    ],
    packages: [
      {
        id: "ready",
        name: "JOON Ready",
        badge: "Turnkey Furnishing · From 7 Days",
        baseAed: 25000,
        daysLabel: "7 – 14 Days",
        bonus: "Includes AED 2,000 Pro Photography Shoot",
        upliftPct: "+18%–22% Rental Yield"
      },
      {
        id: "transform",
        name: "JOON Transform",
        badge: "Full Renovation, Kitchens & Joinery",
        baseAed: 100000,
        daysLabel: "14 – 45 Days",
        bonus: "Includes 3D Visuals, Itemized BOQ & AED 2,000 Shoot",
        upliftPct: "+25%–32% Asset Value"
      }
    ],
    plates: [
      {
        number: "01",
        title: "Palm Jumeirah Double-Height Residence",
        area: "450 m² · 4,850 sq.ft",
        timeline: "JOON Transform · 38 Days",
        image: "/images/joon-palm-villa.webp"
      },
      {
        number: "02",
        title: "Al Barari Daylight Living & Joinery",
        area: "310 m² · 3,340 sq.ft",
        timeline: "JOON Heritage · 28 Days",
        image: "/images/interiors-dubai.webp"
      }
    ],
    hours: [
      { day: "WhatsApp Concierge", time: "Open 24 Hours" },
      { day: "On-Site Walkthroughs", time: "Dubai-Wide by Appointment" }
    ]
  },

  // =========================================================================
  // 5. LVL11 INTERIOR DESIGN (DUBAI) — INTERIORS ATELIER ENGINE
  // =========================================================================
  "lvl11-interiors-dubai": {
    template: "interiors",
    slug: "lvl11-interiors-dubai",
    brandName: "LVL11 Interior Design",
    monogram: "11",
    founderNote: "Minimalist Residential & DET-Ready Airbnb Turnkey Studio · Dubai",
    city: "Dubai, UAE",
    neighborhoods: [
      "Business Bay",
      "Downtown Dubai",
      "Dubai Marina",
      "Dubai Hills Estate",
      "Palm Jumeirah"
    ],
    whatsappNumber: "971526051603",
    whatsappDisplay: "+971 52 605 1603",
    headline: "Minimalist Dubai interiors engineered for",
    headlineAccent: "five-star stays & effortless living.",
    subheadline:
      "Turnkey holiday-home furnishing and bespoke residential fit-outs — built to pass Dubai DET standards, photograph effortlessly, and command top nightly rates.",
    heroImage: "/images/interiors-dubai.webp",
    heroAlt: "Minimalist travertine and rift-cut oak Dubai residence by LVL11 Interior Design",
    heroSpecTag: "DUBAI HILLS · 2,400 SQ.FT · TURNKEY IN 14 DAYS",
    collections: [
      {
        id: "travertine",
        name: "Travertine Minimal",
        mood: "Warm sandstone surfaces, bespoke rift-cut oak joinery, and quiet luxury textures that stand out on Airbnb search grids.",
        materials: ["Honed Travertine", "Pale Oak", "Textured Bouclé", "Warm Microcement"],
        swatches: ["#E6DDD0", "#C5A880", "#F5F2EC", "#4B443E"],
        turnaround: "10 – 14 days",
        image: "/images/interiors-dubai.webp"
      },
      {
        id: "monochrome",
        name: "Marina Architectural",
        mood: "Crisp dark walnut contrast, concealed architectural coves, and durable luxury finishes built for high-yield holiday lets.",
        materials: ["Dark Walnut", "Matte Stone", "Brushed Steel", "Performance Linen"],
        swatches: ["#2B2522", "#DDD6CC", "#8C857D", "#F9F7F4"],
        turnaround: "12 – 18 days",
        image: "/images/joon-palm-villa.webp"
      }
    ],
    packages: [
      {
        id: "airbnb",
        name: "DET-Ready Airbnb Turnkey",
        badge: "Complete Furnishing + Styling · 14 Days",
        baseAed: 32000,
        daysLabel: "10 – 14 Days",
        bonus: "DET Holiday-Home & Listing Photo Ready",
        upliftPct: "+20%–26% Nightly Rate"
      },
      {
        id: "bespoke",
        name: "Private Villa & Fit-Out",
        badge: "Custom Carpentry, Lighting & Design",
        baseAed: 95000,
        daysLabel: "21 – 45 Days",
        bonus: "Full 3D Concept, Joinery & On-Site Supervision",
        upliftPct: "Turnkey Handover"
      }
    ],
    plates: [
      {
        number: "01",
        title: "Dubai Hills Minimalist Residence",
        area: "223 m² · 2,400 sq.ft",
        timeline: "Turnkey Styling · 14 Days",
        image: "/images/interiors-dubai.webp"
      },
      {
        number: "02",
        title: "Palm Waterfront Architectural Lounge",
        area: "340 m² · 3,660 sq.ft",
        timeline: "Bespoke Fit-Out · 32 Days",
        image: "/images/joon-palm-villa.webp"
      }
    ],
    hours: [
      { day: "Monday to Saturday", time: "09:30 – 19:00" },
      { day: "Remote Overseas Investors", time: "Video Walkthrough Available" }
    ]
  },

  // =========================================================================
  // 6. VELVET ATELIER LOUNGE (JUMEIRAH) — LUXURY SALON ENGINE
  // =========================================================================
  "velvet-lounge-salon": {
    template: "salon",
    slug: "velvet-lounge-salon",
    brandName: "Velvet Atelier Lounge",
    monogram: "VA",
    city: "Jumeirah, Dubai",
    addressLine: "Al Wasl Road, Jumeirah 2, Dubai, UAE",
    whatsappNumber: STUDIO_INFO.whatsappDigits,
    whatsappDisplay: "+971 50 000 0000",
    headline: "Couture colour, Russian nails & bridal calm —",
    headlineAccent: "booked in one morning.",
    subheadline:
      "Build your multi-ritual chair visit below — see exact duration and AED total upfront, then lock your chair directly on WhatsApp with zero booking platform fees.",
    heroImage: "/images/salon-velvet.webp",
    heroAlt: "Sunlit luxury ladies salon in Jumeirah with arched rose-gold mirrors and champagne chairs",
    privateSuiteLabel: "Private Hijabi / VIP Suite Available",
    stylists: [
      {
        name: "Elena K.",
        role: "Creative Colour Director",
        specialty: "Lived-In Balayage & Gloss"
      },
      {
        name: "Nadia M.",
        role: "Senior Bridal & Blowout Artist",
        specialty: "Editorial Waves & Bridal"
      },
      {
        name: "Svetlana R.",
        role: "Master Nail Architect",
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
        priceAed: 780
      },
      {
        id: "blowout",
        category: "Hair & Colour",
        name: "Signature Velvet Blowout & K18 Ritual",
        detail: "Molecular peptide repair mask finished with bouncy Jumeirah blowout.",
        durationMin: 60,
        priceAed: 260
      },
      {
        id: "biab",
        category: "Nails",
        name: "Russian E-File Manicure + BIAB Overlay",
        detail: "Ultra-clean cuticle architecture with builder gel strengthening.",
        durationMin: 75,
        priceAed: 240
      },
      {
        id: "pedi",
        category: "Nails",
        name: "Spa Gel Pedicure & Rose Oil Polish",
        detail: "Exfoliating stone scrub, precision cuticle work, and sheer pearl gel.",
        durationMin: 60,
        priceAed: 220
      },
      {
        id: "lashes",
        category: "Lashes & Brows",
        name: "Keratin Lash Lift & Brow Lamination Duo",
        detail: "Custom tint, sculpted arch mapping, and nourishing keratin seal.",
        durationMin: 65,
        priceAed: 340
      },
      {
        id: "bridal",
        category: "Bridal & Events",
        name: "Event Glam Hair & Soft-Focus Makeup",
        detail: "Red-carpet editorial styling in our sunlit or private ladies' suite.",
        durationMin: 120,
        priceAed: 950
      }
    ],
    timeSlots: [
      "Morning (10:30)",
      "Midday (13:00)",
      "Afternoon (15:30)",
      "Evening (18:00)"
    ],
    hours: [
      { day: "Tuesday to Sunday", time: "10:00 – 21:00" },
      { day: "Private Ladies' Suite", time: "Complimentary on request" }
    ]
  }
};
