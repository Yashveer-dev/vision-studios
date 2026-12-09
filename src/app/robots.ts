import type { MetadataRoute } from "next";
import { STUDIO_INFO } from "@/lib/studio-data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/"
      },
      {
        userAgent: ["OAI-SearchBot", "GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended"],
        allow: "/"
      }
    ],
    sitemap: `${STUDIO_INFO.domain}/sitemap.xml`
  };
}
