import { prisma } from "@/lib/prisma";
import {
  getAllPostsFromFiles,
  getPostBySlugFromFiles,
  getPublishedPostsFromFiles,
  type BlogPostFile,
} from "@/lib/blogContentStore";

export type PostSummary = {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  coverImage: string | null;
  category: string | null;
  author: string | null;
  readTime: number | null;
  createdAt: string;
  updatedAt: string;
  published: boolean;
  metaTitle?: string | null;
  metaDesc?: string | null;
  focusKw?: string | null;
};

export type UnifiedPost = BlogPostFile & {
  metaTitle?: string | null;
  metaDesc?: string | null;
  focusKw?: string | null;
};

const CACHE_TTL_MS = 60_000;

let summariesCache: { data: PostSummary[]; expiresAt: number } | null = null;
let fullPostsCache: { data: UnifiedPost[]; expiresAt: number } | null = null;

export function invalidatePostsCache() {
  summariesCache = null;
  fullPostsCache = null;
}

function toIso(value: Date | string | null | undefined): string {
  if (!value) return new Date().toISOString();
  if (value instanceof Date) return value.toISOString();
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
}

function stripContent(post: UnifiedPost): PostSummary {
  return {
    id: post.id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    coverImage: post.coverImage,
    category: post.category,
    author: post.author,
    readTime: post.readTime,
    createdAt: post.createdAt,
    updatedAt: post.updatedAt,
    published: post.published,
    metaTitle: post.metaTitle,
    metaDesc: post.metaDesc,
    focusKw: post.focusKw,
  };
}

/**
 * Fast metadata-only listing (skips large HTML/base64 `content` columns and caches for 60s).
 * Use this for `/`, `/blog`, `/sitemap.xml`, `/rss.xml`, `/llms.txt`, and `/api/posts`.
 */
export async function getPublishedPostSummaries(options?: {
  category?: string;
  query?: string;
  limit?: number;
}): Promise<PostSummary[]> {
  const now = Date.now();
  let all: PostSummary[];

  if (summariesCache && summariesCache.expiresAt > now) {
    all = summariesCache.data;
  } else {
    const bySlug = new Map<string, PostSummary>();

    // Prefer fast DB metadata query first (does NOT fetch `content` blob)
    let dbLoaded = false;
    try {
      const dbPosts = await prisma.post.findMany({
        where: { published: true },
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          title: true,
          slug: true,
          excerpt: true,
          coverImage: true,
          category: true,
          author: true,
          readTime: true,
          createdAt: true,
          updatedAt: true,
          published: true,
        },
      });
      dbLoaded = dbPosts.length > 0;
      for (const p of dbPosts) {
        bySlug.set(p.slug, {
          id: p.id,
          title: p.title,
          slug: p.slug,
          excerpt: p.excerpt ?? null,
          coverImage: p.coverImage ?? null,
          category: p.category ?? "General",
          author: p.author ?? "Admin",
          readTime: p.readTime ?? 5,
          createdAt: toIso(p.createdAt),
          updatedAt: toIso(p.updatedAt),
          published: p.published,
        });
      }
    } catch {
      // DB unavailable during cold start; fall back to JSON files.
    }

    // Only read multi-MB JSON files if DB had no posts (or fallback)
    if (!dbLoaded) {
      for (const post of getPublishedPostsFromFiles()) {
        if (!bySlug.has(post.slug)) {
          bySlug.set(post.slug, stripContent(post));
        }
      }
    }

    all = Array.from(bySlug.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    summariesCache = { data: all, expiresAt: now + CACHE_TTL_MS };
  }

  let posts = all;

  if (options?.category && options.category !== "All") {
    const cat = options.category.toLowerCase();
    posts = posts.filter((p) => (p.category || "General").toLowerCase() === cat);
  }

  if (options?.query && options.query.trim().length > 0) {
    const q = options.query.trim().toLowerCase();
    posts = posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        (p.excerpt || "").toLowerCase().includes(q) ||
        (p.category || "").toLowerCase().includes(q)
    );
  }

  if (options?.limit && options.limit > 0) {
    posts = posts.slice(0, options.limit);
  }

  return posts;
}

