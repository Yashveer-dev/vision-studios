export async function GET() {
  const txt = `# Lund (lundvt.org) — Production SEO & Generative Engine Optimization (GEO) Crawl Policy
# Protects clinical intake & admin endpoints while maximizing statewide AI & search discoverability

User-agent: *
Allow: /
Disallow: /wp-admin/
Disallow: /secure-intake-submit/

# Generative Engine Optimization (RFP Section 4 Goal #5: ChatGPT, Google AI Overviews, Microsoft Copilot)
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

User-agent: bingbot
Allow: /

Sitemap: https://lundvt.org/sitemap.xml
`;
  return new Response(txt, {
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}
