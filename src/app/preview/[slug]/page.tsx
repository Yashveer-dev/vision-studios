import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClinicFlagship } from "@/components/previews/ClinicFlagship";
import { InteriorsAtelier } from "@/components/previews/InteriorsAtelier";
import { SalonEditorial } from "@/components/previews/SalonEditorial";
import { PREVIEW_CLIENTS } from "@/lib/studio-data";

export function generateStaticParams() {
  return Object.keys(PREVIEW_CLIENTS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const config = PREVIEW_CLIENTS[slug];
  if (!config) {
    return { title: "Preview Not Found" };
  }
  return {
    title: `${config.brandName} — Bespoke Flagship Preview`,
    description: config.subheadline
  };
}

export default async function ClientPreviewPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const config = PREVIEW_CLIENTS[slug];
  if (!config) {
    notFound();
  }

  const schemaType =
    config.template === "clinic"
      ? "MedicalClinic"
      : config.template === "salon"
      ? "BeautySalon"
      : "HomeAndConstructionBusiness";

  const previewSchema = {
    "@context": "https://schema.org",
    "@type": schemaType,
    name: config.brandName,
    description: config.subheadline,
    areaServed: config.city
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(previewSchema) }}
      />
      {config.template === "clinic" && <ClinicFlagship config={config} />}
      {config.template === "interiors" && <InteriorsAtelier config={config} />}
      {config.template === "salon" && <SalonEditorial config={config} />}
    </>
  );
}
