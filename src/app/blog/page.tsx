import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogCard from "@/components/BlogCard";
import { getPublishedPostSummaries } from "@/lib/posts";
import { SITE, SITE_URL } from "@/lib/siteConfig";
import { isIndexableGuideSlug } from "@/lib/seoPolicy";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog | Academic Tips, Study Guides & Assignment Help",
  description:
    "Expert articles on assignment writing, study strategies, academic success tips, and subject-specific guides. Free resources for students worldwide.",
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: `Blog | ${SITE.shortName}`,
    url: `${SITE_URL}/blog`,
    type: "website",
  },
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const category = sp?.category || "All";
  const query = sp?.q?.trim() || "";

  const allPosts = await getPublishedPostSummaries();
  const categories = [
    "All",
    ...Array.from(
      new Set(allPosts.map((p) => p.category || "General").filter(Boolean))
    ),
  ];

  const posts = await getPublishedPostSummaries({ category, query });
  const featuredGuides = posts.filter((p) => isIndexableGuideSlug(p.slug));
  const archivePosts = posts.filter((p) => !isIndexableGuideSlug(p.slug));

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/blog#webpage`,
        url: `${SITE_URL}/blog`,
        name: `Study Guides & Blog | ${SITE.name}`,
        description:
          "Practical study guides on AGLC4, APA 7th, Australian law essays, nursing structure, MBA case studies, academic integrity, and draft revision.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/blog#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Study Guides & Blog", item: `${SITE_URL}/blog` },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/blog#guides`,
        name: "Featured Study Guides",
        itemListElement: featuredGuides.map((post, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE_URL}/blog/${post.slug}`,
          name: post.title,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="blog-hero">
          <div
            style={{
              position: "absolute",
              top: "-100px",
              right: "10%",
              width: "400px",
              height: "400px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(180,255,80,0.06), transparent 70%)",
              filter: "blur(60px)",
              pointerEvents: "none",
            }}
          />
          <div className="container" style={{ position: "relative", zIndex: 1 }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                maxWidth: "680px",
              }}
            >
              <span className="badge">Knowledge Hub</span>
              <h1
                style={{
                  fontSize: "clamp(2rem, 4vw, 3.5rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.025em",
                  lineHeight: 1.1,
                }}
              >
                Academic Insights &{" "}
                <span className="text-gradient">Study Resources</span>
              </h1>
              <p style={{ color: "var(--muted)", fontSize: "1.05rem", lineHeight: 1.7 }}>
                Free guides, tips, and strategies from expert academics to help
                you write better, study smarter, and achieve more.
              </p>

              {/* Search form (matches WebSite SearchAction schema) */}
              <form
                action="/blog"
                method="GET"
                role="search"
                style={{
                  display: "flex",
                  gap: "10px",
                  marginTop: "8px",
                  maxWidth: "480px",
                }}
              >
                {category !== "All" && (
                  <input type="hidden" name="category" value={category} />
                )}
                <input
                  type="search"
                  name="q"
                  defaultValue={query}
                  placeholder="Search study guides & SEO articles..."
                  aria-label="Search blog articles"
                  className="form-input"
                  style={{ flex: 1 }}
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  Search
                </button>
              </form>
            </div>
          </div>
        </section>

        <div className="container" style={{ paddingTop: "60px", paddingBottom: "100px" }}>
          {/* Category filters */}
          <div className="blog-filter">
            {categories.map((cat) => (
              <Link
                key={cat}
                href={cat === "All" ? "/blog" : `/blog?category=${encodeURIComponent(cat)}`}
                className={`filter-btn ${category === cat ? "active" : ""}`}
              >
                {cat}
              </Link>
            ))}
          </div>

          {query && (
            <p style={{ color: "var(--muted)", marginBottom: "24px", fontSize: "0.95rem" }}>
              Showing {posts.length} result{posts.length === 1 ? "" : "s"} for{" "}
              <strong style={{ color: "var(--white)" }}>&ldquo;{query}&rdquo;</strong>{" "}
              ·{" "}
              <Link href="/blog" style={{ color: "var(--lime)" }}>
                Clear search
              </Link>
            </p>
          )}

          {/* Featured Study Guides + Assessment Brief Archive */}
          {posts.length > 0 ? (
            <>
              {featuredGuides.length > 0 && (
                <section aria-labelledby="featured-guides-heading" style={{ marginBottom: "56px" }}>
                  <h2
                    id="featured-guides-heading"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.65rem",
                      marginBottom: "8px",
                    }}
                  >
                    Featured Study &amp; Referencing Guides
                  </h2>
                  <p style={{ color: "var(--muted)", marginBottom: "24px", fontSize: "0.95rem" }}>
                    Original guides covering AGLC4, APA 7th, Australian law essays, nursing structure, MBA case studies, academic integrity, and draft revision.
                  </p>
                  <div className="grid-3">
                    {featuredGuides.map((post) => (
                      <BlogCard key={`${post.slug}-${post.id}`} {...post} />
                    ))}
                  </div>
                </section>
              )}

              {archivePosts.length > 0 && (
                <section
                  aria-labelledby="archive-posts-heading"
                  style={{
                    paddingTop: featuredGuides.length > 0 ? "40px" : 0,
                    borderTop: featuredGuides.length > 0 ? "1px solid var(--border)" : "none",
                  }}
                >
                  <h2
                    id="archive-posts-heading"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.4rem",
                      marginBottom: "8px",
                    }}
                  >
                    Unit &amp; Assessment Brief Archive
                  </h2>
                  <p style={{ color: "var(--muted)", marginBottom: "24px", fontSize: "0.9rem" }}>
                    Historical course-brief summaries retained for student reference.
                  </p>
                  <div className="grid-3">
                    {archivePosts.map((post) => (
                      <BlogCard key={`${post.slug}-${post.id}`} {...post} />
                    ))}
                  </div>
                </section>
              )}
            </>
          ) : (
            <div
              style={{
                textAlign: "center",
                padding: "80px 20px",
                color: "var(--muted)",
              }}
            >
              <div style={{ fontSize: "3rem", marginBottom: "16px" }}>📝</div>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  marginBottom: "8px",
                  color: "var(--white)",
                }}
              >
                {query ? "No matching posts found" : "No posts yet"}
              </h2>
              <p style={{ marginBottom: "24px" }}>
                {query
                  ? "Try a different keyword or browse all categories."
                  : "Check back soon — we're publishing new content weekly."}
              </p>
              <Link href="/admin/create" className="btn btn-primary">
                Add New Post (Admin)
              </Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
