import type { Metadata } from "next";
import { GreenhouseCoorg } from "@/components/previews/GreenhouseCoorg";

export const metadata: Metadata = {
  title: {
    absolute: "Greenhouse Homestay Coorg — 5-Acre Coffee Estate on Dubare Road"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/greenhouse-coorg"
  },
  description:
    "Stay inside 5 acres of serene Coorg coffee plantation near Dubare Elephant Camp in Kushalnagar. Private cottages, family suites, 6-bedroom villa buyout, campfire & 20% direct booking savings.",
  openGraph: {
    title: "Greenhouse Homestay Coorg — Dubare Road Coffee Estate",
    description:
      "5-acre coffee plantation retreat near Dubare Elephant Camp (1.2 km). Rooms from ₹2,688 & group stays from ₹1,049/guest — save 20% booking direct.",
    images: [
      {
        url: "/images/greenhouse/room-cottage.webp",
        width: 960,
        height: 540,
        alt: "Private Coffee Estate Cottage at Greenhouse Homestay Coorg"
      }
    ]
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Greenhouse Homestay Coorg",
  url: "https://studio.odinsystems.in/preview/greenhouse-coorg",
  image: "https://studio.odinsystems.in/images/greenhouse/room-cottage.webp",
  description:
    "5-acre coffee plantation homestay on Dubare Road near Elephant Camp, Kushalnagar, Coorg offering private cottages, family suites, campfire, BBQ, and home-cooked Kodava dining.",
  telephone: "+91-93806-95521",
  email: "greenhomestay400@gmail.com",
  checkinTime: "13:00",
  checkoutTime: "11:00",
  priceRange: "₹2,688 - ₹47,200",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Dubare Road, near Elephant Camp, Rangasamudra",
    addressLocality: "Kushalnagar, Kodagu",
    addressRegion: "Karnataka",
    postalCode: "571234",
    addressCountry: "IN"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 12.3805,
    longitude: 75.8968
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.4",
    reviewCount: "303"
  }
};

export default function GreenhouseCoorgPreviewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GreenhouseCoorg />
    </>
  );
}
