import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminFromCookie } from "@/lib/auth";
import { upsertPostFile } from "@/lib/blogContentStore";
import { invalidatePostsCache } from "@/lib/posts";
import { marked } from "marked";

export async function POST(req: NextRequest) {
  const session = await getAdminFromCookie();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const slug =
      typeof body.slug === "string" && body.slug.trim()
        ? body.slug.trim()
        : title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");

    if (!title || !slug) {
      return NextResponse.json(
        { error: "Title and slug are required" },
        { status: 400 }
      );
    }

    const contentHtml = body.content ? await marked(String(body.content)) : "";
    const excerpt =
      typeof body.excerpt === "string" && body.excerpt.trim()
        ? body.excerpt.trim()
        : title;
    const category =
      typeof body.category === "string" && body.category.trim()
        ? body.category.trim()
        : "General";
    const author =
      typeof body.author === "string" && body.author.trim()
        ? body.author.trim()
        : "Admin";
    const readTime = Number.isFinite(Number(body.readTime)) && Number(body.readTime) > 0
      ? Math.round(Number(body.readTime))
      : 5;

    const post = await prisma.post.create({
      data: {
        title,
        slug,
        excerpt,
        content: contentHtml,
        published: Boolean(body.published),
        author,
        category,
        readTime,
        coverImage: body.coverImage || null,
        metaTitle: body.metaTitle || null,
        metaDesc: body.metaDesc || null,
        focusKw: body.focusKw || null,
      },
    });

    try {
      upsertPostFile({
        id: post.id,
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        coverImage: post.coverImage,
        category: post.category,
        author: post.author,
        readTime: post.readTime,
        published: post.published,
        createdAt: post.createdAt,
        updatedAt: post.updatedAt,
        content: post.content,
      });
    } catch {
      // Non-fatal
    }

    invalidatePostsCache();
    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    console.error("Admin create post error:", error);
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 });
  }
}
