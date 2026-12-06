import type { Metadata } from "next";
import { PahunaHaveli } from "@/components/previews/PahunaHaveli";

export const metadata: Metadata = {
  title: {
    absolute: "Pahuna Haveli Udaipur — 1940s Mewar Rajput Royal Homestay"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/pahuna-haveli"
  },
  description:
    "Stay in a 1940s Mewar Rajput family haveli in peaceful Sardarpura, Udaipur — hosted by Kunwar Prithviraj & Kuvrani Sangeeta Singh. 7 Vastu-designed jharokha chambers, homemade breakfast & gated parking, 10 mins from Lake Pichola.",
  openGraph: {
    title: "Pahuna Haveli — 1940s Mewar Rajput Royal Homestay, Udaipur",
    description:
      "Award-winning Mewar family haveli in central Sardarpura, Udaipur. 7 Vastu jharokha suites, home-cooked Mewari dining & gated parking from ₹3,000/night.",
    images: [
      {
        url: "/images/pahuna-haveli/hero-facade-golden.webp",
        width: 705,
        height: 940,
        alt: "Pahuna Haveli 1940s White Mewar Rajput Facade in Udaipur"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Pahuna Haveli — 1940s Mewar Rajput Royal Homestay, Udaipur",
    description:
      "7 Vastu-designed jharokha chambers, homemade Mewari breakfast & royal family hospitality in Udaipur.",
    images: ["/images/pahuna-haveli/hero-facade-golden.webp"]
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Pahuna Haveli",
  url: "https://studio.odinsystems.in/preview/pahuna-haveli",
  image: "https://studio.odinsystems.in/images/pahuna-haveli/hero-facade-golden.webp",
  description:
    "1940s Mewar Rajput royal family homestay in Sardarpura, Udaipur featuring 7 Vastu-named jharokha suites and heritage rooms, homemade breakfast, manicured lawn, and gated parking.",
  telephone: "+91-80033-83887",
  email: "sangeetakush74@gmail.com",
  checkinTime: "12:00",
  checkoutTime: "12:00",
  priceRange: "₹3,000 - ₹3,800",
  address: {
    "@type": "PostalAddress",
    streetAddress: "211, Sardarpura, Near Hanuman Mandir",
    addressLocality: "Udaipur",
    addressRegion: "Rajasthan",
    postalCode: "313001",
    addressCountry: "IN"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 24.597675,
    longitude: 73.696089
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.5",
    reviewCount: "39"
  }
};

export default function PahunaHaveliPreviewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PahunaHaveli />
    </>
  );
}