export async function getPublishedPosts(options?: {
  category?: string;
  query?: string;
  limit?: number;
}): Promise<UnifiedPost[]> {
  const now = Date.now();
  let all: UnifiedPost[];

  if (fullPostsCache && fullPostsCache.expiresAt > now) {
    all = fullPostsCache.data;
  } else {
    const bySlug = new Map<string, UnifiedPost>();

    for (const post of getPublishedPostsFromFiles()) {
      bySlug.set(post.slug, post);
    }

    try {
      const dbPosts = await prisma.post.findMany({
        where: { published: true },
        orderBy: { createdAt: "desc" },
      });
      for (const p of dbPosts) {
        const candidate: UnifiedPost = {
          id: p.id,
          title: p.title,
          slug: p.slug,
          excerpt: p.excerpt ?? null,
          coverImage: p.coverImage ?? null,
          category: p.category ?? "General",
          author: p.author ?? "Admin",
          readTime: p.readTime ?? 5,
          createdAt: toIso(p.createdAt),
          updatedAt: toIso(p.updatedAt),
          published: p.published,
          content: p.content,
          metaTitle: p.metaTitle ?? null,
          metaDesc: p.metaDesc ?? null,
          focusKw: p.focusKw ?? null,
        };
        const existing = bySlug.get(p.slug);
        if (
          !existing ||
          new Date(candidate.updatedAt).getTime() >= new Date(existing.updatedAt).getTime()
        ) {
          bySlug.set(p.slug, candidate);
        }
      }
    } catch {
      // DB unavailable during static build or cold start
    }

    all = Array.from(bySlug.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    fullPostsCache = { data: all, expiresAt: now + CACHE_TTL_MS };
  }

  let posts = all;

  if (options?.category && options.category !== "All") {
    const cat = options.category.toLowerCase();
    posts = posts.filter((p) => (p.category || "General").toLowerCase() === cat);
  }

  if (options?.query && options.query.trim().length > 0) {
    const q = options.query.trim().toLowerCase();
    posts = posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        (p.excerpt || "").toLowerCase().includes(q) ||
        (p.category || "").toLowerCase().includes(q) ||
        stripHtml(p.content).toLowerCase().includes(q)
    );
  }

  if (options?.limit && options.limit > 0) {
    posts = posts.slice(0, options.limit);
  }

  return posts;
}

export async function getAllPostsAdmin(): Promise<UnifiedPost[]> {
  const bySlug = new Map<string, UnifiedPost>();

  for (const post of getAllPostsFromFiles()) {
    bySlug.set(post.slug, post);
  }

  try {
    const dbPosts = await prisma.post.findMany({
      orderBy: { createdAt: "desc" },
    });
    for (const p of dbPosts) {
      bySlug.set(p.slug, {
        id: p.id,
        title: p.title,
        slug: p.slug,
        excerpt: p.excerpt ?? null,
        coverImage: p.coverImage ?? null,
        category: p.category ?? "General",
        author: p.author ?? "Admin",
        readTime: p.readTime ?? 5,
        createdAt: toIso(p.createdAt),
        updatedAt: toIso(p.updatedAt),
        published: p.published,
        content: p.content,
        metaTitle: p.metaTitle ?? null,
        metaDesc: p.metaDesc ?? null,
        focusKw: p.focusKw ?? null,
      });
    }
  } catch {
    // Ignore DB errors
  }

  return Array.from(bySlug.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getPublishedPostBySlug(slug: string): Promise<UnifiedPost | null> {
  try {
    const p = await prisma.post.findUnique({
      where: { slug, published: true },
    });
    if (p) {
      return {
        id: p.id,
        title: p.title,
        slug: p.slug,
        excerpt: p.excerpt ?? null,
        coverImage: p.coverImage ?? null,
        category: p.category ?? "General",
        author: p.author ?? "Admin",
        readTime: p.readTime ?? 5,
        createdAt: toIso(p.createdAt),
        updatedAt: toIso(p.updatedAt),
        published: p.published,
        content: p.content,
        metaTitle: p.metaTitle ?? null,
        metaDesc: p.metaDesc ?? null,
        focusKw: p.focusKw ?? null,
      };
    }
  } catch {
    // Fall back to file store
  }

  const filePost = getPostBySlugFromFiles(slug);
  if (filePost && filePost.published) return filePost;
  return null;
}

export function stripHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<img[^>]*>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function htmlToMarkdown(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<img[^>]*data:image[^>]*>/gi, "")
    .replace(/<img[^>]*alt=["']([^"']*)["'][^>]*src=["']([^"']+)["'][^>]*>/gi, "![$1]($2)")
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, "\n# $1\n")
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, "\n## $1\n")
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, "\n### $1\n")
    .replace(/<h4[^>]*>([\s\S]*?)<\/h4>/gi, "\n#### $1\n")
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, "\n- $1")
    .replace(/<\/?(ul|ol)[^>]*>/gi, "\n")
    .replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, "\n> $1\n")
    .replace(/<a[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, "[$2]($1)")
    .replace(/<(strong|b)[^>]*>([\s\S]*?)<\/\1>/gi, "**$2**")
    .replace(/<(em|i)[^>]*>([\s\S]*?)<\/\1>/gi, "*$2*")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
