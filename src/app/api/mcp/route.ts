import { NextRequest, NextResponse } from "next/server";
import {
  MCP_SERVER_INFO,
  MCP_TOOL_DEFINITIONS,
  executeStaticTool,
} from "@/lib/mcpTools";
import { getPublishedPostSummaries } from "@/lib/posts";
import { SITE_URL } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id",
};

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET() {
  return NextResponse.json(
    {
      ...MCP_SERVER_INFO,
      protocolVersion: "2025-03-26",
      endpoint: `${SITE_URL}/api/mcp`,
      serverCard: `${SITE_URL}/.well-known/mcp/server-card.json`,
      capabilities: {
        tools: { listChanged: false },
        resources: { subscribe: false, listChanged: false },
        prompts: { listChanged: false },
      },
      tools: MCP_TOOL_DEFINITIONS.map((t) => t.name),
    },
    { status: 200, headers: CORS_HEADERS }
  );
}

interface JsonRpcRequest {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: Record<string, unknown>;
}

export async function POST(request: NextRequest) {
  let body: JsonRpcRequest;
  try {
    body = (await request.json()) as JsonRpcRequest;
  } catch {
    return NextResponse.json(
      { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } },
      { status: 400, headers: CORS_HEADERS }
    );
  }

  const { id = null, method, params = {} } = body;

  if (method === "notifications/initialized") {
    return new Response(null, { status: 202, headers: CORS_HEADERS });
  }

  if (method === "ping") {
    return NextResponse.json({ jsonrpc: "2.0", id, result: {} }, { headers: CORS_HEADERS });
  }

  if (method === "initialize") {
    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2025-03-26",
          capabilities: {
            tools: { listChanged: false },
            resources: { subscribe: false, listChanged: false },
            prompts: { listChanged: false },
          },
          serverInfo: MCP_SERVER_INFO,
        },
      },
      { headers: CORS_HEADERS }
    );
  }

  if (method === "tools/list") {
    return NextResponse.json(
      { jsonrpc: "2.0", id, result: { tools: MCP_TOOL_DEFINITIONS } },
      { headers: CORS_HEADERS }
    );
  }

  if (method === "tools/call") {
    const toolName = String(params.name || "");
    const args =
      params.arguments && typeof params.arguments === "object"
        ? (params.arguments as Record<string, unknown>)
        : {};

    let result: Record<string, unknown> | null = null;
    if (toolName === "search_blog_posts") {
      const posts = await getPublishedPostSummaries({
        query: typeof args.query === "string" ? args.query : undefined,
        category: typeof args.category === "string" ? args.category : undefined,
        limit: Number(args.limit) || 5,
      });
      result = {
        count: posts.length,
        posts: posts.map((p) => ({
          title: p.title,
          slug: p.slug,
          url: `${SITE_URL}/blog/${p.slug}`,
          category: p.category || "General",
          author: p.author || "Admin",
          readTime: p.readTime || 5,
          excerpt: (p.excerpt || "").trim(),
          updatedAt: p.updatedAt,
        })),
      };
    } else {
      result = executeStaticTool(toolName, args);
    }

    if (!result) {
      return NextResponse.json(
        {
          jsonrpc: "2.0",
          id,
          error: { code: -32601, message: `Unknown tool: ${toolName}` },
        },
        { status: 404, headers: CORS_HEADERS }
      );
    }

    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
          structuredContent: result,
        },
      },
      { headers: CORS_HEADERS }
    );
  }

  if (method === "resources/list") {
    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id,
        result: {
          resources: [
            {
              uri: `${SITE_URL}/llms.txt`,
              name: "llms.txt",
              description: "Site overview and key URLs for AI agents.",
              mimeType: "text/plain",
            },
            {
              uri: `${SITE_URL}/llms-full.txt`,
              name: "llms-full.txt",
              description: "Full pricing, services, countries, FAQs, and blog posts.",
              mimeType: "text/plain",
            },
            {
              uri: `${SITE_URL}/index.md`,
              name: "Homepage Markdown",
              description: "Markdown version of the homepage.",
              mimeType: "text/markdown",
            },
          ],
        },
      },
      { headers: CORS_HEADERS }
    );
  }

  if (method === "prompts/list") {
    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id,
        result: {
          prompts: [
            {
              name: "estimate_assignment",
              description: "Get a price estimate and turnaround guide for a university assignment.",
              arguments: [
                { name: "assignmentType", description: "Essay, dissertation, programming, etc.", required: true },
                { name: "wordCount", description: "Approximate word count", required: true },
                { name: "deadline", description: "Turnaround deadline", required: true },
              ],
            },
          ],
        },
      },
      { headers: CORS_HEADERS }
    );
  }

  return NextResponse.json(
    { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${String(method)}` } },
    { status: 400, headers: CORS_HEADERS }
  );
}
