import type { Metadata } from "next";
import { RhondasBnbBrooklyn } from "@/components/previews/RhondasBnbBrooklyn";

export const metadata: Metadata = {
  title: {
    absolute: "Rhonda's Bed and Breakfast — Historic 1899 Brownstone Stay in Brooklyn, NY"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/rhondas-bnb"
  },
  description:
    "Experience gracious New York hospitality inside an 1899 Bedford-Stuyvesant brownstone at 26 Van Buren Street, Brooklyn. 650 sq ft private 1-bedroom suite, damask reading room, tranquil rear garden & 25-minute subway access to Manhattan.",
  openGraph: {
    title: "Rhonda's Bed and Breakfast — 1899 Brooklyn Brownstone Sanctuary",
    description:
      "4.9★ rated historic brownstone bed & breakfast in Brooklyn, NY. 650 sq ft Main Suite & Garden Parlor rooms from $200/night — 25 mins to Manhattan.",
    images: [
      {
        url: "/images/rhondas-bnb/brownstone-facade-hero.webp",
        width: 570,
        height: 760,
        alt: "Rhonda's Bed and Breakfast 1899 Brownstone at 26 Van Buren St, Brooklyn"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Rhonda's Bed and Breakfast — 1899 Brooklyn Brownstone Sanctuary",
    description:
      "4.9★ rated historic brownstone stay at 26 Van Buren St, Brooklyn — 25 mins to Manhattan.",
    images: ["/images/rhondas-bnb/brownstone-facade-hero.webp"]
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BedAndBreakfast",
  name: "Rhonda's Bed and Breakfast",
  url: "https://studio.odinsystems.in/preview/rhondas-bnb",
  image: "https://studio.odinsystems.in/images/rhondas-bnb/brownstone-facade-hero.webp",
  description:
    "Owner-hosted 1899 Bedford-Stuyvesant Brooklyn brownstone bed & breakfast offering a 650 sq ft private 1-bedroom apartment suite, sunlit damask parlor rooms, continental breakfast, and a private rear garden.",
  telephone: "+1-347-409-2450",
  email: "rhondasbnb@gmail.com",
  checkinTime: "16:00",
  checkoutTime: "11:00",
  priceRange: "$200 - $280",
  address: {
    "@type": "PostalAddress",
    streetAddress: "26 Van Buren St, Unit 1",
    addressLocality: "Brooklyn",
    addressRegion: "NY",
    postalCode: "11221",
    addressCountry: "US"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 40.6899278,
    longitude: -73.9464986
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "100"
  }
};

export default function RhondasBnbPreviewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <RhondasBnbBrooklyn />
    </>
  );
}
