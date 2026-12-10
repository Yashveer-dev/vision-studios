import type { Metadata, Viewport } from "next";
import { STUDIO_INFO } from "@/lib/studio-data";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F7F6F2"
};

export const metadata: Metadata = {
  metadataBase: new URL(STUDIO_INFO.domain),
  title: {
    default: "VISION Studios — 48-Hour Digital Flagships & Direct WhatsApp Booking",
    template: "%s | VISION Studios"
  },
  description:
    "Bespoke editorial websites for clinics, interior designers, boutiques & luxury villas. Delivered in 48 hours at $1,000 USD ($500 + $500) + $50/mo managed cloud care via PayPal & UPI.",
  openGraph: {
    title: "VISION Studios — 48-Hour Digital Flagships",
    description:
      "Websites built for brands that sell on taste. Delivered in 48 hours at $1,000 ($500 + $500) + $50/mo via PayPal & UPI.",
    url: STUDIO_INFO.domain,
    siteName: "VISION Studios",
    type: "website",
    locale: "en_US"
  },
  robots: {
    index: true,
    follow: true
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" }
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }
    ]
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: STUDIO_INFO.brand,
  url: STUDIO_INFO.domain,
  email: STUDIO_INFO.email,
  description:
    "Bespoke 48-hour website design, mobile engineering, technical SEO, and direct WhatsApp booking desks for private clinics, interior studios, and boutique stays.",
  parentOrganization: {
    "@type": "Organization",
    name: "ODIN Systems",
    url: "https://odinsystems.in"
  },
  areaServed: ["United Arab Emirates", "United Kingdom", "United States", "India"],
  makesOffer: {
    "@type": "Offer",
    name: "48-Hour Bespoke Digital Flagship & WhatsApp Booking Desk",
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
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
