export async function GET() {
  const now = new Date().toISOString();
  const base = "https://cpsnl.ca";
  const pages = [
    ["/", "1.0", "weekly"],
    ["/public-register/", "1.0", "daily"],
    ["/for-the-public/complaints-and-conduct/", "0.95", "monthly"],
    ["/for-the-public/discipline-decisions/", "0.95", "weekly"],
    ["/licensing-and-registration/physicians/", "0.95", "monthly"],
    ["/licensing-and-registration/physician-assistants/", "0.95", "monthly"],
    ["/licensing-and-registration/annual-renewal/", "0.9", "monthly"],
    ["/standards-and-guidelines/", "0.95", "monthly"],
    ["/quality-assurance/", "0.85", "monthly"],
    ["/about-council-and-governance/", "0.85", "monthly"],
    ["/accessibility-and-privacy/", "0.8", "yearly"]
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Task-First Regulatory XML Sitemap for CPSNL (cpsnl.ca) -->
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
