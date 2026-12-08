import type { Metadata } from "next";
import { redirect } from "next/navigation";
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

export default async function VillasDomainPage({
  searchParams
}: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = searchParams ? await searchParams : {};
  const rawFor = Array.isArray(sp.for) ? sp.for[0] : sp.for;
  const norm = (rawFor || "").toLowerCase();

  // Auto-upgrade hot watchers who re-open their original first-touch WhatsApp link!
  if (norm.includes("greenhouse")) {
    redirect("/preview/greenhouse-coorg");
  }
  if (norm.includes("adi's home") || norm.includes("adis home") || norm.includes("adishome")) {
    redirect("/preview/adis-home");
  }
  if (norm.includes("woodpecker")) {
    redirect("/preview/woodpecker-estate");
  }
  if (norm.includes("coffeebean") || norm.includes("coffee bean villa")) {
    redirect("/preview/coffeebean-villa");
  }
  if (norm.includes("susanj")) {
    redirect("/preview/susanj-villa");
  }
  if (norm.includes("fairy glen") || norm.includes("fairyglen")) {
    redirect("/preview/fairy-glen");
  }
  if (norm.includes("pahuna")) {
    redirect("/preview/pahuna-haveli");
  }
  if (norm.includes("rhonda")) {
    redirect("/preview/rhondas-bnb");
  }

  return <VillaSanctuary config={cfg} />;
}
