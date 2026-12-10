import type { Metadata } from "next";
import { CpsnlFlagship } from "@/components/previews/CpsnlFlagship";

export const metadata: Metadata = {
  title: {
    absolute: "College of Physicians and Surgeons of Newfoundland and Labrador (CPSNL) — Logo & Website Prototype"
  },
  alternates: {
    canonical: "https://studio.odinsystems.in/preview/cpsnl"
  },
  description:
    "Interactive RFP CPSNL-2026-001 prototype: non-colonial NL flag-derived visual identity system and WCAG 2.2 Level AA public-interest website regulating physicians, physician assistants, and learners in Newfoundland and Labrador.",
  openGraph: {
    title: "CPSNL — Non-Colonial Visual Identity & WCAG 2.2 AA Website Prototype",
    description:
      "Public Register lookup (Physicians, PAs & Learners), plain-language complaints guide, reusable regulatory component library, and tested NL Navy/Gold/Burgundy accessibility system.",
    images: [
      {
        url: "/images/cpsnl/cpsnl-stjohns-care.webp",
        width: 960,
        height: 450,
        alt: "Medical regulation in the public interest across Newfoundland and Labrador"
      }
    ]
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GovernmentOrganization",
  name: "College of Physicians and Surgeons of Newfoundland and Labrador",
  alternateName: "CPSNL",
  url: "https://studio.odinsystems.in/preview/cpsnl",
  telephone: "+1-709-726-8546",
  email: "cpsnl@cpsnl.ca",
  address: {
    "@type": "PostalAddress",
    streetAddress: "120 Torbay Road, Suite W100",
    addressLocality: "St. John's",
    addressRegion: "NL",
    postalCode: "A1A 2G8",
    addressCountry: "CA"
  }
};

export default function CpsnlPreviewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CpsnlFlagship />
    </>
  );
}
