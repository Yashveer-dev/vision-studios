export async function GET() {
  const now = new Date().toISOString();
  const base = "https://centraldistrictcpda.org";
  const pages = [
    ["/", "1.0", "weekly"],
    ["/about", "0.9", "monthly"],
    ["/mckinney-center", "0.95", "monthly"],
    ["/tenants", "0.9", "monthly"],
    ["/rent-space", "0.95", "weekly"],
    ["/mckinney-centennial", "0.9", "weekly"],
    ["/soic-svi-alumni", "0.85", "monthly"],
    ["/events", "0.9", "weekly"],
    ["/donate", "0.95", "monthly"],
    ["/doing-business", "0.85", "weekly"],
    ["/board-and-public-records", "0.85", "weekly"],
    ["/contact", "0.8", "monthly"],
    ["/privacy", "0.5", "yearly"]
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Clean Production Sitemap for Central District Community Preservation & Development Authority (CDCPDA) -->
<!-- Purges legacy Anova theme demo pages (/home-2, /volunteers, /sample-page, /give_forms-sitemap.xml) -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    ([p, prio, freq]) => `  <url>
    <loc>${base}${p}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${freq}</changefreq>
    <priority>${prio}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" }
  });
}
