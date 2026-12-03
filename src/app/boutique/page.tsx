import type { Metadata } from "next";
import { SalonEditorial } from "@/components/previews/SalonEditorial";
import { DOMAIN_DEMOS } from "@/lib/studio-data";

const cfg = DOMAIN_DEMOS.boutique;

export const metadata: Metadata = {
  title: "Boutiques & Luxury Salons Flagship",
  description: cfg.subheadline,
  openGraph: {
    title: "VISION Studios — Editorial Boutique & Salon Flagship",
    description: cfg.subheadline,
    images: [{ url: cfg.heroImage, width: 1280, height: 714 }]
  }
};

export default function BoutiqueDomainPage() {
  return <SalonEditorial config={cfg} />;
}
