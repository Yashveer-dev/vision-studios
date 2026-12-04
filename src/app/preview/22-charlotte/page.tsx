import type { Metadata } from "next";
import { CharlestonBnb } from "@/components/previews/CharlestonBnb";

export const metadata: Metadata = {
  title: "22 Charlotte — Historic Charleston B&B Rebuild Preview",
  description:
    "Bespoke direct-booking rebuild crafted for 22 Charlotte Street, Historic District, Charleston, SC — showcasing Main House antique suites, Cozy Cottage 30+ day stay, and 0% OTA direct booking.",
  openGraph: {
    title: "22 Charlotte — Historic Charleston B&B",
    description:
      "#1 Traveler-Ranked B&B in Charleston for 8.5 consecutive years. Save 23%–33% booking direct with Southern breakfast & guided Historic District tour included.",
    images: [{ url: "/images/charlotte-house.webp", width: 1400, height: 1050 }]
  }
};

export default function TwentyTwoCharlottePreviewPage() {
  return <CharlestonBnb />;
}
