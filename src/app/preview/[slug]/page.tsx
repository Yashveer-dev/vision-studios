import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClinicFlagship } from "@/components/previews/ClinicFlagship";
import { InteriorsAtelier } from "@/components/previews/InteriorsAtelier";
import { SalonEditorial } from "@/components/previews/SalonEditorial";
import { VillaSanctuary } from "@/components/previews/VillaSanctuary";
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
  const title = `${config.brandName} — Flagship Preview`;
  return {
    title,
    description: config.subheadline,
    openGraph: {
      title,
      description: config.subheadline,
      type: "website",
      images: [
        {
          url: config.heroImage,
          width: 1280,
          height: 714,
          alt: config.heroAlt
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: config.subheadline,
      images: [config.heroImage]
    }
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
      : config.template === "villa"
      ? "LodgingBusiness"
      : "HomeAndConstructionBusiness";

  const previewSchema = {
    "@context": "https://schema.org",
    "@type": schemaType,
    name: config.brandName,
    description: config.subheadline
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
      {config.template === "villa" && <VillaSanctuary config={config} />}
    </>
  );
}
