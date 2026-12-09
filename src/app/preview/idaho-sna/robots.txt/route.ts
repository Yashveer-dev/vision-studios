export async function GET() {
  const txt = `# Idaho School Nutrition Association (ISNA) — Wild Apricot Production Crawl Policy
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /Sys/
Disallow: /member-directory-private/

# Allow AI Search & Answer Engines (ChatGPT, Google AI Overviews, Copilot, Perplexity)
User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

Sitemap: https://idahosna.org/sitemap.xml
`;
  return new Response(txt, {
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}
