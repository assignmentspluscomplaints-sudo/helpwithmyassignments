import { getPublishedPostBySlug, getPublishedPostSummaries, htmlToMarkdown } from "@/lib/posts";
import {
  COUNTRIES_CATALOG,
  HOMEPAGE_FAQS,
  PRICING_CONFIG,
  SERVICES_CATALOG,
  SITE,
  SITE_URL,
} from "@/lib/siteConfig";

export async function renderMarkdownForPath(rawPath: string): Promise<string> {
  const clean = (rawPath || "/").split("?")[0].replace(/\/+$/, "") || "/";

  if (clean === "/" || clean === "/index.md") {
    const posts = await getPublishedPostSummaries({ limit: 5 });
    return [
      `# ${SITE.name} — ${SITE.tagline}`,
      ``,
      SITE.description,
      ``,
      `- **Website:** ${SITE_URL}`,
      `- **Starting Price:** AUD ${SITE.startingPriceAud.toFixed(2)} per 1,000 words`,
      `- **Rating:** ${SITE.rating.ratingValue}/5 (${SITE.rating.reviewCount} reviews)`,
      `- **Turnaround:** 3 hours to 2 weeks`,
      `- **Support:** 24/7 confidential — ${SITE.email}`,
      ``,
      `## Key Services`,
      ``,
      ...SERVICES_CATALOG.slice(0, 12).map(
        (s) =>
          `- [${s.name}](${SITE_URL}${s.href}): ${s.description} (from AUD ${s.startingPriceAud.toFixed(2)}/1,000 words)`
      ),
      ``,
      `## Countries Served`,
      ``,
      ...COUNTRIES_CATALOG.map(
        (c) =>
          `- [${c.name}](${SITE_URL}${c.href}): ${c.referencing} (${c.cities.join(", ")})`
      ),
      ``,
      `## Quick Links`,
      ``,
      `- [Price Calculator](${SITE_URL}/pricing)`,
      `- [How It Works](${SITE_URL}/how-it-works)`,
      `- [About Us](${SITE_URL}/about)`,
      `- [Contact & Submit Assignment](${SITE_URL}/contact)`,
      `- [Blog & Study Guides](${SITE_URL}/blog)`,
      ``,
      `## Frequently Asked Questions`,
      ``,
      ...HOMEPAGE_FAQS.flatMap((f) => [`### ${f.q}`, f.a, ``]),
      ...(posts.length > 0
        ? [
            `## Latest Blog Posts`,
            ``,
            ...posts.map(
              (p) =>
                `- [${p.title}](${SITE_URL}/blog/${p.slug}) — ${p.category || "General"} (${p.readTime ?? 5} min read)`
            ),
            ``,
          ]
        : []),
    ].join("\n");
  }

  if (clean === "/blog") {
    const posts = await getPublishedPostSummaries({ limit: 50 });
    return [
      `# Blog & Study Guides — ${SITE.name}`,
      ``,
      `Free guides, tips, and academic strategies for students worldwide.`,
      ``,
      ...posts.flatMap((p) => [
        `## [${p.title}](${SITE_URL}/blog/${p.slug})`,
        `- Category: ${p.category || "General"} | Author: ${p.author || "Admin"} | Read time: ${p.readTime ?? 5} min`,
        `- Updated: ${p.updatedAt}`,
        ``,
        p.excerpt || "",
        ``,
      ]),
    ].join("\n");
  }

  if (clean.startsWith("/blog/")) {
    const slug = clean.slice("/blog/".length);
    const post = await getPublishedPostBySlug(slug);
    if (post) {
      return [
        `# ${post.title}`,
        ``,
        `- **URL:** ${SITE_URL}/blog/${post.slug}`,
        `- **Category:** ${post.category || "General"}`,
        `- **Author:** ${post.author || "Admin"}`,
        `- **Published:** ${post.createdAt}`,
        `- **Updated:** ${post.updatedAt}`,
        `- **Read time:** ${post.readTime ?? 5} min`,
        ``,
        post.excerpt ? `> ${post.excerpt}\n` : "",
        htmlToMarkdown(post.content),
        ``,
      ].join("\n");
    }
  }

  if (clean === "/pricing") {
    return [
      `# Pricing — ${SITE.name}`,
      ``,
      `Transparent academic writing pricing with zero hidden fees. Instant calculator at ${SITE_URL}/pricing.`,
      ``,
      `| Assignment Type | Base Rate (AUD / 1,000 words) |`,
      `| --- | ---: |`,
      ...Object.entries(PRICING_CONFIG.basePricesAudPer1000Words).map(
        ([k, v]) => `| ${k.replace(/_/g, " ")} | ${v.toFixed(2)} |`
      ),
      ``,
      `Supported currencies: ${Object.keys(PRICING_CONFIG.currencies).join(", ")}.`,
      `Order now: ${SITE_URL}/contact`,
      ``,
    ].join("\n");
  }

  const service = SERVICES_CATALOG.find((s) => s.href === clean);
  if (service) {
    return [
      `# ${service.name}`,
      ``,
      service.description,
      ``,
      `- **URL:** ${SITE_URL}${service.href}`,
      `- **Category:** ${service.category}`,
      `- **Starting Price:** AUD ${service.startingPriceAud.toFixed(2)} per 1,000 words`,
      `- **Turnaround:** 3 hours to 2 weeks`,
      `- **Order:** ${SITE_URL}/contact`,
      `- **Pricing Calculator:** ${SITE_URL}/pricing`,
      ``,
      `Every order includes Turnitin plagiarism verification, unlimited free revisions for 14 days, direct writer communication, and 24/7 confidential support.`,
      ``,
    ].join("\n");
  }

  const country = COUNTRIES_CATALOG.find((c) => c.href === clean);
  if (country) {
    return [
      `# Assignment Help in ${country.name} — ${SITE.name}`,
      ``,
      `- **URL:** ${SITE_URL}${country.href}`,
      `- **Cities Covered:** ${country.cities.join(", ")}`,
      `- **Referencing Styles:** ${country.referencing}`,
      `- **Local Currency:** ${country.currency}`,
      `- **Order:** ${SITE_URL}/contact`,
      ``,
      `Expert PhD-qualified academic writers familiar with ${country.name} university grading rubrics and referencing standards.`,
      ``,
    ].join("\n");
  }

  return [
    `# ${SITE.name} (${clean})`,
    ``,
    SITE.description,
    ``,
    `- **Page URL:** ${SITE_URL}${clean}`,
    `- **Contact:** ${SITE.email} | ${SITE.phone}`,
    `- **Full Site Index:** ${SITE_URL}/llms.txt`,
    `- **Pricing:** ${SITE_URL}/pricing`,
    `- **Blog:** ${SITE_URL}/blog`,
    ``,
  ].join("\n");
}
