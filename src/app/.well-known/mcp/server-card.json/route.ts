import { NextResponse } from "next/server";
import { buildMcpServerCard } from "@/lib/mcpTools";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(buildMcpServerCard(), {
    status: 200,
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
