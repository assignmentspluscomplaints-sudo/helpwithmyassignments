import { getPublishedPosts, stripHtml } from "@/lib/posts";
import {
  COUNTRIES_CATALOG,
  HOMEPAGE_FAQS,
  PRICING_CONFIG,
  SERVICES_CATALOG,
  SITE,
  SITE_URL,
} from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export async function GET() {
  const posts = await getPublishedPosts({ limit: 50 });

  const lines: string[] = [
    `# ${SITE.name} — Full Site Context (llms-full.txt)`,
    ``,
    `> ${SITE.description}`,
    ``,
    `Updated: ${new Date().toISOString()}`,
    `Canonical URL: ${SITE_URL}`,
    `Legal Name: ${SITE.legalName}`,
    `Founded: ${SITE.foundingDate}`,
    `Email: ${SITE.email}`,
    `Support Email: ${SITE.supportEmail}`,
    `Phone: ${SITE.phone}`,
    `Address: ${SITE.address.streetAddress}, ${SITE.address.addressLocality}, ${SITE.address.addressRegion} ${SITE.address.postalCode}, ${SITE.address.addressCountry}`,
    `Hours: 24/7 (Monday–Sunday, 00:00–23:59)`,
    `Rating: ${SITE.rating.ratingValue}/5 (${SITE.rating.reviewCount} reviews)`,
    ``,
    `## Pricing Structure (Starting Rates per 1,000 Words in AUD)`,
    ``,
    `| Assignment Type | Base Rate (AUD / 1,000 words) |`,
    `| --- | ---: |`,
    ...Object.entries(PRICING_CONFIG.basePricesAudPer1000Words).map(
      ([type, price]) => `| ${type.replace(/_/g, " ")} | ${price.toFixed(2)} |`
    ),
    ``,
    `### PPT Presentation Pricing`,
    `- Base Rate: ₹${PRICING_CONFIG.pptSlideBaseInr} INR per slide (auto-converted to AUD, NZD, GBP, USD, CAD, or INR).`,
    ``,
    `### Academic Level Multipliers`,
    ...Object.entries(PRICING_CONFIG.levelMultipliers).map(
      ([level, mult]) => `- ${level.replace(/_/g, " ")}: ${mult}x`
    ),
    ``,
    `### Deadline Multipliers`,
    ...Object.entries(PRICING_CONFIG.deadlineMultipliers).map(
      ([dl, mult]) => `- ${dl.replace(/_/g, " ")}: ${mult}x`
    ),
    ``,
    `### Supported Currencies`,
    ...Object.entries(PRICING_CONFIG.currencies).map(
      ([code, info]) => `- ${code} (${info.country}): rate ${info.rate} relative to AUD`
    ),
    ``,
    `Every order includes: Turnitin plagiarism check, unlimited free revisions for 14 days, direct writer chat, accurate citations (APA 7th, MLA 9th, Harvard, Chicago, AGLC, OSCOLA, Bluebook, IEEE, Vancouver), and 24/7 confidential support.`,
    ``,
    `## Complete Services Catalog`,
    ``,
    ...SERVICES_CATALOG.flatMap((s) => [
      `### ${s.name}`,
      `- URL: ${SITE_URL}${s.href}`,
      `- Category: ${s.category}`,
      `- Starting Price: AUD ${s.startingPriceAud.toFixed(2)} per 1,000 words`,
      `- Description: ${s.description}`,
      ``,
    ]),
    `## Regions & Countries Served`,
    ``,
    ...COUNTRIES_CATALOG.flatMap((c) => [
      `### ${c.name}`,
      `- URL: ${SITE_URL}${c.href}`,
      `- Cities: ${c.cities.join(", ")}`,
      `- Referencing Styles: ${c.referencing}`,
      `- Currency: ${c.currency}`,
      ``,
    ]),
    `## Frequently Asked Questions`,
    ``,
    ...HOMEPAGE_FAQS.flatMap((f) => [`### ${f.q}`, f.a, ``]),
    `## Published Blog Posts`,
    ``,
    ...posts.flatMap((p) => {
      const text = stripHtml(p.content).slice(0, 600);
      return [
        `### ${p.title}`,
        `- URL: ${SITE_URL}/blog/${p.slug}`,
        `- Category: ${p.category || "General"}`,
        `- Author: ${p.author || "Admin"}`,
        `- Published: ${p.createdAt}`,
        `- Updated: ${p.updatedAt}`,
        `- Summary: ${(p.excerpt || text).replace(/\s+/g, " ").trim()}`,
        ``,
      ];
    }),
  ];

  return new Response(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300",
    },
  });
}
