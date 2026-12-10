export async function GET() {
  const now = new Date().toISOString();
  const base = "https://californiahumandevelopment.org";
  const pages = [
    ["/", "1.0", "weekly"],
    ["/es/", "1.0", "weekly"],
    ["/farmworker-services/", "0.95", "weekly"],
    ["/es/servicios-para-trabajadores-agricolas/", "0.95", "weekly"],
    ["/affordable-housing/", "0.95", "weekly"],
    ["/immigration-citizenship/", "0.95", "monthly"],
    ["/job-training/", "0.9", "monthly"],
    ["/employers-and-ojt/", "0.9", "monthly"],
    ["/partners-and-funders/", "0.9", "monthly"],
    ["/60th-anniversary-1967-2027/", "0.95", "monthly"],
    ["/store-60th-collection/", "0.85", "monthly"],
    ["/service-areas-31-counties/", "0.95", "monthly"],
    ["/accessibility-vpat-and-nondiscrimination/", "0.8", "yearly"]
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Bilingual EN/ES hreflang-ready Sitemap for California Human Development (cahumandevelopment.org) -->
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
