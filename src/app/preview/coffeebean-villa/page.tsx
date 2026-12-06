import type { Metadata } from "next";
import { CoffeeBeanVilla } from "@/components/previews/CoffeeBeanVilla";

export const metadata: Metadata = {
  title: {
    absolute: "CoffeeBean Villa Sakleshpur — 8-Acre Heritage Plantation Bungalow & Suites"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/coffeebean-villa"
  },
  description:
    "Stay inside a redwood-pillared Malnad heritage bungalow across 8 acres of coffee, pepper & cardamom plantations in Heddaravalli, Sakleshpur. Separate Veg & Non-Veg kitchens, 4x4 backwater jeep & 3,000+ Google reviews.",
  openGraph: {
    title: "CoffeeBean Villa — Heritage Coffee Estate Stay, Sakleshpur",
    description:
      "8-acre coffee & spice plantation homestay (230 km from Bengaluru) with King Balcony Suites, Family Cottages, Woodside Chalets & separate Veg/Non-Veg Malnad kitchens.",
    images: [
      {
        url: "/images/coffeebean-villa/hero-villa-twilight.webp",
        width: 1080,
        height: 810,
        alt: "CoffeeBean Villa Heritage Bungalow at Twilight in Sakleshpur"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "CoffeeBean Villa — Heritage Coffee Estate Stay, Sakleshpur",
    description:
      "8-acre coffee & spice plantation homestay in Sakleshpur with King Balcony Suites, Family Cottages & separate Veg/Non-Veg Malnad kitchens.",
    images: ["/images/coffeebean-villa/hero-villa-twilight.webp"]
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "CoffeeBean Villa",
  url: "https://studio.odinsystems.in/preview/coffeebean-villa",
  image: "https://studio.odinsystems.in/images/coffeebean-villa/hero-villa-twilight.webp",
  description:
    "Colonial-Malnad heritage bungalow set across 8 acres of coffee, pepper, and cardamom plantations in Heddaravalli, Sakleshpur offering King Balcony Suites, Family Cottages, Safari Tents, separate Veg & Non-Veg kitchens, and 4x4 backwater jeep rides.",
  telephone: "+91-74063-39977",
  email: "bookings@coffeebeanvilla.com",
  checkinTime: "12:30",
  checkoutTime: "11:30",
  priceRange: "₹1,300 - ₹2,900 per guest",
  address: {
    "@type": "PostalAddress",
    streetAddress: "#5, Bangalore-Mangalore Highway (NH-75), Ankihally Post, Heddaravalli, Via Biccod",
    addressLocality: "Sakleshpur, Hassan District",
    addressRegion: "Karnataka",
    postalCode: "573215",
    addressCountry: "IN"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 13.0187129,
    longitude: 75.8790872
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.2",
    reviewCount: "3000"
  }
};

export default function CoffeeBeanVillaPreviewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CoffeeBeanVilla />
    </>
  );
}
