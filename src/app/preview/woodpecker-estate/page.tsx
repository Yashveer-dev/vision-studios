import type { Metadata } from "next";
import { WoodpeckerEstate } from "@/components/previews/WoodpeckerEstate";

export const metadata: Metadata = {
  title: {
    absolute: "The Woodpecker Estate Coorg — Canadian Timber Villa, Tree Dome & Private Waterfall"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/woodpecker-estate"
  },
  description:
    "Perched at 4,500 ft overlooking the Mandalpatti range in Madikeri, Coorg. Coorg's 1st Geodesic Tree Dome, 60-year-old Treehouse, 3BHK Canadian Timber Villa & exclusive private waterfall.",
  openGraph: {
    title: "The Woodpecker Estate — 4,500 ft Canadian Timber Sanctuary, Coorg",
    description:
      "9 acres of coffee & spice woods in Madikeri with Coorg's 1st Tree Dome, Canadian spruce villa, valley dining pavilion & guest-only private waterfall.",
    images: [
      {
        url: "/images/woodpecker-estate/timber-villa.webp",
        width: 960,
        height: 720,
        alt: "The Woodpecker Estate Canadian Timber Cabin in Misty Coorg Woods"
      }
    ]
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "The Woodpecker Estate",
  url: "https://studio.odinsystems.in/preview/woodpecker-estate",
  image: "https://studio.odinsystems.in/images/woodpecker-estate/timber-villa.webp",
  description:
    "Boutique Canadian-timber coffee estate homestay & luxury glamping at 4,500 ft on Galibeedu–Kaloor Road, Madikeri, Coorg featuring Coorg's 1st Tree Dome, two-level treehouse, 3BHK wooden cabin villa, valley dining pavilion, and exclusive private waterfall.",
  telephone: "+91-82176-70210",
  email: "the.woodpecker.estate.coorg@gmail.com",
  checkinTime: "13:15",
  checkoutTime: "11:00",
  priceRange: "₹4,900 - ₹16,900",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Galibeedu–Kaloor Road, Paati Bus Stop",
    addressLocality: "Madikeri, Kodagu",
    addressRegion: "Karnataka",
    postalCode: "571201",
    addressCountry: "IN"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 12.475766,
    longitude: 75.7165458
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.4",
    reviewCount: "460"
  }
};

export default function WoodpeckerEstatePreviewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WoodpeckerEstate />
    </>
  );
}
