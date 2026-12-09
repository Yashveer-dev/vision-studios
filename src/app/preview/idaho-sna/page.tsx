import type { Metadata } from "next";
import { IdahoSnaFlagship } from "@/components/previews/IdahoSnaFlagship";

export const metadata: Metadata = {
  title: {
    absolute:
      "Idaho School Nutrition Association (ISNA) — Feeding Bodies. Fueling Minds.™"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/idaho-sna"
  },
  description:
    "Chartered in 1957, the Idaho School Nutrition Association (ISNA) unites 935+ child nutrition professionals across 8 Idaho regions and 29 local chapters with USDA training, conferences, and advocacy.",
  openGraph: {
    title: "Idaho School Nutrition Association (ISNA) — Stitched Together by School Meals",
    description:
      "Statewide membership, Boise Food Show, Annual Conference, ServSafe® & SNS CEUs, and child nutrition advocacy across Idaho.",
    images: [
      {
        url: "/images/idaho-sna/isna-leadership-board.webp",
        width: 1200,
        height: 800,
        alt: "Idaho School Nutrition Association Executive Board and Regional Leaders"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Idaho School Nutrition Association (ISNA)",
    description: "Feeding Bodies. Fueling Minds.™ — 935+ members across 29 Idaho chapters.",
    images: ["/images/idaho-sna/isna-leadership-board.webp"]
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Idaho School Nutrition Association",
  alternateName: "ISNA",
  foundingDate: "1957",
  url: "https://studio.odinsystems.in/preview/idaho-sna",
  image: "https://studio.odinsystems.in/images/idaho-sna/isna-leadership-board.webp",
  telephone: "+1-208-684-3001",
  email: "osmarene@snakeriver.org",
  slogan: "Feeding Bodies. Fueling Minds.",
  description:
    "501(c)(6) non-profit educational association and chartered Idaho affiliate of the School Nutrition Association promoting nutritious school meals across 29 Idaho chapters.",
  address: {
    "@type": "PostalAddress",
    postOfficeBoxNumber: "83720",
    addressLocality: "Boise",
    addressRegion: "ID",
    postalCode: "83720-0027",
    addressCountry: "US"
  }
};

export default function IdahoSnaPreviewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <IdahoSnaFlagship />
    </>
  );
}
