import type { Metadata } from "next";
import { InteriorsAtelier } from "@/components/previews/InteriorsAtelier";
import { DOMAIN_DEMOS } from "@/lib/studio-data";

const cfg = DOMAIN_DEMOS.designers;

export const metadata: Metadata = {
  title: "Interior Designers & Architects Flagship",
  description: cfg.subheadline,
  openGraph: {
    title: "VISION Studios — Architectural & Interior Atelier",
    description: cfg.subheadline,
    images: [{ url: cfg.heroImage, width: 1280, height: 714 }]
  }
};

export default function DesignersDomainPage() {
  return <InteriorsAtelier config={cfg} />;
}
