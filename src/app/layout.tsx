import type { Metadata } from "next";
import { STUDIO_INFO } from "@/lib/studio-data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(STUDIO_INFO.domain),
  title: {
    default: "VISION Studios — Bespoke Web & WhatsApp Booking Architecture",
    template: "%s | VISION Studios"
  },
  description:
    "Bespoke high-conversion websites and direct WhatsApp booking systems for clinics, architectural studios, and boutique hospitality. Delivered in 48 hours at $600 USD.",
  openGraph: {
    title: "VISION Studios — Bespoke Web & WhatsApp Booking Architecture",
    description:
      "Editorial websites and direct WhatsApp booking architecture for clinics, interior studios, and boutique stays. Delivered in 48 hours.",
    url: STUDIO_INFO.domain,
    siteName: "VISION Studios",
    type: "website",
    locale: "en_US"
  },
  robots: {
    index: true,
    follow: true
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: STUDIO_INFO.brand,
  url: STUDIO_INFO.domain,
  email: STUDIO_INFO.email,
  description:
    "Bespoke web architecture, technical SEO, and direct WhatsApp booking systems for private clinics, interior studios, and boutique hospitality.",
  parentOrganization: {
    "@type": "Organization",
    name: "ODIN Systems",
    url: "https://odinsystems.in"
  },
  areaServed: ["United Arab Emirates", "United Kingdom", "United States", "India"],
  makesOffer: {
    "@type": "Offer",
    name: "48-Hour Bespoke Website & WhatsApp Booking Build",
    price: String(STUDIO_INFO.standardPriceUsd),
    priceCurrency: "USD",
    url: `${STUDIO_INFO.domain}/#pricing`
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://api.fontshare.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=sentient@300,400&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
