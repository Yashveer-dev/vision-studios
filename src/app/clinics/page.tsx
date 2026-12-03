import type { Metadata } from "next";
import { ClinicFlagship } from "@/components/previews/ClinicFlagship";
import { DOMAIN_DEMOS } from "@/lib/studio-data";

const cfg = DOMAIN_DEMOS.clinics;

export const metadata: Metadata = {
  title: "Clinics & Aesthetics Flagship",
  description: cfg.subheadline,
  openGraph: {
    title: "VISION Studios — Private Clinic Flagship",
    description: cfg.subheadline,
    images: [{ url: cfg.heroImage, width: 1280, height: 714 }]
  }
};

export default function ClinicsDomainPage() {
  return <ClinicFlagship config={cfg} />;
}
