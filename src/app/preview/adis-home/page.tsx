import type { Metadata } from "next";
import { AdisHomeChikmagalur } from "@/components/previews/AdisHomeChikmagalur";

export const metadata: Metadata = {
  title: {
    absolute: "Adi's Home Chikmagalur — Malnad Homestay Near Soormane Waterfalls, Kalasa"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/adis-home"
  },
  description:
    "Stay steps from Soormane Waterfalls with a private natural forest stream in Kalasa, Chikmagalur. Malnad home-cooked cuisine, campfire, private rooms & whole-house stays from ₹999.",
  openGraph: {
    title: "Adi's Home — Soormane Waterfalls Homestay, Kalasa Chikmagalur",
    description:
      "3-minute walk to Soormane Waterfalls & private stream on property. Malnad stays from ₹999/adult & whole-house buyouts near Horanadu & Kudremukh.",
    images: [
      {
        url: "/images/adis-home/hero-house.webp",
        width: 1100,
        height: 732,
        alt: "Adi's Home Waterfall Homestay in Kalasa, Chikmagalur"
      }
    ]
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Adi's Home Waterfall Homestay",
  url: "https://studio.odinsystems.in/preview/adis-home",
  image: "https://studio.odinsystems.in/images/adis-home/hero-house.webp",
  description:
    "Malnad mountain homestay in Abbugoduge, Kalasa, Chikmagalur — a 3-minute walk from Soormane Waterfalls with a private stream, home-cooked Karnataka cuisine, campfire, and group stays.",
  telephone: "+91-99802-47888",
  email: "AdiVibeHomestay@gmail.com",
  checkinTime: "11:30",
  checkoutTime: "11:00",
  priceRange: "₹999 - ₹11,500",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Abbugoduge, Near Soormane Waterfalls, Kalasa",
    addressLocality: "Mudigere Taluk, Chikkamagaluru",
    addressRegion: "Karnataka",
    postalCode: "577124",
    addressCountry: "IN"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 13.2420863,
    longitude: 75.3304753
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.4",
    reviewCount: "220"
  }
};

export default function AdisHomePreviewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AdisHomeChikmagalur />
    </>
  );
}
