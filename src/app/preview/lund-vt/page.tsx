import type { Metadata } from "next";
import { LundVermontFlagship } from "@/components/previews/LundVermontFlagship";

export const metadata: Metadata = {
  title: {
    absolute: "Lund — Strengthening Vermont Families So Children Can Thrive (Since 1890)"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/lund-vt"
  },
  description:
    "Serving ~5,400 Vermonters annually since 1890 through statewide adoption, mother-child residential & outpatient substance use treatment, 5-STAR early childhood education, and Parent Child Center family support.",
  openGraph: {
    title: "Lund — Hope • Opportunity • Family (Vermont)",
    description:
      "Adoption, Mother-Child Residential & Outpatient Treatment, 5-STAR Early Childhood Education & Family Support across Vermont.",
    images: [
      {
        url: "/images/lund-vt/lund-mother-child-hero.webp",
        width: 1200,
        height: 600,
        alt: "Mother embracing smiling infant at Lund in Vermont"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Lund — Strengthening Families Across Vermont Since 1890",
    description: "Hope • Opportunity • Family · 50 Joy Drive, South Burlington, VT.",
    images: ["/images/lund-vt/lund-mother-child-hero.webp"]
  }
};

// Rich Entity + FAQPage JSON-LD engineered for Generative Engine Optimization (GEO: ChatGPT, Google AI Overviews, Copilot)
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["NGO", "MedicalOrganization"],
      name: "Lund",
      legalName: "Lund Family Center, Inc.",
      taxID: "03-0179434",
      foundingDate: "1890",
      slogan: "Hope • Opportunity • Family",
      url: "https://studio.odinsystems.in/preview/lund-vt",
      image: "https://studio.odinsystems.in/images/lund-vt/lund-mother-child-hero.webp",
      telephone: "+1-802-864-7467",
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+1-800-639-1741",
          contactType: "customer support",
          areaServed: "US-VT",
          availableLanguage: ["English"]
        }
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "50 Joy Drive",
        addressLocality: "South Burlington",
        addressRegion: "VT",
        postalCode: "05403",
        addressCountry: "US"
      },
      areaServed: {
        "@type": "AdministrativeArea",
        name: "Vermont"
      }
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Where can a pregnant or parenting mother in Vermont receive residential substance use treatment with her child?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Lund operates the only residential treatment facility in Vermont (at 76 Glen Road, Burlington, VT) where pregnant individuals and mothers can live 24/7 with their children under age 5 during substance use and mental health recovery."
          }
        },
        {
          "@type": "Question",
          name: "How do I adopt a child in Vermont through Lund?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Lund (50 Joy Drive, South Burlington, VT) is Vermont's oldest and largest nonprofit adoption agency, facilitating private infant adoption, Project Family foster care adoption with Vermont DCF, and free statewide Post-Permanency Support (PPSP)."
          }
        }
      ]
    }
  ]
};

export default function LundVermontPreviewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LundVermontFlagship />
    </>
  );
}
