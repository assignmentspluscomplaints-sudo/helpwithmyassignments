import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LocationLink from "@/components/LocationLink";
import FaqItem from "@/components/FaqItem";
import { getPublishedPostSummaries } from "@/lib/posts";
import BlogCard from "@/components/BlogCard";
import { HOMEPAGE_FAQS, SERVICES_CATALOG, SITE, SITE_URL } from "@/lib/siteConfig";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Ethical Academic Support, Tutoring & Proofreading Online",
  description: SITE.description,
  alternates: {
    canonical: SITE_URL,
  },
};

const features = [
  {
    icon: "⚡",
    title: "Fast, Focused Feedback",
    desc: "Share your draft or outline and get clear, structured comments aligned to your marking rubric and deadline.",
  },
  {
    icon: "🎓",
    title: "Subject-Matter Tutors",
    desc: "Work with specialists across 100+ university disciplines — from law and nursing to MBA, finance, and IT.",
  },
  {
    icon: "🔒",
    title: "Strictly Confidential",
    desc: "Your personal details and drafts are kept private over encrypted HTTPS connections and never shared.",
  },
  {
    icon: "✅",
    title: "Academic Integrity First",
    desc: "Tutoring, proofreading, draft feedback, and citation coaching only — you always retain authorship of your work.",
  },
  {
    icon: "💬",
    title: "24/7 Student Support",
    desc: "Friendly support around the clock across Australian (AEST/AEDT/AWST), UK, US, and international time zones.",
  },
  {
    icon: "💰",
    title: "Transparent Pricing",
    desc: "See clear AUD, GBP, USD, CAD, NZD, and INR estimates upfront before booking a tutoring or feedback session.",
  },
];

const subjects = [
  { icon: "⚖️", name: "Law", href: "/law-assignment-writing-service", description: "Expert law assignment help" },
  { icon: "🏥", name: "Nursing", href: "/nursing-assignment-writing-service", description: "Professional nursing paper writing" },
  { icon: "📊", name: "MBA", href: "/mba-assignment-writing-service", description: "Business school assignment help" },
  { icon: "💻", name: "Programming", href: "/programming-assignment-writing-service", description: "Coding and software assignments" },
  { icon: "💰", name: "Finance", href: "/finance-assignment-writing-service", description: "Financial analysis and reports" },
  { icon: "🔬", name: "Science", href: "/science-assignment-help", description: "Lab reports and research papers" },
  { icon: "📈", name: "Marketing", href: "/marketing-assignment-help", description: "Marketing strategies and analysis" },
  { icon: "🏗️", name: "Engineering", href: "/engineering-assignment-writing-service", description: "Engineering projects and calculations" },
];

const locations = [
  { flag: "🇦🇺", country: "Australia", href: "/countries/au", cities: ["Sydney", "Melbourne", "Perth", "Brisbane"] },
  { flag: "🇬🇧", country: "United Kingdom", href: "/countries/uk", cities: ["London", "Manchester", "Birmingham"] },
  { flag: "🇺🇸", country: "United States", href: "/countries/us", cities: ["New York", "Los Angeles", "Chicago"] },
  { flag: "🇨🇦", country: "Canada", href: "/countries/ca", cities: ["Toronto", "Vancouver", "Montreal"] },
  { flag: "🇦🇪", country: "UAE", href: "/countries/uae", cities: ["Dubai", "Abu Dhabi"] },
  { flag: "🇮🇳", country: "India", href: "/countries/in", cities: ["Mumbai", "Delhi", "Bangalore"] },
];

