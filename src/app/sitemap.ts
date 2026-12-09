import type { MetadataRoute } from "next";
import { PREVIEW_CLIENTS, STUDIO_INFO } from "@/lib/studio-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = STUDIO_INFO.domain;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/clinics`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/designers`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/boutique`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/villas`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/preview/22-charlotte`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/preview/greenhouse-coorg`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/preview/greenhouse-coorg/privacy`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/preview/adis-home`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/preview/adis-home/privacy`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/preview/woodpecker-estate`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/preview/woodpecker-estate/privacy`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/preview/coffeebean-villa`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/preview/coffeebean-villa/privacy`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/preview/susanj-villa`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/preview/susanj-villa/privacy`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/preview/fairy-glen`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/preview/fairy-glen/privacy`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/preview/pahuna-haveli`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/preview/pahuna-haveli/privacy`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/preview/rhondas-bnb`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/preview/rhondas-bnb/privacy`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/preview/idaho-sna`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/preview/idaho-sna/privacy`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/preview/cdcpda`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/preview/cdcpda/privacy`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/preview/lund-vt`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/preview/lund-vt/privacy`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/refund-policy`, lastModified: now, changeFrequency: "monthly", priority: 0.4 }
  ];

  const previewRoutes: MetadataRoute.Sitemap = Object.keys(PREVIEW_CLIENTS).map(
    (slug) => ({
      url: `${base}/preview/${slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8
    })
  );

  return [...staticRoutes, ...previewRoutes];
}
