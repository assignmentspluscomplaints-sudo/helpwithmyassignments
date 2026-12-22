import { getPublishedPostSummaries } from "@/lib/posts";
import {
  COUNTRIES_CATALOG,
  SERVICES_CATALOG,
  SITE,
  SITE_URL,
  buildLinkHeader,
} from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export async function GET() {
  const posts = await getPublishedPostSummaries({ limit: 20 });

  const lines: string[] = [
    `# ${SITE.name}`,
    ``,
    `> ${SITE.description}`,
    ``,
    `- Website: ${SITE_URL}`,
    `- Email: ${SITE.email}`,
    `- Phone: ${SITE.phone}`,
    `- Availability: 24/7 support, 3-hour minimum urgent turnaround`,
    `- Starting Price: AUD ${SITE.startingPriceAud.toFixed(2)} per 1,000 words (multi-currency: AUD, NZD, GBP, USD, CAD)`,
    `- Rating: ${SITE.rating.ratingValue}/5 across ${SITE.rating.reviewCount} reviews`,
    ``,
    `## Key Pages`,
    ``,
    `- [Home](${SITE_URL}/): Overview, services, student reviews, FAQs, and instant links.`,
    `- [Pricing Calculator](${SITE_URL}/pricing): Instant quote generator across currencies, academic levels, and deadlines.`,
    `- [How It Works](${SITE_URL}/how-it-works): 4-step process from brief submission to final delivery.`,
    `- [About Us](${SITE_URL}/about): Mission, academic standards, founding story, and global reach.`,
    `- [Contact & Order](${SITE_URL}/contact): Submit assignment details, deadlines, and assessment files.`,
    `- [Blog & Study Guides](${SITE_URL}/blog): Free SEO academic tips, writing guides, and subject articles.`,
    `- [Privacy Policy](${SITE_URL}/privacy-policy): Confidentiality and data protection policy.`,
    `- [Terms of Service](${SITE_URL}/terms): Terms and ethical reference-use guidelines.`,
    `- [Refund Policy](${SITE_URL}/refund-policy): Free revision and money-back guarantee policy.`,
    ``,
    `## Academic Writing Services`,
    ``,
    ...SERVICES_CATALOG.map(
      (s) =>
        `- [${s.name}](${SITE_URL}${s.href}): ${s.description} (from AUD ${s.startingPriceAud.toFixed(2)}/1,000 words)`
    ),
    ``,
    `## Countries & Regional Standards`,
    ``,
    ...COUNTRIES_CATALOG.map(
      (c) =>
        `- [${c.name}](${SITE_URL}${c.href}): ${c.referencing} | Cities: ${c.cities.join(", ")} | Currency: ${c.currency}`
    ),
    ``,
    `## Latest Blog Posts & Study Guides`,
    ``,
    ...(posts.length > 0
      ? posts.map(
          (p) =>
            `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${(p.excerpt || "").replace(/\s+/g, " ").slice(0, 220)}`
        )
      : [`- No blog posts published yet. Visit ${SITE_URL}/blog for updates.`]),
    ``,
    `## Machine-Readable & Agent Resources`,
    ``,
    `- [Full LLM Context](${SITE_URL}/llms-full.txt): Complete pricing, FAQ, service, country, and blog summary.`,
    `- [Homepage Markdown](${SITE_URL}/index.md): Lightweight Markdown version of the homepage.`,
    `- [Markdown Negotiation](${SITE_URL}/api/markdown?path=/): Any public page supports \`Accept: text/markdown\`.`,
    `- [MCP Server Card (SEP-1649)](${SITE_URL}/.well-known/mcp/server-card.json): Discovery metadata for MCP clients.`,
    `- [MCP Streamable HTTP Endpoint](${SITE_URL}/api/mcp): Live JSON-RPC 2.0 endpoint with quote, search, service, and FAQ tools.`,
    `- [XML Sitemap](${SITE_URL}/sitemap.xml): Dynamically generated sitemap with fresh \`lastmod\` timestamps.`,
    `- [RSS Feed](${SITE_URL}/rss.xml): Latest published blog articles.`,
    `- [robots.txt](${SITE_URL}/robots.txt): Crawler rules with Content-Signal directives.`,
    ``,
  ];

  return new Response(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300",
      "Link": buildLinkHeader("/"),
    },
  });
}
