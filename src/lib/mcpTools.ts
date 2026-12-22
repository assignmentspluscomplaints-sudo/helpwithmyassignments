import {
  COUNTRIES_CATALOG,
  HOMEPAGE_FAQS,
  SERVICES_CATALOG,
  SITE,
  SITE_URL,
  calculateAssignmentQuote,
} from "@/lib/siteConfig";

export interface McpToolDefinition {
  name: string;
  description: string;
  inputSchema: {
    type: "object";
    properties: Record<string, unknown>;
    required?: string[];
  };
}

export const MCP_SERVER_INFO = {
  name: "helpwithmyassignments-mcp",
  title: "Help With My Assignments MCP Server",
  version: "1.0.0",
  description:
    "Official MCP & WebMCP tool server for Help With My Assignments — calculate instant assignment quotes, browse academic services and country pages, read FAQs, and search SEO study guides.",
};

export const MCP_TOOL_DEFINITIONS: McpToolDefinition[] = [
  {
    name: "calculate_assignment_price",
    description:
      "Calculate an instant assignment writing price estimate in AUD, NZD, GBP, USD, or CAD based on assignment type, academic level, word count, deadline, and optional referral discount.",
    inputSchema: {
      type: "object",
      properties: {
        assignmentType: {
          type: "string",
          enum: [
            "essay",
            "research",
            "dissertation",
            "case_study",
            "programming",
            "thesis",
            "coursework",
            "lab_report",
            "nursing",
            "law",
            "mba",
            "engineering",
            "ppt_presentation",
          ],
          description: "Type of assignment. For ppt_presentation, wordCount is treated as slide count (base rate: ₹120 INR per slide).",
        },
        academicLevel: {
          type: "string",
          enum: ["high_school", "undergraduate", "masters", "phd"],
          description: "Academic level of the assignment.",
        },
        wordCount: {
          type: "number",
          minimum: 1,
          maximum: 50000,
          description: "Word count (min 250) or slide count (min 1) for ppt_presentation.",
        },
        deadline: {
          type: "string",
          enum: ["24_hours", "48_hours", "3_days", "5_days", "7_days", "14_days", "21_days"],
          description: "Requested turnaround deadline.",
        },
        currency: {
          type: "string",
          enum: ["AUD", "NZD", "GBP", "USD", "CAD", "INR"],
          default: "AUD",
          description: "Output currency code.",
        },
        referralDiscount: {
          type: "boolean",
          default: false,
          description: "Apply an extra 5% referral discount.",
        },
      },
      required: ["assignmentType", "academicLevel", "wordCount", "deadline"],
    },
  },
  {
    name: "list_services",
    description:
      "List all academic writing services offered by Help With My Assignments, including descriptions, categories, starting prices in AUD per 1,000 words, and page URLs.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          description: "Optional category filter (e.g., Core, Subject, Postgraduate, Research, Editing, Urgent).",
        },
      },
    },
  },
  {
    name: "list_countries",
    description:
      "List all supported countries/regions with local referencing styles, covered cities, currencies, and dedicated landing page URLs.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "search_blog_posts",
    description:
      "Search published blog articles, study guides, and academic writing tips on Help With My Assignments.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Keyword search query.",
        },
        category: {
          type: "string",
          description: "Optional blog category filter.",
        },
        limit: {
          type: "number",
          minimum: 1,
          maximum: 20,
          default: 5,
          description: "Maximum number of posts to return.",
        },
      },
    },
  },
  {
    name: "get_faq_answers",
    description:
      "Retrieve official frequently asked questions and answers covering ethics, turnaround times, confidentiality, revisions, refunds, and university levels.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Optional topic keyword to filter FAQs.",
        },
      },
    },
  },
  {
    name: "get_contact_info",
    description:
      "Return official contact email addresses, phone number, support availability, and direct order/submission URL.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];

export function buildMcpServerCard() {
  return {
    $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.json",
    serverInfo: {
      name: MCP_SERVER_INFO.name,
      title: MCP_SERVER_INFO.title,
      version: MCP_SERVER_INFO.version,
      description: MCP_SERVER_INFO.description,
    },
    protocolVersion: "2025-03-26",
    endpoint: `${SITE_URL}/api/mcp`,
    transport: {
      type: "streamable-http",
      url: `${SITE_URL}/api/mcp`,
    },
    authentication: {
      required: false,
      type: "none",
    },
    capabilities: {
      tools: { listChanged: false },
      resources: { subscribe: false, listChanged: false },
      prompts: { listChanged: false },
    },
    tools: MCP_TOOL_DEFINITIONS,
    resources: [
      {
        uri: `${SITE_URL}/llms.txt`,
        name: "llms.txt",
        description: "Concise Markdown summary of Help With My Assignments for AI agents.",
        mimeType: "text/plain",
      },
      {
        uri: `${SITE_URL}/llms-full.txt`,
        name: "llms-full.txt",
        description: "Comprehensive pricing, services, countries, FAQs, and blog guide.",
        mimeType: "text/plain",
      },
      {
        uri: `${SITE_URL}/index.md`,
        name: "Homepage Markdown",
        description: "Markdown representation of the homepage.",
        mimeType: "text/markdown",
      },
      {
        uri: `${SITE_URL}/sitemap.xml`,
        name: "XML Sitemap",
        description: "Dynamic sitemap covering all pages and blog posts.",
        mimeType: "application/xml",
      },
    ],
    documentationUrl: `${SITE_URL}/llms.txt`,
    websiteUrl: SITE_URL,
    contact: {
      email: SITE.email,
      supportUrl: `${SITE_URL}/contact`,
    },
  };
}

export function executeStaticTool(
  name: string,
  args: Record<string, unknown> = {}
): Record<string, unknown> | null {
  switch (name) {
    case "calculate_assignment_price":
      return calculateAssignmentQuote({
        assignmentType: String(args.assignmentType || "essay"),
        academicLevel: String(args.academicLevel || "undergraduate"),
        wordCount: Number(args.wordCount || 1000),
        deadline: String(args.deadline || "14_days"),
        currency: String(args.currency || "AUD"),
        referralDiscount: Boolean(args.referralDiscount),
      });

    case "list_services": {
      const category = typeof args.category === "string" ? args.category.trim().toLowerCase() : "";
      const filtered = category
        ? SERVICES_CATALOG.filter((s) => s.category.toLowerCase() === category)
        : SERVICES_CATALOG;
      return {
        count: filtered.length,
        currency: "AUD (per 1,000 words starting rate)",
        services: filtered.map((s) => ({
          ...s,
          url: `${SITE_URL}${s.href}`,
        })),
      };
    }

    case "list_countries":
      return {
        count: COUNTRIES_CATALOG.length,
        countries: COUNTRIES_CATALOG.map((c) => ({
          ...c,
          url: `${SITE_URL}${c.href}`,
        })),
      };

    case "get_faq_answers": {
      const q = typeof args.query === "string" ? args.query.trim().toLowerCase() : "";
      const faqs = q
        ? HOMEPAGE_FAQS.filter(
            (f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)
          )
        : HOMEPAGE_FAQS;
      return {
        count: faqs.length,
        faqs: faqs.map((f) => ({ question: f.q, answer: f.a })),
      };
    }

    case "get_contact_info":
      return {
        name: SITE.name,
        website: SITE_URL,
        email: SITE.email,
        supportEmail: SITE.supportEmail,
        phone: SITE.phone,
        availability: "24/7 (365 days a year)",
        orderUrl: `${SITE_URL}/contact`,
        pricingUrl: `${SITE_URL}/pricing`,
        blogUrl: `${SITE_URL}/blog`,
      };

    default:
      return null;
  }
}
