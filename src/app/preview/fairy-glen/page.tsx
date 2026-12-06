import type { Metadata } from "next";
import { FairyGlenCoonoor } from "@/components/previews/FairyGlenCoonoor";

export const metadata: Metadata = {
  title: {
    absolute: "Fairy Glen Coonoor — Luxury 2-Bedroom Colonial Bungalow on Hatherly Road"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/fairy-glen"
  },
  description:
    "An exclusive 2-bedroom colonial heritage bungalow in Spring Glen, Hatherly Road, Coonoor. Manicured Nilgiri lawns, heirloom home-cooked dining, five-star linens & 5.0★ Google rating.",
  openGraph: {
    title: "Fairy Glen — Private Colonial Heritage Bungalow, Coonoor",
    description:
      "Exclusive 2BHK colonial cottage on Hatherly Road, Coonoor (₹15,500/night incl. taxes & continental breakfast). 5.0★ Google · TripAdvisor Travellers' Choice.",
    images: [
      {
        url: "/images/fairy-glen/hero-colonial-bungalow.webp",
        width: 880,
        height: 587,
        alt: "Fairy Glen Colonial Heritage Bungalow in Coonoor, The Nilgiris"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Fairy Glen — Private Colonial Heritage Bungalow, Coonoor",
    description:
      "Exclusive 2BHK colonial cottage on Hatherly Road, Coonoor — 5.0★ Google & TripAdvisor Travellers' Choice.",
    images: ["/images/fairy-glen/hero-colonial-bungalow.webp"]
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Fairy Glen",
  url: "https://studio.odinsystems.in/preview/fairy-glen",
  image: "https://studio.odinsystems.in/images/fairy-glen/hero-colonial-bungalow.webp",
  description:
    "Exclusive 2-bedroom colonial heritage bungalow in Spring Glen, Hatherly Road, Coonoor, The Nilgiris offering manicured private lawns, complimentary continental breakfast, heirloom family dining, and dedicated on-site staff.",
  telephone: "+91-98451-69609",
  email: "uzma@prestigeconstructions.com",
  checkinTime: "12:00",
  checkoutTime: "12:00",
  priceRange: "₹15,500 / night",
  address: {
    "@type": "PostalAddress",
    streetAddress: "56, Spring Glen, Hatherly Road, Alwarpet",
    addressLocality: "Coonoor, The Nilgiris",
    addressRegion: "Tamil Nadu",
    postalCode: "643101",
    addressCountry: "IN"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 11.3441865,
    longitude: 76.8007527
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "64"
  }
};

export default function FairyGlenPreviewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <FairyGlenCoonoor />
    </>
  );
}
