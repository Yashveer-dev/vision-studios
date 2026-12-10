export async function GET() {
  const txt = `# Housing Assistance Council (ruralhome.org) — SEO & Generative Engine Optimization (GEO) Crawl Policy

User-agent: *
Allow: /
Disallow: /wp-admin/
Disallow: /asrur/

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

Sitemap: https://ruralhome.org/sitemap.xml
`;
  return new Response(txt, {
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}
