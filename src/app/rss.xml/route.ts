import { getPublishedPostSummaries } from "@/lib/posts";
import { SITE, SITE_URL } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const posts = await getPublishedPostSummaries({ limit: 50 });

  const items = posts
    .map((p) => {
      const pubDate = new Date(p.createdAt);
      const validDate = Number.isNaN(pubDate.getTime()) ? new Date() : pubDate;
      return `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${escapeXml(`${SITE_URL}/blog/${p.slug}`)}</link>
      <guid isPermaLink="true">${escapeXml(`${SITE_URL}/blog/${p.slug}`)}</guid>
      <pubDate>${validDate.toUTCString()}</pubDate>
      <category>${escapeXml(p.category || "General")}</category>
      <description>${escapeXml(p.excerpt || p.title)}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE.name)} Blog</title>
    <link>${escapeXml(`${SITE_URL}/blog`)}</link>
    <description>${escapeXml(SITE.description)}</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${escapeXml(`${SITE_URL}/rss.xml`)}" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=600, s-maxage=600",
    },
  });
}
