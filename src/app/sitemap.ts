import { MetadataRoute } from "next";
import { getPublishedPostSummaries } from "@/lib/posts";
import {
  CORE_PAGES,
  COUNTRIES_CATALOG,
  SERVICES_CATALOG,
  SITE_URL,
} from "@/lib/siteConfig";
import { isIndexableGuideSlug } from "@/lib/seoPolicy";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const posts = await getPublishedPostSummaries();

  const latestPostDate =
    posts.length > 0
      ? new Date(
          Math.max(...posts.map((p) => new Date(p.updatedAt).getTime()))
        )
      : now;

  // Ensure lastmod is always fresh (never stale)
  const freshBlogDate =
    latestPostDate.getTime() > now.getTime() - 1000 * 60 * 60 * 24 * 30
      ? latestPostDate
      : now;

  const coreRoutes: MetadataRoute.Sitemap = CORE_PAGES.map((page) => ({
    url: `${SITE_URL}${page.href === "/" ? "" : page.href}`,
    lastModified: page.href === "/blog" ? freshBlogDate : now,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES_CATALOG.map((service) => ({
    url: `${SITE_URL}${service.href}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const countryRoutes: MetadataRoute.Sitemap = COUNTRIES_CATALOG.map((country) => ({
    url: `${SITE_URL}${country.href}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const indexablePosts = posts.filter((post) => isIndexableGuideSlug(post.slug));

  const blogRoutes: MetadataRoute.Sitemap = indexablePosts.map((post) => {
    const updated = new Date(post.updatedAt);
    return {
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: Number.isNaN(updated.getTime()) ? now : updated,
      changeFrequency: "weekly",
      priority: 0.75,
    };
  });

  // Deduplicate by URL just in case
  const seen = new Set<string>();
  const all = [...coreRoutes, ...serviceRoutes, ...countryRoutes, ...blogRoutes];
  return all.filter((item) => {
    if (seen.has(item.url)) return false;
    seen.add(item.url);
    return true;
  });
}
