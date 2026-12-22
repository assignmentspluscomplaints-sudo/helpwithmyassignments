import { NextRequest, NextResponse } from "next/server";
import { buildLinkHeader } from "@/lib/siteConfig";

const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret-change-me";

function base64UrlToUint8Array(input: string): Uint8Array<ArrayBuffer> {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - (padded.length % 4)) % 4;
  const base64 = padded + "=".repeat(padLen);
  const binary = atob(base64);
  const buffer = new ArrayBuffer(binary.length);
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function verifyJwtEdge(token: string): Promise<boolean> {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return false;
    const [headerB64, payloadB64, sigB64] = parts;

    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      enc.encode(JWT_SECRET),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );

    const data = enc.encode(`${headerB64}.${payloadB64}`);
    const signature = base64UrlToUint8Array(sigB64);
    const valid = await crypto.subtle.verify("HMAC", key, signature, data);
    if (!valid) return false;

    const payloadJson = new TextDecoder().decode(base64UrlToUint8Array(payloadB64));
    const payload = JSON.parse(payloadJson) as { exp?: number };
    if (typeof payload.exp === "number" && Date.now() >= payload.exp * 1000) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  const lower = acceptHeader.toLowerCase();
  if (!lower.includes("text/markdown")) return false;

  const parts = lower.split(",").map((p) => p.trim());
  let mdQ = 0;
  let htmlQ = 0;

  for (const part of parts) {
    const [mediaType, ...params] = part.split(";").map((s) => s.trim());
    let q = 1;
    for (const param of params) {
      if (param.startsWith("q=")) {
        const parsed = parseFloat(param.slice(2));
        if (!Number.isNaN(parsed)) q = parsed;
      }
    }
    if (mediaType === "text/markdown") mdQ = Math.max(mdQ, q);
    if (mediaType === "text/html") htmlQ = Math.max(htmlQ, q);
  }

  return mdQ > 0 && mdQ >= htmlQ;
}

const STATIC_EXT_RE =
  /\.(ico|png|jpg|jpeg|gif|svg|webp|woff|woff2|ttf|otf|css|js|map|json|xml|txt|pdf|zip|webmanifest)$/i;

export async function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // Allow auth endpoints, Next internals, and static assets straight through
  if (
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/api/auth/") ||
    pathname.startsWith("/favicon") ||
    pathname.startsWith("/.well-known/") ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname === "/llms.txt" ||
    pathname === "/llms-full.txt" ||
    pathname === "/rss.xml" ||
    pathname === "/index.md"
  ) {
    return NextResponse.next();
  }

  // Protect /admin/* routes (except /admin/login)
  if (pathname.startsWith("/admin")) {
    if (pathname === "/admin/login" || pathname === "/admin/login/") {
      return NextResponse.next();
    }

    const token = request.cookies.get("admin_token")?.value;
    if (!token) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }

    const valid = await verifyJwtEdge(token);
    if (!valid) {
      const response = NextResponse.redirect(new URL("/admin/login", request.url));
      response.cookies.delete("admin_token");
      return response;
    }

    return NextResponse.next();
  }

  // Leave other API routes alone
  if (pathname.startsWith("/api/")) {
    return NextResponse.next();
  }

  // Skip static asset extensions
  if (STATIC_EXT_RE.test(pathname)) {
    return NextResponse.next();
  }

  // Markdown content negotiation for AI agents
  const wantsMarkdown =
    prefersMarkdown(request.headers.get("accept")) ||
    searchParams.get("format") === "markdown";

  if (wantsMarkdown && request.method === "GET") {
    const mdUrl = new URL("/api/markdown", request.url);
    mdUrl.searchParams.set("path", pathname);
    const res = NextResponse.rewrite(mdUrl);
    res.headers.set("Vary", "Accept");
    res.headers.set("Link", buildLinkHeader(pathname));
    return res;
  }

  // Add RFC 8288 Link header & Vary: Accept on all public HTML pages
  const response = NextResponse.next();
  response.headers.set("Link", buildLinkHeader(pathname));
  response.headers.set("Vary", "Accept");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
