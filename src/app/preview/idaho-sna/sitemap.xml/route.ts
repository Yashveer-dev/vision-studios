export async function GET() {
  const now = new Date().toISOString();
  const base = "https://idahosna.org";
  const pages = [
    ["/", "1.0", "weekly"],
    ["/about", "0.9", "monthly"],
    ["/leadership-and-board", "0.9", "monthly"],
    ["/membership-and-dues", "0.95", "monthly"],
    ["/chapters-and-areas", "0.9", "monthly"],
    ["/annual-conference", "0.95", "weekly"],
    ["/boise-food-show", "0.9", "weekly"],
    ["/usda-resources-and-advocacy", "0.9", "monthly"],
    ["/awards-and-scholarships", "0.85", "monthly"],
    ["/industry-partners", "0.85", "monthly"],
    ["/job-board", "0.85", "weekly"],
    ["/contact", "0.8", "monthly"],
    ["/privacy", "0.5", "yearly"]
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Clean Wild Apricot Sitemap for Idaho School Nutrition Association (ISNA) -->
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
