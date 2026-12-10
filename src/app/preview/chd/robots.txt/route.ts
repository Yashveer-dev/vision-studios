export async function GET() {
  const txt = `# California Human Development (cahumandevelopment.org) — Bilingual SEO & GEO Crawl Policy

User-agent: *
Allow: /
Disallow: /wp-admin/

User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: https://californiahumandevelopment.org/sitemap.xml
`;
  return new Response(txt, {
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}
