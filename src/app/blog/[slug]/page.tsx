import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  getPublishedPostBySlug,
  getPublishedPosts,
  stripHtml,
} from "@/lib/posts";
import { SITE, SITE_URL } from "@/lib/siteConfig";
import { isIndexableGuideSlug, RELATED_GUIDE_MAP } from "@/lib/seoPolicy";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) return {};

  const title = post.metaTitle || `${post.title} | ${SITE.shortName}`;
  const description = post.metaDesc || post.excerpt || SITE.description;
  const canonical = `${SITE_URL}/blog/${post.slug}`;
  const imageUrl = post.coverImage
    ? post.coverImage.startsWith("http")
      ? post.coverImage
      : `${SITE_URL}${post.coverImage}`
    : SITE.imageUrl;

  const isGuide = isIndexableGuideSlug(post.slug);

  return {
    title,
    description,
    keywords: post.focusKw ? [post.focusKw, post.category || "Academic Support"] : undefined,
    alternates: { canonical },
    robots: isGuide
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "article",
      publishedTime: new Date(post.createdAt).toISOString(),
      modifiedTime: new Date(post.updatedAt).toISOString(),
      authors: [post.author || SITE.name],
      section: post.category || "General",
      images: [{ url: imageUrl, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

function getContextualLinks(category: string) {
  const c = category.toLowerCase();
  if (c.includes("law") || c.includes("aglc") || c.includes("legal")) {
    return {
      serviceHref: "/law-assignment-writing-service",
      serviceLabel: "Law Assignment & Legal Study Support",
      auHref: "/countries/au/law-study-support",
      auLabel: "Law Study Support Australia (IRAC & AGLC4)",
    };
  }
  if (c.includes("nurs") || c.includes("health") || c.includes("med")) {
    return {
      serviceHref: "/nursing-assignment-writing-service",
      serviceLabel: "Nursing Assignment & Clinical Study Support",
      auHref: "/countries/au/nursing-study-support",
      auLabel: "Nursing Study Support Australia (APA 7th)",
    };
  }
  if (c.includes("mba") || c.includes("business") || c.includes("manage") || c.includes("market")) {
    return {
      serviceHref: "/mba-assignment-writing-service",
      serviceLabel: "MBA & Business Study Support",
      auHref: "/countries/au/tutoring",
      auLabel: "1-on-1 Online Tutoring Australia",
    };
  }
  if (c.includes("finance") || c.includes("account")) {
    return {
      serviceHref: "/finance-assignment-writing-service",
      serviceLabel: "Finance & Accounting Study Support",
      auHref: "/countries/au/tutoring",
      auLabel: "Online Tutoring Australia",
    };
  }
  if (c.includes("program") || c.includes("code") || c.includes("tech") || c.includes("data") || c.includes("cyber") || c.includes("ai")) {
    return {
      serviceHref: "/programming-assignment-writing-service",
      serviceLabel: "Programming & CS Study Support",
      auHref: "/countries/au/tutoring",
      auLabel: "Online Tutoring Australia",
    };
  }
  if (c.includes("referenc") || c.includes("cit")) {
    return {
      serviceHref: "/editing-essay",
      serviceLabel: "Essay Editing & Referencing Checks",
      auHref: "/countries/au/referencing-help",
      auLabel: "AGLC4 & APA 7th Referencing Help Australia",
    };
  }
  if (c.includes("research")) {
    return {
      serviceHref: "/research-paper-writing-service",
      serviceLabel: "Research Paper & Literature Review Support",
      auHref: "/countries/au/essay-feedback",
      auLabel: "Essay Draft Feedback Australia",
    };
  }
  return {
    serviceHref: "/assignment-writing-service",
    serviceLabel: "Assignment Writing & Study Support Hub",
    auHref: "/countries/au",
    auLabel: "Ethical Academic Support Australia",
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) notFound();

  const categoryLabel = post.category || "General";
  const allPosts = await getPublishedPosts();
  const related = allPosts
    .filter((p) => p.slug !== post.slug && isIndexableGuideSlug(p.slug))
    .slice(0, 3);

  const displayRelated =
    related.length > 0
      ? related
      : allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const mappedRelatedGuide = RELATED_GUIDE_MAP[post.slug];

  const date = new Date(post.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const plainText = stripHtml(post.content);
  const wordCount = plainText ? plainText.split(/\s+/).length : 0;
  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const coverUrl = post.coverImage
    ? post.coverImage.startsWith("http")
      ? post.coverImage
      : `${SITE_URL}${post.coverImage}`
    : SITE.imageUrl;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["BlogPosting", "Article"],
        "@id": `${postUrl}#article`,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": postUrl,
        },
        headline: post.title,
        description: post.metaDesc || post.excerpt || "",
        articleSection: categoryLabel,
        wordCount,
        author: {
          "@type": "Person",
          name: post.author ?? SITE.name,
        },
        datePublished: new Date(post.createdAt).toISOString(),
        dateModified: new Date(post.updatedAt).toISOString(),
        image: [coverUrl],
        keywords: post.focusKw || categoryLabel,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${postUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${SITE_URL}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: postUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        {/* Article hero */}
        <header className="article-hero">
          <div className="container">
            <div style={{ maxWidth: "800px", margin: "0 auto" }}>
              {/* Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "24px",
                  fontSize: "0.85rem",
                  color: "var(--muted2)",
                }}
              >
                <Link href="/" style={{ color: "var(--muted2)" }}>
                  Home
                </Link>
                <span>›</span>
                <Link href="/blog" style={{ color: "var(--muted2)" }}>
                  Blog
                </Link>
                <span>›</span>
                <span style={{ color: "var(--muted)" }}>{categoryLabel}</span>
              </nav>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "20px",
                }}
              >
                <span className="badge">{categoryLabel}</span>
                <span style={{ color: "var(--muted2)", fontSize: "0.85rem" }}>
                  {post.readTime ?? 5} min read
                </span>
              </div>

              <h1
                style={{
                  fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.025em",
                  lineHeight: 1.15,
                  marginBottom: "20px",
                }}
              >
                {post.title}
              </h1>

              {post.excerpt && (
                <p
                  style={{
                    fontSize: "1.1rem",
                    color: "var(--muted)",
                    lineHeight: 1.7,
                    marginBottom: "28px",
                  }}
                >
                  {post.excerpt}
                </p>
              )}

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  paddingTop: "20px",
                  borderTop: "1px solid var(--border)",
                  fontSize: "0.875rem",
                  color: "var(--muted2)",
                }}
              >
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    background:
                      "linear-gradient(135deg, var(--lime), var(--cyan))",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    fontSize: "0.8rem",
                    color: "#000",
                    flexShrink: 0,
                  }}
                >
                  {(post.author || "A").charAt(0).toUpperCase()}
                </div>
                <div>
                  <span style={{ color: "var(--white)", fontWeight: 600 }}>
                    {post.author ?? "Admin"}
                  </span>
                  <span style={{ margin: "0 8px" }}>·</span>
                  <span>{date}</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Cover image */}
        {post.coverImage && (
          <div
            style={{
              width: "100%",
              maxWidth: "900px",
              margin: "0 auto",
              aspectRatio: "16/7",
              position: "relative",
              borderRadius: "16px",
              overflow: "hidden",
              marginTop: "-20px",
            }}
          >
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              style={{ objectFit: "cover" }}
              priority
            />
          </div>
        )}

        {/* Article content */}
        {!isIndexableGuideSlug(post.slug) && (
          <div className="container" style={{ maxWidth: "800px", margin: "24px auto 0" }}>
            <div
              style={{
                padding: "16px 20px",
                borderRadius: "var(--radius)",
                background: "rgba(99,91,255,0.06)",
                border: "1px solid rgba(99,91,255,0.22)",
                fontSize: "0.9rem",
                lineHeight: 1.6,
              }}
            >
              <strong>Archived Unit-Brief Reference:</strong> Looking for complete, practical guidance instead? Read our consolidated guides:{" "}
              <Link href="/blog/aglc-referencing-guide" style={{ color: "var(--indigo)", fontWeight: 600 }}>AGLC4 Guide</Link>,{" "}
              <Link href="/blog/how-to-write-a-law-essay-in-australia" style={{ color: "var(--indigo)", fontWeight: 600 }}>Australian Law Essay Guide</Link>,{" "}
              <Link href="/blog/how-to-structure-a-nursing-assignment" style={{ color: "var(--indigo)", fontWeight: 600 }}>Nursing Structure Guide</Link>,{" "}
              <Link href="/blog/how-to-improve-an-assignment-draft" style={{ color: "var(--indigo)", fontWeight: 600 }}>Draft Revision Checklist</Link>, or{" "}
              <Link href="/blog/academic-integrity-guide-australian-universities" style={{ color: "var(--indigo)", fontWeight: 600 }}>Australian Academic Integrity Guide</Link>.
            </div>
          </div>
        )}
        <article className="article-content">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </article>

        {/* Contextual Service & Country Internal Links */}
        {(() => {
          const ctx = getContextualLinks(categoryLabel);
          return (
            <section style={{ padding: "0 0 48px" }} aria-label="Related academic support">
              <div className="container" style={{ maxWidth: "800px", margin: "0 auto" }}>
                <div
                  style={{
                    padding: "24px 28px",
                    borderRadius: "var(--radius-lg)",
                    background: "var(--bg2)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <h2
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.25rem",
                      marginBottom: "8px",
                    }}
                  >
                    Need Ethical Feedback on This Topic?
                  </h2>
                  <p style={{ fontSize: "0.92rem", color: "var(--muted)", marginBottom: "16px", lineHeight: 1.65 }}>
                    Explore our subject coaching, draft feedback, proofreading, and referencing support designed to keep authorship in your hands.
                  </p>
                  <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                    <Link href={ctx.serviceHref} className="btn btn-primary btn-sm">
                      {ctx.serviceLabel} →
                    </Link>
                    <Link href={ctx.auHref} className="btn btn-outline btn-sm">
                      {ctx.auLabel} →
                    </Link>
                    {mappedRelatedGuide && (
                      <Link href={mappedRelatedGuide.href} className="btn btn-outline btn-sm">
                        Read: {mappedRelatedGuide.label} →
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </section>
          );
        })()}

        {/* Related posts */}
        {displayRelated.length > 0 && (
          <section
            style={{
              borderTop: "1px solid var(--border)",
              padding: "60px 0 100px",
            }}
          >
            <div className="container">
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.5rem",
                  fontWeight: 800,
                  marginBottom: "28px",
                  letterSpacing: "-0.02em",
                }}
              >
                Related Articles
              </h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                  gap: "16px",
                }}
              >
                {displayRelated.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/blog/${r.slug}`}
                    className="glass"
                    style={{
                      padding: "20px",
                      borderRadius: "var(--radius)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                      transition: "all 0.3s",
                    }}
                  >
                    <span className="badge" style={{ alignSelf: "flex-start" }}>
                      {r.category || "General"}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 700,
                        fontSize: "0.95rem",
                        lineHeight: 1.3,
                      }}
                    >
                      {r.title}
                    </span>
                    <span style={{ fontSize: "0.8rem", color: "var(--muted2)" }}>
                      {r.readTime ?? 5} min read
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
