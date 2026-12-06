import type { Metadata } from "next";
import { SusanjWaterfrontVilla } from "@/components/previews/SusanjWaterfrontVilla";

export const metadata: Metadata = {
  title: {
    absolute: "Susanj Waterfront Villa Sakleshpur — Private Lake, Boating & Coffee Estate Stay"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/susanj-villa"
  },
  description:
    "Stay at Susanj Waterfront Villa in Bykere, Sakleshpur — hosted by Sindhura & Sachin. Glass-wrapped villa with a private lake for pedal boating, rock-garden koi waterfall, Malnad home dining & 4.7★ Google rating.",
  openGraph: {
    title: "Susanj Waterfront Villa — Private Lake & Coffee Estate, Sakleshpur",
    description:
      "5-suite glass-wrapped lakefront villa in Sakleshpur with private pedal boating, rock-garden waterfall, 10-guest attic loft & homegrown Malnad cuisine.",
    images: [
      {
        url: "/images/susanj-villa/hero-villa-twilight.webp",
        width: 1080,
        height: 529,
        alt: "Susanj Waterfront Villa Glass Verandah at Twilight in Sakleshpur"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Susanj Waterfront Villa — Private Lake & Coffee Estate, Sakleshpur",
    description:
      "Private lake pedal boating, koi waterfall, Malnad dining & 5 luxury suites in Sakleshpur.",
    images: ["/images/susanj-villa/hero-villa-twilight.webp"]
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Susanj Waterfront Villa",
  url: "https://studio.odinsystems.in/preview/susanj-villa",
  image: "https://studio.odinsystems.in/images/susanj-villa/hero-villa-twilight.webp",
  description:
    "Family-hosted lakefront coffee-plantation villa in Bykere, Sakleshpur featuring 5 suites (including a 10-guest timber mezzanine loft), private fenced lake with pedal boating, rock-garden waterfall, and homemade Malnad cuisine.",
  telephone: "+91-94492-85888",
  email: "sindhurasachin@gmail.com",
  checkinTime: "12:00",
  checkoutTime: "11:00",
  priceRange: "From ₹3,000 per guest",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bykere Road, Near Gudde Basava",
    addressLocality: "Sakleshpur, Hassan District",
    addressRegion: "Karnataka",
    postalCode: "573134",
    addressCountry: "IN"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 12.9610663,
    longitude: 75.7878004
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.7",
    reviewCount: "200"
  }
};

export default function SusanjVillaPreviewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SusanjWaterfrontVilla />
    </>
  );
}
