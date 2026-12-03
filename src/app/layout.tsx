import type { Metadata, Viewport } from "next";
import { STUDIO_INFO } from "@/lib/studio-data";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090A0F"
};

export const metadata: Metadata = {
  metadataBase: new URL(STUDIO_INFO.domain),
  title: {
    default: "VISION Studios — Become Hard to Ignore",
    template: "%s | VISION Studios"
  },
  description:
    "Cinematic, hyper-responsive websites and direct WhatsApp booking architecture for clinics, interior studios, and luxury hospitality. Delivered in 48 hours at $600 USD ($300 + $300) via PayPal & UPI.",
  openGraph: {
    title: "VISION Studios — Become Hard to Ignore",
    description:
      "60fps digital architecture and direct WhatsApp booking systems delivered in 48 hours at $600 USD via PayPal & UPI.",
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
    "Cinematic web architecture, technical SEO, and direct WhatsApp booking systems for private clinics, interior studios, and boutique hospitality.",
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
    url: `${STUDIO_INFO.domain}/#commission`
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Syne:wght@500;600;700&display=swap"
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
