import type { Metadata } from "next";
import { VillaSanctuary } from "@/components/previews/VillaSanctuary";
import { DOMAIN_DEMOS } from "@/lib/studio-data";

const cfg = DOMAIN_DEMOS.villas;

export const metadata: Metadata = {
  title: "Airbnb & Luxury Villas Direct-Booking Flagship",
  description: cfg.subheadline,
  openGraph: {
    title: "VISION Studios — Direct-Booking Villa Sanctuary",
    description: cfg.subheadline,
    images: [{ url: cfg.heroImage, width: 1280, height: 714 }]
  }
};

export default function VillasDomainPage() {
  return <VillaSanctuary config={cfg} />;
}
