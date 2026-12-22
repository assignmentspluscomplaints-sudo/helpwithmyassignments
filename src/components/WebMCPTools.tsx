"use client";

import { useEffect } from "react";
import { MCP_TOOL_DEFINITIONS, executeStaticTool } from "@/lib/mcpTools";
import type { WebMCPToolRegistration } from "@/types/webmcp";

function buildTools(): WebMCPToolRegistration[] {
  return MCP_TOOL_DEFINITIONS.map((def) => ({
    name: def.name,
    description: def.description,
    inputSchema: def.inputSchema,
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
    execute: async (input: Record<string, unknown>) => {
      if (def.name === "search_blog_posts") {
        const params = new URLSearchParams();
        if (typeof input?.query === "string" && input.query.trim()) {
          params.set("q", input.query.trim());
        }
        if (typeof input?.category === "string" && input.category.trim()) {
          params.set("category", input.category.trim());
        }
        params.set("take", String(Number(input?.limit) || 5));
        const res = await fetch(`/api/posts?${params.toString()}`);
        if (!res.ok) return { error: "Failed to search blog posts", posts: [] };
        return res.json();
      }
      return executeStaticTool(def.name, input || {}) ?? { error: "Tool not found" };
    },
  }));
}

export default function WebMCPTools() {
  useEffect(() => {
    if (typeof window === "undefined" || typeof navigator === "undefined") return;

    const tools = buildTools();
    const mc = navigator.modelContext;
    if (!mc) return;

    try {
      if (typeof mc.registerTool === "function") {
        for (const tool of tools) {
          Promise.resolve(mc.registerTool(tool)).catch(() => {});
        }
      } else if (typeof mc.provideContext === "function") {
        Promise.resolve(mc.provideContext({ tools })).catch(() => {});
      }
    } catch {
      // Ignore if host browser rejects duplicate registration
    }

    return () => {
      if (typeof mc.unregisterTool === "function") {
        for (const tool of tools) {
          Promise.resolve(mc.unregisterTool(tool.name)).catch(() => {});
        }
      }
    };
  }, []);

  return null;
}
