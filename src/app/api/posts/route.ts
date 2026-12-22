import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminFromCookie } from "@/lib/auth";
import { upsertPostFile } from "@/lib/blogContentStore";
import { getAllPostsAdmin, getPublishedPostSummaries, invalidatePostsCache } from "@/lib/posts";

// GET /api/posts — public listing (or admin listing with ?admin=true)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const admin = searchParams.get("admin") === "true";
    const category = searchParams.get("category") || undefined;
    const query = searchParams.get("q") || undefined;
    const takeRaw = parseInt(searchParams.get("take") || "50", 10);
    const take = Number.isFinite(takeRaw) ? Math.min(Math.max(takeRaw, 1), 100) : 50;

    if (admin) {
      const session = await getAdminFromCookie();
      if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      const posts = await getAllPostsAdmin();
      return NextResponse.json({ posts: posts.slice(0, take) });
    }

    const posts = await getPublishedPostSummaries({ category, query, limit: take });
    return NextResponse.json({ posts });
  } catch {
    return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 });
  }
}

// POST /api/posts — create (admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await getAdminFromCookie();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const {
      title,
      slug,
      excerpt,
      content,
      coverImage,
      published,
      category,
      readTime,
      author,
      metaTitle,
      metaDesc,
      focusKw,
    } = body;

    if (!title || !excerpt || !content) {
      return NextResponse.json(
        { error: "Title, excerpt, and content are required" },
        { status: 400 }
      );
    }

    const finalSlug =
      (typeof slug === "string" && slug.trim()) ||
      String(title)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const parsedReadTime =
      Number.isFinite(Number(readTime)) && Number(readTime) > 0
        ? Math.round(Number(readTime))
        : 5;

    const post = await prisma.post.create({
      data: {
        title: String(title).trim(),
        slug: finalSlug,
        excerpt: String(excerpt).trim(),
        content: String(content),
        coverImage: coverImage || null,
        published: Boolean(published),
        category: category || "General",
        readTime: parsedReadTime,
        author: author || "Admin",
        metaTitle: metaTitle || null,
        metaDesc: metaDesc || null,
        focusKw: focusKw || null,
      },
    });

    try {
      upsertPostFile({
        id: post.id,
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt ?? null,
        coverImage: post.coverImage ?? null,
        category: post.category ?? null,
        author: post.author ?? null,
        readTime: post.readTime ?? null,
        published: post.published,
        createdAt: post.createdAt,
        updatedAt: post.updatedAt,
        content: post.content,
      });
    } catch {
      // Non-fatal: DB write already succeeded.
    }

    invalidatePostsCache();
    return NextResponse.json({ post }, { status: 201 });
  } catch (error: unknown) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      (error as Record<string, unknown>).code === "P2002"
    ) {
      return NextResponse.json({ error: "Slug already exists" }, { status: 409 });
    }
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 });
  }
}
