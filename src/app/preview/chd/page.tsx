import type { Metadata } from "next";
import { CaliforniaHumanDevFlagship } from "@/components/previews/CaliforniaHumanDevFlagship";

export const metadata: Metadata = {
  title: {
    absolute: "California Human Development (CHD) — 60 Years Creating Opportunities (1967–2027 · EN / ES)"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/chd"
  },
  description:
    "Bilingual English/Spanish, WCAG 2.1 Level AA website prototype for California Human Development (cahumandevelopment.org): farmworker services, affordable housing, CDL/welding job training, immigration legal aid, and 60th anniversary timeline across 31 Northern California counties.",
  openGraph: {
    title: "California Human Development — 60th Anniversary Bilingual Flagship Prototype",
    description:
      "Spanish-first client pathways, employer OJT hub, 31-county office directory, 1967–2027 timeline, PCI merch store, and WIOA Sec. 188 / California Relay 711 compliance.",
    images: [
      {
        url: "/images/chd/chd-farmworker-training.webp",
        width: 920,
        height: 614,
        alt: "California Human Development staff and community members across Northern California"
      }
    ]
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: "California Human Development",
  alternateName: "CHD",
  foundingDate: "1967",
  slogan: "Creating Opportunities / Creando Oportunidades",
  url: "https://studio.odinsystems.in/preview/chd",
  telephone: "+1-707-523-1155",
  address: {
    "@type": "PostalAddress",
    streetAddress: "3510 Unocal Place, Suite 200",
    addressLocality: "Santa Rosa",
    addressRegion: "CA",
    postalCode: "95403",
    addressCountry: "US"
  },
  availableLanguage: ["English", "Spanish", "Punjabi", "American Sign Language"]
};

export default function CaliforniaHumanDevPreviewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CaliforniaHumanDevFlagship />
    </>
  );
}
