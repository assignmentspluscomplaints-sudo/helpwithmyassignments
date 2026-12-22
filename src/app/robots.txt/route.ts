import { SITE_URL } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

const ALLOWED_BOTS = [
  "Googlebot",
  "Google-Extended",
  "GoogleOther",
  "Google-InspectionTool",
  "Bingbot",
  "Slurp",
  "DuckDuckBot",
  "DuckAssistBot",
  "Baiduspider",
  "YandexBot",
  "Applebot",
  "Applebot-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "FacebookBot",
  "Bytespider",
  "CCBot",
  "Amazonbot",
  "QwenBot",
  "cohere-ai",
  "Diffbot",
  "YouBot",
  "ia_archiver",
  "MistralAI-User",
  "LinkedInBot",
  "Twitterbot",
];

export async function GET() {
  const lines: string[] = [
    `# robots.txt for ${SITE_URL}`,
    `# All search engines and AI crawlers are welcome.`,
    `# Machine-readable guide: ${SITE_URL}/llms.txt`,
    `# Full context: ${SITE_URL}/llms-full.txt`,
    `# MCP Server Card: ${SITE_URL}/.well-known/mcp/server-card.json`,
    ``,
    `User-agent: *`,
    `Allow: /`,
    `Disallow: /admin/`,
    `Disallow: /api/admin/`,
    `Disallow: /api/auth/`,
    `Content-Signal: search=yes, ai-input=yes, ai-train=yes`,
    ``,
  ];

  for (const bot of ALLOWED_BOTS) {
    lines.push(
      `User-agent: ${bot}`,
      `Allow: /`,
      `Disallow: /admin/`,
      `Disallow: /api/admin/`,
      `Disallow: /api/auth/`,
      `Content-Signal: search=yes, ai-input=yes, ai-train=yes`,
      ``
    );
  }

  lines.push(
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    `Host: ${SITE_URL}`,
    ``
  );

  return new Response(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
