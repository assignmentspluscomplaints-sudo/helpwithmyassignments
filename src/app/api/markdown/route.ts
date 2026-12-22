import { NextRequest } from "next/server";
import { renderMarkdownForPath } from "@/lib/markdown";
import { buildLinkHeader } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const path = searchParams.get("path") || "/";
  const md = await renderMarkdownForPath(path);
  const estimatedTokens = Math.ceil(md.length / 4);

  return new Response(md, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Vary": "Accept",
      "X-Markdown-Tokens": String(estimatedTokens),
      "Link": buildLinkHeader(path),
      "Cache-Control": "public, max-age=300, s-maxage=300",
    },
  });
}
