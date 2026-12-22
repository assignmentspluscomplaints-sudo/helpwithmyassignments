import { renderMarkdownForPath } from "@/lib/markdown";
import { buildLinkHeader } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export async function GET() {
  const md = await renderMarkdownForPath("/");
  return new Response(md, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Vary": "Accept",
      "X-Markdown-Tokens": String(Math.ceil(md.length / 4)),
      "Link": buildLinkHeader("/"),
      "Cache-Control": "public, max-age=300, s-maxage=300",
    },
  });
}
