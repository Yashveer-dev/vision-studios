export async function GET() {
  const txt = `# Central District Community Preservation & Development Authority (CDCPDA)
# Clean Production SEO & Generative Engine Optimization (GEO) Crawl Policy

User-agent: *
Allow: /
Disallow: /wp-admin/
Disallow: /elementor-16/
Disallow: /home-2/
Disallow: /home-3/
Disallow: /sample-page/
Disallow: /privacy-policy-2/

# Explicitly allow AI Answer Engines (ChatGPT, Google AI Overviews, Claude, Perplexity)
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

Sitemap: https://centraldistrictcpda.org/sitemap.xml
`;
  return new Response(txt, {
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}
