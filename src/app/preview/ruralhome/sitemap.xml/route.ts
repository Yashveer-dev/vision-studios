export async function GET() {
  const now = new Date().toISOString();
  const base = "https://ruralhome.org";
  const pages = [
    ["/", "1.0", "weekly"],
    ["/loans-and-financing", "0.95", "monthly"],
    ["/consulting-products-hub", "0.95", "monthly"],
    ["/training-and-technical-assistance", "0.9", "weekly"],
    ["/research-and-publications", "0.95", "weekly"],
    ["/taking-stock", "0.9", "yearly"],
    ["/policy-and-advocacy", "0.9", "weekly"],
    ["/center-for-rural-multifamily-housing-preservation", "0.9", "monthly"],
    ["/data-centrals/rural-veterans-heirs", "0.9", "monthly"],
    ["/events/national-rural-housing-conference", "0.9", "weekly"],
    ["/find-local-housing-help", "0.9", "monthly"],
    ["/about-hac/impact-and-financials", "0.85", "yearly"],
    ["/privacy-and-civil-rights", "0.7", "yearly"]
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Audience-Structured SEO & GEO Sitemap for Housing Assistance Council (ruralhome.org) -->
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
