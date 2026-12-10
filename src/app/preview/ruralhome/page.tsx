import type { Metadata } from "next";
import { HousingAssistanceCouncilFlagship } from "@/components/previews/HousingAssistanceCouncilFlagship";

export const metadata: Metadata = {
  title: {
    absolute: "Housing Assistance Council (HAC) — Building Homes & Communities in Rural America Since 1971"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/ruralhome"
  },
  description:
    "National 501(c)(3) nonprofit and certified CDFI supporting affordable housing across rural America through below-market loans, turnkey consulting, technical assistance, Taking Stock research, and Rural Data Central.",
  openGraph: {
    title: "Housing Assistance Council (Ruralhome.org) — National Rural Housing Redesign Prototype",
    description:
      "WCAG 2.2 Level AA flagship architecture with full-text PDF search, Central Hub for Consulting Products, and unified Rural/Veterans/Heirs Data Central access.",
    images: [
      {
        url: "/images/ruralhome/hac-kentucky-homeowners.webp",
        width: 960,
        height: 540,
        alt: "Rural homeowners standing outside their newly built affordable home in Ary, Kentucky"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Housing Assistance Council (Ruralhome.org) — Since 1971",
    description: "Below-market rural housing financing, consulting, training, research & policy.",
    images: ["/images/ruralhome/hac-kentucky-homeowners.webp"]
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NGO",
      name: "Housing Assistance Council",
      alternateName: "HAC",
      foundingDate: "1971",
      slogan: "We build homes and communities in rural America",
      url: "https://studio.odinsystems.in/preview/ruralhome",
      image: "https://studio.odinsystems.in/images/ruralhome/hac-kentucky-homeowners.webp",
      telephone: "+1-202-842-8600",
      email: "hac@ruralhome.org",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1828 L St. NW, Suite 505",
        addressLocality: "Washington",
        addressRegion: "DC",
        postalCode: "20036",
        addressCountry: "US"
      },
      areaServed: {
        "@type": "Country",
        name: "United States"
      }
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What does the Housing Assistance Council (HAC) do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Founded in 1971, the Housing Assistance Council (ruralhome.org) is a national nonprofit and certified CDFI that provides below-market financing, technical assistance, consulting products, research (Taking Stock, Rural Data Central), and policy analysis for local organizations building affordable housing across rural America."
          }
        },
        {
          "@type": "Question",
          name: "Does HAC provide direct housing vouchers or mortgages to individuals?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "HAC finances and trains local community housing organizations and developers rather than issuing direct individual rent vouchers. Individuals seeking personal housing assistance are connected directly to local HUD-approved housing counselors (800-569-4287), USDA Rural Development Section 502/504 county offices, the VA Homeless Veterans Call Center (877-424-3838), and 2-1-1."
          }
        }
      ]
    }
  ]
};

export default function HousingAssistanceCouncilPreviewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HousingAssistanceCouncilFlagship />
    </>
  );
}
