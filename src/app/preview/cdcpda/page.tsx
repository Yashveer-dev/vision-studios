import type { Metadata } from "next";
import { CdcpdaSeattleFlagship } from "@/components/previews/CdcpdaSeattleFlagship";

export const metadata: Metadata = {
  title: {
    absolute:
      "Central District Community Preservation & Development Authority (CDCPDA) — The McKinney Center, Seattle"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/cdcpda"
  },
  description:
    "Established by the Washington State Legislature (RCW 43.167), the Central District Community Preservation & Development Authority (CDCPDA) stewards The McKinney Center for Community & Economic Development at 2120 S Jackson St, Seattle.",
  openGraph: {
    title: "CDCPDA — The McKinney Center for Community & Economic Development",
    description:
      "111,000 sq. ft. community-owned cultural, workforce, and Black heritage hub in Seattle's historic Central District.",
    images: [
      {
        url: "/images/cdcpda/mckinney-center-hero.webp",
        width: 1200,
        height: 675,
        alt: "Aerial exterior of The McKinney Center for Community & Economic Development at 2120 S Jackson St, Seattle"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "CDCPDA — The McKinney Center for Community & Economic Development",
    description:
      "Preserving Seattle Central District Black heritage, community space & generational economic opportunity.",
    images: ["/images/cdcpda/mckinney-center-hero.webp"]
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["GovernmentOrganization", "NGO"],
      name: "Central District Community Preservation & Development Authority (CDCPDA)",
      alternateName: "CDCPDA",
      foundingDate: "2019",
      url: "https://studio.odinsystems.in/preview/cdcpda",
      logo: "https://studio.odinsystems.in/images/cdcpda/mckinney-center-hero.webp",
      email: "info@cdcpda.org",
      description:
        "State-chartered public authority (RCW 43.167) preserving the cultural heritage of Seattle's Central District and stewarding The McKinney Center for Community & Economic Development.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "2120 S Jackson St",
        addressLocality: "Seattle",
        addressRegion: "WA",
        postalCode: "98144",
        addressCountry: "US"
      },
      sameAs: [
        "https://www.linkedin.com/company/centraldistrictcpda/",
        "https://www.facebook.com/CentralDistrictCPDA",
        "https://www.instagram.com/cdcpda/",
        "https://www.youtube.com/@theCDCPDA"
      ]
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Where is The McKinney Center for Community & Economic Development located?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The McKinney Center for Community & Economic Development is a six-story, 111,000-square-foot community-owned facility at 2120 S Jackson St, Seattle, WA 98144, with visitor parking at 2100 S Main St."
          }
        },
        {
          "@type": "Question",
          name: "When are CDCPDA Public Board Meetings held?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "CDCPDA Public Board Meetings convene every third Wednesday of the month from 6:00 PM to 8:00 PM at The McKinney Center (2120 S Jackson St) and online via Zoom."
          }
        }
      ]
    }
  ]
};

export default function CdcpdaPreviewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CdcpdaSeattleFlagship />
    </>
  );
}
