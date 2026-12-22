import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminFromCookie } from "@/lib/auth";
import { deletePostFileBySlug, upsertPostFile } from "@/lib/blogContentStore";
import { invalidatePostsCache } from "@/lib/posts";

interface RouteParams {
  params: Promise<{ id: string }>;
}

// GET /api/posts/[id]
export async function GET(_: NextRequest, { params }: RouteParams) {
  try {
    const { id: rawId } = await params;
    const id = parseInt(rawId, 10);
    if (!Number.isFinite(id)) {
      return NextResponse.json({ error: "Invalid post ID" }, { status: 400 });
    }
    const post = await prisma.post.findUnique({ where: { id } });
    if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
    if (!post.published) {
      const session = await getAdminFromCookie();
      if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }
    invalidatePostsCache();
    return NextResponse.json({ post });
  } catch {
    return NextResponse.json({ error: "Failed to fetch post" }, { status: 500 });
  }
}

// PUT /api/posts/[id]
export async function PUT(request: NextRequest, { params }: RouteParams) {
  const session = await getAdminFromCookie();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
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

    const { id: rawId } = await params;
    const id = parseInt(rawId, 10);
    if (!Number.isFinite(id)) {
      return NextResponse.json({ error: "Invalid post ID" }, { status: 400 });
    }

    const oldPost = await prisma.post.findUnique({ where: { id } });
    if (!oldPost) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    const post = await prisma.post.update({
      where: { id },
      data: {
        ...(title !== undefined && title !== "" && { title: String(title) }),
        ...(slug !== undefined && slug !== "" && { slug: String(slug) }),
        ...(excerpt !== undefined && excerpt !== "" && { excerpt: String(excerpt) }),
        ...(content !== undefined && content !== "" && { content: String(content) }),
        ...(coverImage !== undefined && { coverImage: coverImage || null }),
        ...(published !== undefined && { published: Boolean(published) }),
        ...(category !== undefined && category !== "" && { category: String(category) }),
        ...(readTime !== undefined &&
          Number.isFinite(Number(readTime)) &&
          Number(readTime) > 0 && { readTime: Math.round(Number(readTime)) }),
        ...(author !== undefined && author !== "" && { author: String(author) }),
        ...(metaTitle !== undefined && { metaTitle: metaTitle || null }),
        ...(metaDesc !== undefined && { metaDesc: metaDesc || null }),
        ...(focusKw !== undefined && { focusKw: focusKw || null }),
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

      if (oldPost.slug && oldPost.slug !== post.slug) {
        deletePostFileBySlug(oldPost.slug);
      }
    } catch {
      // Non-fatal
    }

    invalidatePostsCache();
    return NextResponse.json({ post });
  } catch {
    return NextResponse.json({ error: "Failed to update post" }, { status: 500 });
  }
}

// DELETE /api/posts/[id]
export async function DELETE(_: NextRequest, { params }: RouteParams) {
  const session = await getAdminFromCookie();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id: rawId } = await params;
    const id = parseInt(rawId, 10);
    if (!Number.isFinite(id)) {
      return NextResponse.json({ error: "Invalid post ID" }, { status: 400 });
    }
    const oldPost = await prisma.post.findUnique({ where: { id } });
    await prisma.post.delete({ where: { id } });

    try {
      if (oldPost?.slug) deletePostFileBySlug(oldPost.slug);
    } catch {
      // Non-fatal
    }
    invalidatePostsCache();
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete post" }, { status: 500 });
  }
}
