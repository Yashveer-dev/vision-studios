export async function GET() {
  const now = new Date().toISOString();
  const base = "https://lundvt.org";
  const pages = [
    ["/", "1.0", "weekly"],
    ["/get-help", "0.95", "weekly"],
    ["/make-a-referral", "0.95", "monthly"],
    ["/treatment/residential-mother-child", "0.95", "monthly"],
    ["/treatment/outpatient-and-telehealth", "0.9", "monthly"],
    ["/adoption/private-infant-adoption", "0.9", "monthly"],
    ["/adoption/project-family-foster-adoption", "0.95", "monthly"],
    ["/adoption/post-permanency-support", "0.9", "monthly"],
    ["/children-and-families/early-childhood-education", "0.9", "monthly"],
    ["/children-and-families/strong-families-home-visiting", "0.9", "monthly"],
    ["/children-and-families/kids-a-part", "0.85", "monthly"],
    ["/donate", "0.95", "weekly"],
    ["/about/leadership-and-financials", "0.85", "monthly"],
    ["/careers-and-first-steps", "0.85", "weekly"],
    ["/privacy-and-hipaa-notice", "0.7", "yearly"]
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Audience-Structured SEO & GEO Sitemap for Lund (lundvt.org) -->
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