const testimonials = [
  {
    text: "Submitted my law assignment at 6 AM and received expert help within 3 hours. The quality was incredible. Scored 94%. Absolutely recommend.",
    name: "Sarah M.",
    meta: "Law Student, University of Sydney",
    initials: "SM",
    rating: 5,
  },
  {
    text: "Been using this service for 2 years. Never missed a deadline. Writers actually understand the subject — not just generic content.",
    name: "James T.",
    meta: "MBA Student, London Business School",
    initials: "JT",
    rating: 5,
  },
  {
    text: "The nursing coursework was medically accurate and properly cited. My professor was impressed. Worth every penny.",
    name: "Priya R.",
    meta: "Nursing Student, University of Toronto",
    initials: "PR",
    rating: 5,
  },
];

const faqs = HOMEPAGE_FAQS;

export default async function HomePage() {
  // Fetch latest 3 post summaries (cached, no heavy content blobs)
  const latestPosts = await getPublishedPostSummaries({ limit: 3 });

  // Complete SSR JSON-LD graph covering WebPage, Service, OfferCatalog, Offer, FAQPage, BreadcrumbList & ItemList
  const homepageJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: `${SITE.name} | Best Assignment Writing Service`,
        description: SITE.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        dateModified: new Date().toISOString(),
        inLanguage: "en",
      },
      {
        "@type": "Service",
        "@id": `${SITE_URL}/#service`,
        name: "Assignment Writing Service",
        serviceType: "Academic Writing & Tutoring Support",
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: ["US", "GB", "AU", "CA", "NZ", "AE", "IN"],
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "AUD",
          lowPrice: "12.00",
          highPrice: "33.00",
          offerCount: SERVICES_CATALOG.length,
          availability: "https://schema.org/InStock",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Academic Writing Services",
          itemListElement: SERVICES_CATALOG.slice(0, 12).map((service, index) => ({
            "@type": "Offer",
            position: index + 1,
            priceCurrency: "AUD",
            price: service.startingPriceAud.toFixed(2),
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}${service.href}`,
            itemOffered: {
              "@type": "Service",
              name: service.name,
              description: service.description,
              url: `${SITE_URL}${service.href}`,
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: HOMEPAGE_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
        ],
      },
      ...(latestPosts.length > 0
        ? [
            {
              "@type": "ItemList",
              "@id": `${SITE_URL}/#latest-posts`,
              name: "Latest Study Guides & Blog Articles",
              itemListElement: latestPosts.map((post, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                url: `${SITE_URL}/blog/${post.slug}`,
                name: post.title,
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageJsonLd) }}
      />
      
      <Navbar />
      <main>
        {/* HERO SECTION with h1 */}
        <section className="hero" aria-label="Hero section">
          <div className="hero-bg">
            <div className="hero-orb hero-orb-1" />
            <div className="hero-orb hero-orb-2" />
            <div className="hero-orb hero-orb-3" />
            {/* Grid pattern - decorative */}
            <svg
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                opacity: 0.03,
              }}
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="grid"
                  x="0"
                  y="0"
                  width="60"
                  height="60"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 60 0 L 0 0 0 60"
                    fill="none"
                    stroke="white"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          <div className="container">
            <div className="hero-grid">
              <div className="hero-content animate-fade-up">
                <div className="hero-eyebrow">
                  <span className="badge">
                    <span
                      style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        background: "var(--lime)",
                        display: "inline-block",
                        animation: "pulse-glow 1.5s infinite",
                      }}
                      aria-hidden="true"
                    />
                    Ethical Academic Support · You Keep Authorship
                  </span>
                </div>

                {/* Primary H1 */}
                <h1 className="hero-title">
                  Ethical{" "}
                  <span className="text-gradient">Academic Support</span>{" "}
                  &amp; Tutoring
                </h1>

                <p className="hero-subtitle">
                  Build stronger arguments and polish your own drafts with 1-on-1
                  tutoring, essay feedback, proofreading, and referencing coaching
                  (AGLC4, APA 7th, Harvard) — never completed work for submission.
                </p>

                <div className="hero-actions">
                  <Link href="/contact" className="btn btn-primary btn-lg">
                    Book Tutoring or Feedback
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                  <Link href="/countries/au" className="btn btn-outline btn-lg">
                    Australia Support Hub
                  </Link>
                </div>

                <div className="hero-stats">
                  {[
                    { value: "24/7", label: "Student Support" },
                    { value: "100+", label: "Subject Areas" },
                    { value: "7+", label: "Citation Styles" },
                  ].map((s) => (
                    <div className="hero-stat" key={s.label}>
                      <span className="hero-stat-value">{s.value}</span>
                      <span className="hero-stat-label">{s.label}</span>
                    </div>
                  ))}
                </div>
                <p style={{ fontSize: "0.78rem", color: "var(--muted2)", marginTop: "8px" }}>
                  International support line: {SITE.phone} · {SITE.trustStats.updatedNote}
                </p>
              </div>

              <div
                className="hero-visual animate-fade-up delay-3"
                aria-hidden="true"
              >
                <div className="hero-card-stack">
                  {/* Floating badges */}
                  <div className="hero-card-floating hero-card-floating-1">
                    <div
                      className="card-floating-icon"
                      style={{ background: "rgba(180,255,80,0.15)" }}
                    >
                      ✅
                    </div>
                    <div>
                      <div style={{ color: "var(--lime)", fontSize: "0.9rem" }}>
                        You Keep Authorship
                      </div>
                      <div
                        style={{
                          color: "var(--muted2)",
                          fontSize: "0.75rem",
                          fontWeight: 400,
                          fontFamily: "var(--font-body)",
                        }}
                      >
                        Ethical coaching only
                      </div>
                    </div>
                  </div>
                  <div className="hero-card-floating hero-card-floating-2">
                    <div
                      className="card-floating-icon"
                      style={{ background: "rgba(0,229,255,0.15)" }}
                    >
                      ⚡
                    </div>
                    <div>
                      <div style={{ color: "var(--cyan)", fontSize: "0.9rem" }}>
                        24/7 Support
                      </div>
                      <div
                        style={{
                          color: "var(--muted2)",
                          fontSize: "0.75rem",
                          fontWeight: 400,
                          fontFamily: "var(--font-body)",
                        }}
                      >
                        AEST · AEDT · AWST
                      </div>
                    </div>
                  </div>

                  {/* Main card */}
                  <div className="hero-card-main">
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontFamily: "var(--font-display)",
                            fontWeight: 700,
                            marginBottom: "4px",
                          }}
                        >
                          New Order
                        </div>
                        <div
                          style={{
                            color: "var(--muted2)",
                            fontSize: "0.8rem",
                          }}
                        >
                          Law Essay · 2000 words
                        </div>
                      </div>
                      <span className="status-pill published">Active</span>
                    </div>

                    <div
                      style={{
                        borderRadius: "10px",
                        background: "var(--bg)",
                        padding: "14px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "8px",
                      }}
                    >
                      {["Brief", "Outline", "Feedback", "Revise"].map(
                        (step, i) => (
                          <div
                            key={step}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "10px",
                            }}
                          >
                            <div
                              style={{
                                width: "18px",
                                height: "18px",
                                borderRadius: "50%",
                                background:
                                  i < 3
                                    ? "rgba(180,255,80,0.15)"
                                    : "var(--surface)",
                                border:
                                  i < 3
                                    ? "1px solid rgba(180,255,80,0.3)"
                                    : "1px solid var(--border)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "0.6rem",
                                color:
                                  i < 3 ? "var(--lime)" : "var(--muted2)",
                                flexShrink: 0,
                              }}
                            >
                              {i < 3 ? "✓" : "○"}
                            </div>
                            <div
                              style={{
                                flex: 1,
                                height: "6px",
                                borderRadius: "100px",
                                background: "var(--border)",
                                overflow: "hidden",
                              }}
                            >
                              <div
                                style={{
                                  height: "100%",
                                  width:
                                    i === 0
                                      ? "100%"
                                      : i === 1
                                      ? "100%"
                                      : i === 2
                                      ? "75%"
                                      : "0%",
                                  background:
                                    "linear-gradient(90deg, var(--lime), var(--cyan))",
                                  borderRadius: "100px",
                                  transition: "width 1s ease",
                                }}
                              />
                            </div>
                            <span
                              style={{
                                fontSize: "0.75rem",
                                color: "var(--muted2)",
                                width: "50px",
                                textAlign: "right",
                              }}
                            >
                              {step}
                            </span>
                          </div>
                        )
                      )}
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "12px",
                        background: "rgba(180,255,80,0.05)",
                        borderRadius: "10px",
                        border: "1px solid rgba(180,255,80,0.15)",
                      }}
                    >
                      <div
                        style={{
                          width: "8px",
                          height: "8px",
                          borderRadius: "50%",
                          background: "var(--lime)",
                          animation: "pulse-glow 1.5s infinite",
                          flexShrink: 0,
                        }}
                        aria-hidden="true"
                      />
                      <span
                        style={{
                          fontSize: "0.8rem",
                          color: "var(--lime)",
                          fontFamily: "var(--font-display)",
                          fontWeight: 600,
                        }}
                      >
                        Tutor matched · Rubric review in progress
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE - decorative */}
        <section className="marquee-section" aria-label="Services we offer">
          <div className="marquee-track">
            {[
              "Essay Writing",
              "Dissertation Help",
              "Law Assignments",
              "Nursing Papers",
              "MBA Projects",
              "Programming Help",
              "Finance Reports",
              "Coursework Support",
              "Research Papers",
              "Case Studies",
              "Essay Writing",
              "Dissertation Help",
              "Law Assignments",
              "Nursing Papers",
              "MBA Projects",
              "Programming Help",
              "Finance Reports",
              "Coursework Support",
              "Research Papers",
              "Case Studies",
            ].map((item, i) => (
              <span key={i} className="marquee-item">
                <span className="marquee-dot" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </section>

        {/* FEATURES SECTION with h2 */}
        <section
          style={{ padding: "100px 0" }}
          aria-labelledby="features-heading"
        >
          <div className="container">
            <div className="section-header center">
              <span className="badge badge-cyan">Why Choose Us</span>
              <h2
                id="features-heading"
                className="section-title"
              >
                Academic Support{" "}
                <span className="text-gradient">Built Different</span>
              </h2>
              <p className="section-desc">
                We do not complete assessed work for submission. We help you
                understand rubrics, strengthen analysis, polish your own drafts,
                and cite sources accurately.
              </p>
            </div>

            <div className="grid-3">
              {features.map((f, i) => (
                <article
                  key={f.title}
                  className={`feature-card animate-fade-up delay-${(i % 3) + 1}`}
                >
                  <div className="feature-icon" aria-hidden="true">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS with h2 */}
        <section
          style={{
            padding: "100px 0",
            background: "var(--bg2)",
            borderTop: "1px solid var(--border)",
            borderBottom: "1px solid var(--border)",
          }}
          aria-labelledby="process-heading"
        >
          <div className="container">
            <div className="section-header center">
              <span className="badge">Simple Process</span>
              <h2 id="process-heading" className="section-title">
                From Draft to{" "}
                <span style={{ color: "var(--lime)" }}>Stronger Submission</span> in 4 Steps
              </h2>
            </div>

            <div className="steps-grid">
              {[
                {
                  n: "01",
                  title: "Share Your Brief or Draft",
                  desc: "Tell us your subject, rubric goals, referencing style, and deadline in our short 6-field form.",
                },
                {
                  n: "02",
                  title: "Match With a Tutor",
                  desc: "We pair you with a subject specialist familiar with your discipline and citation style.",
                },
                {
                  n: "03",
                  title: "Receive Feedback & Notes",
                  desc: "Get structured coaching, margin comments, proofreading suggestions, and citation checks.",
                },
                {
                  n: "04",
                  title: "Revise Your Own Work",
                  desc: "Apply the recommendations yourself so you learn the material and keep full authorship.",
                },
              ].map((s) => (
                <div className="step-card" key={s.n}>
                  <div className="step-number" aria-hidden="true">{s.n}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SUBJECTS SECTION - internal linking structure */}
        <section
          style={{ padding: "100px 0" }}
          aria-labelledby="subjects-heading"
        >
          <div className="container">
            <div className="section-header">
              <span className="badge badge-purple">Niche Expertise</span>
              <h2 id="subjects-heading" className="section-title">
                Every Subject,{" "}
                <span className="text-gradient">Every Level</span>
              </h2>
              <p className="section-desc">
                From first-year undergrad to doctoral research — our expert
                network covers 100+ subjects.
              </p>
            </div>

            <div className="grid-4">
              {subjects.map((s) => (
                <Link
                  key={s.name}
                  href={s.href}
                  className="feature-card"
                  style={{
                    textDecoration: "none",
                    textAlign: "center",
                    padding: "28px",
                    gap: "12px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                  aria-label={`${s.name} ${s.description}`}
                >
                  <div style={{ fontSize: "2rem" }} aria-hidden="true">{s.icon}</div>
                  <h3 style={{ fontSize: "1rem" }}>{s.name}</h3>
                  <span
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--lime)",
                      fontFamily: "var(--font-display)",
                    }}
                  >
                    Get {s.name} Help →
                  </span>
                </Link>
              ))}
            </div>

            {/* Priority Hubs & Who This Is For */}
            <div
              style={{
                marginTop: "56px",
                padding: "32px",
                borderRadius: "var(--radius-lg)",
                background: "var(--bg2)",
                border: "1px solid var(--border)",
              }}
            >
              <h3 style={{ fontSize: "1.4rem", marginBottom: "10px" }}>
                Popular Support Hubs &amp; Study Guides
              </h3>
              <p style={{ color: "var(--muted)", fontSize: "0.94rem", marginBottom: "22px", maxWidth: "740px" }}>
                <strong>Who this is for:</strong> Undergraduate, postgraduate, MBA, law, and nursing students looking for ethical tutoring, draft feedback, proofreading, and referencing coaching — including dedicated support for Australian universities.
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "12px",
                }}
              >
                {[
                  { href: "/assignment-writing-service", label: "Assignment Writing Service Hub" },
                  { href: "/law-assignment-writing-service", label: "Law Assignment & Legal Study Help" },
                  { href: "/countries/au", label: "Australia Academic Support Hub" },
                  { href: "/countries/au/tutoring", label: "Online Tutoring Australia" },
                  { href: "/countries/au/academic-proofreading", label: "Academic Proofreading Australia" },
                  { href: "/countries/au/essay-feedback", label: "Essay Draft Feedback Australia" },
                  { href: "/countries/au/referencing-help", label: "AGLC4 & APA 7 Referencing Help" },
                  { href: "/countries/au/law-study-support", label: "Law Study Support Australia" },
                  { href: "/countries/au/nursing-study-support", label: "Nursing Study Support Australia" },
                  { href: "/blog/how-to-write-a-law-essay-in-australia", label: "Law Essay Guide (Australia)" },
                  { href: "/blog/aglc-referencing-guide", label: "AGLC4 Referencing Guide" },
                  { href: "/blog/apa-7-referencing-guide-australia", label: "APA 7th Referencing Guide (Australia)" },
                  { href: "/blog/how-to-structure-a-nursing-assignment", label: "Nursing Assignment Structure Guide" },
                  { href: "/blog/academic-integrity-guide-australian-universities", label: "Academic Integrity Guide (Australia)" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    style={{
                      padding: "13px 16px",
                      borderRadius: "var(--radius-sm)",
                      background: "var(--white)",
                      border: "1px solid var(--border)",
                      fontWeight: 600,
                      fontSize: "0.88rem",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span>{item.label}</span>
                    <span style={{ color: "var(--indigo)" }} aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS with review schema */}
        <section
          style={{
            padding: "100px 0",
            background: "var(--bg2)",
            borderTop: "1px solid var(--border)",
            borderBottom: "1px solid var(--border)",
          }}
          aria-labelledby="testimonials-heading"
        >
          <div className="container">
            <div className="section-header center">
              <span className="badge">Student Reviews</span>
              <h2 id="testimonials-heading" className="section-title">
                Loved by Students{" "}
                <span style={{ color: "var(--lime)" }}>Worldwide</span>
              </h2>
            </div>

            <div className="grid-3">
              {testimonials.map((t) => (
                <article key={t.name} className="testimonial-card" itemScope itemType="https://schema.org/Review">
                  <meta itemProp="author" content={t.name} />
                  <meta itemProp="reviewRating" content={t.rating.toString()} />
                  <div className="testimonial-stars" aria-label={`${t.rating} out of 5 stars`}>
                    {"★".repeat(t.rating)}{"☆".repeat(5 - t.rating)}
                  </div>
                  <p className="testimonial-text" itemProp="reviewBody">&ldquo;{t.text}&rdquo;</p>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar" aria-hidden="true">{t.initials}</div>
                    <div>
                      <div className="testimonial-name" itemProp="name">{t.name}</div>
                      <div className="testimonial-meta">{t.meta}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* BLOG SECTION with latest content */}
        {latestPosts.length > 0 && (
          <section style={{ padding: "100px 0" }} aria-labelledby="blog-heading">
            <div className="container">
              <div
                className="section-header"
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "flex-end",
                  justifyContent: "space-between",
                  gap: "16px",
                }}
              >
                <div>
                  <span className="badge" style={{ marginBottom: "12px", display: "inline-flex" }}>
                    Latest Articles
                  </span>
                  <h2 id="blog-heading" className="section-title">
                    Academic Insights &{" "}
                    <span className="text-gradient">Study Tips</span>
                  </h2>
                </div>
                <Link
                  href="/blog"
                  className="btn btn-outline btn-sm"
                  style={{ flexShrink: 0 }}
                >
                  View All Posts →
                </Link>
              </div>

              <div className="grid-3">
                {latestPosts.map((post) => (
                  <BlogCard key={post.id} {...post} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ SECTION with structured data */}
        <section
          style={{
            padding: "100px 0",
            background: "var(--bg2)",
            borderTop: "1px solid var(--border)",
            borderBottom: "1px solid var(--border)",
          }}
          aria-labelledby="faq-heading"
        >
          <div className="container">
            <div style={{ maxWidth: "760px", margin: "0 auto" }}>
              <div className="section-header center">
                <span className="badge">FAQ</span>
                <h2 id="faq-heading" className="section-title">
                  Frequently Asked{" "}
                  <span style={{ color: "var(--lime)" }}>Questions</span>
                </h2>
              </div>

              <div
                style={{ display: "flex", flexDirection: "column", gap: "12px" }}
                itemScope
                itemType="https://schema.org/FAQPage"
              >
                {faqs.map((faq) => (
                  <FaqItem key={faq.q} q={faq.q} a={faq.a} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="cta-section" aria-labelledby="cta-heading">
          <div className="container">
            <div className="cta-card">
              <h2 id="cta-heading" className="cta-title">
                Ready for Feedback on{" "}
                <span className="text-gradient">Your Next Draft?</span>
              </h2>
              <p className="cta-subtitle">
                Book ethical 1-on-1 tutoring, proofreading, draft feedback, or
                referencing coaching. You keep authorship of every submission.
              </p>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "16px",
                  flexWrap: "wrap",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <Link href="/contact" className="btn btn-primary btn-lg">
                  Book Tutoring or Feedback
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link href="/contact" className="btn btn-ghost btn-lg">
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}