import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE, SITE_URL } from "@/lib/siteConfig";

export interface AuSupportLink {
  href: string;
  label: string;
  description: string;
}

export interface AuSupportFaq {
  q: string;
  a: string;
}

export interface AuSupportPageProps {
  slug: string;
  breadcrumbName: string;
  badge: string;
  title: string;
  highlight: string;
  lead: string;
  integrityNote: string;
  whoFor: { title: string; description: string }[];
  whatIncluded: { title: string; description: string }[];
  processSteps: { step: string; title: string; description: string }[];
  relatedLinks: AuSupportLink[];
  faqs: AuSupportFaq[];
}

export default function AuSupportPage(props: AuSupportPageProps) {
  const pageUrl = `${SITE_URL}${props.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: `${props.title} ${props.highlight}`.trim(),
        serviceType: props.breadcrumbName,
        description: props.lead,
        url: pageUrl,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: {
          "@type": "Country",
          name: "Australia",
        },
        telephone: SITE.phone,
        email: SITE.supportEmail,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Australia",
            item: `${SITE_URL}/countries/au`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: props.breadcrumbName,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: props.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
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
      <main style={{ minHeight: "100vh", paddingTop: "104px" }}>
        {/* Hero */}
        <section
          style={{
            padding: "56px 0 64px",
            borderBottom: "1px solid var(--border)",
            background:
              "radial-gradient(ellipse 70% 60% at 85% 15%, rgba(99,91,255,0.08) 0%, transparent 60%)",
          }}
        >
          <div className="container" style={{ maxWidth: "1040px", margin: "0 auto" }}>
            <nav
              aria-label="Breadcrumb"
              style={{
                display: "flex",
                gap: "8px",
                fontSize: "0.84rem",
                color: "var(--muted)",
                marginBottom: "20px",
                flexWrap: "wrap",
              }}
            >
              <Link href="/">Home</Link>
              <span aria-hidden="true">›</span>
              <Link href="/countries/au">Australia</Link>
              <span aria-hidden="true">›</span>
              <span style={{ color: "var(--ink)", fontWeight: 500 }}>
                {props.breadcrumbName}
              </span>
            </nav>

            <span
              className="badge"
              style={{
                display: "inline-flex",
                marginBottom: "18px",
                background: "rgba(99,91,255,0.08)",
                color: "var(--indigo)",
                border: "1px solid rgba(99,91,255,0.22)",
              }}
            >
              {props.badge}
            </span>

            <h1
              style={{
                fontSize: "clamp(2.2rem, 4.4vw, 3.6rem)",
                lineHeight: 1.08,
                marginBottom: "20px",
                maxWidth: "820px",
              }}
            >
              {props.title}{" "}
              <span className="text-gradient">{props.highlight}</span>
            </h1>

            <p
              style={{
                fontSize: "1.08rem",
                color: "var(--muted)",
                lineHeight: 1.75,
                maxWidth: "720px",
                marginBottom: "28px",
              }}
            >
              {props.lead}
            </p>

            <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginBottom: "24px" }}>
              <Link href="/contact" className="btn btn-primary btn-lg">
                Request Support
              </Link>
              <Link href="/pricing" className="btn btn-outline btn-lg">
                Estimate AUD Cost
              </Link>
            </div>

            <div
              style={{
                display: "flex",
                gap: "24px",
                flexWrap: "wrap",
                fontSize: "0.85rem",
                color: "var(--muted)",
                paddingTop: "18px",
                borderTop: "1px solid var(--border)",
              }}
            >
              <span>{SITE.trustStats.students} students supported</span>
              <span>{SITE.trustStats.experts} subject specialists</span>
              <span>{SITE.trustStats.onTimeRate} on-time feedback</span>
              <span>{SITE.trustStats.updatedNote}</span>
            </div>
          </div>
        </section>

        {/* Academic Integrity Boundary */}
        <section style={{ padding: "40px 0", background: "var(--bg2)" }}>
          <div className="container" style={{ maxWidth: "1040px", margin: "0 auto" }}>
            <div
              style={{
                padding: "24px 28px",
                borderRadius: "var(--radius-lg)",
                background: "var(--white)",
                border: "1px solid rgba(99,91,255,0.2)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <h2 style={{ fontSize: "1.2rem", marginBottom: "8px" }}>
                Academic Integrity Boundary
              </h2>
              <p style={{ color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.7 }}>
                {props.integrityNote}
              </p>
            </div>
          </div>
        </section>

        {/* What Is Included */}
        <section style={{ padding: "64px 0" }}>
          <div className="container" style={{ maxWidth: "1040px", margin: "0 auto" }}>
            <h2 style={{ fontSize: "2rem", marginBottom: "12px" }}>
              What&apos;s Included
            </h2>
            <p style={{ color: "var(--muted)", marginBottom: "32px", maxWidth: "680px" }}>
              Practical, transparent feedback tailored to Australian university rubrics and citation standards.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "20px",
              }}
            >
              {props.whatIncluded.map((item) => (
                <div
                  key={item.title}
                  style={{
                    padding: "24px",
                    borderRadius: "var(--radius-lg)",
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <h3 style={{ fontSize: "1.12rem", marginBottom: "8px" }}>
                    {item.title}
                  </h3>
                  <p style={{ color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.65 }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who This Is For */}
        <section style={{ padding: "64px 0", background: "var(--bg2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
          <div className="container" style={{ maxWidth: "1040px", margin: "0 auto" }}>
            <h2 style={{ fontSize: "2rem", marginBottom: "28px" }}>
              Who This Is For
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "18px",
              }}
            >
              {props.whoFor.map((item) => (
                <div
                  key={item.title}
                  style={{
                    padding: "22px",
                    borderRadius: "var(--radius)",
                    background: "var(--white)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <h3 style={{ fontSize: "1.05rem", marginBottom: "8px" }}>
                    {item.title}
                  </h3>
                  <p style={{ color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.6 }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section style={{ padding: "64px 0" }}>
          <div className="container" style={{ maxWidth: "1040px", margin: "0 auto" }}>
            <h2 style={{ fontSize: "2rem", marginBottom: "28px" }}>
              How It Works
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "20px",
              }}
            >
              {props.processSteps.map((item) => (
                <div
                  key={item.step}
                  style={{
                    padding: "24px",
                    borderRadius: "var(--radius-lg)",
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <div
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      color: "var(--indigo)",
                      letterSpacing: "0.08em",
                      marginBottom: "8px",
                    }}
                  >
                    STEP {item.step}
                  </div>
                  <h3 style={{ fontSize: "1.1rem", marginBottom: "8px" }}>
                    {item.title}
                  </h3>
                  <p style={{ color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section style={{ padding: "64px 0", background: "var(--bg2)", borderTop: "1px solid var(--border)" }}>
          <div className="container" style={{ maxWidth: "1040px", margin: "0 auto" }}>
            <h2 style={{ fontSize: "2rem", marginBottom: "28px" }}>
              Frequently Asked Questions
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "20px",
              }}
            >
              {props.faqs.map((faq) => (
                <div
                  key={faq.q}
                  style={{
                    padding: "22px",
                    borderRadius: "var(--radius)",
                    background: "var(--white)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <h3 style={{ fontSize: "1.02rem", marginBottom: "8px" }}>
                    {faq.q}
                  </h3>
                  <p style={{ color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.65 }}>
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Support & Guides */}
        <section style={{ padding: "64px 0" }}>
          <div className="container" style={{ maxWidth: "1040px", margin: "0 auto" }}>
            <h2 style={{ fontSize: "1.75rem", marginBottom: "22px" }}>
              Related Australian Support &amp; Study Guides
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "18px",
              }}
            >
              {props.relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    padding: "22px",
                    borderRadius: "var(--radius)",
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.05rem" }}>
                    {link.label}
                  </span>
                  <span style={{ color: "var(--muted)", fontSize: "0.88rem", lineHeight: 1.6 }}>
                    {link.description}
                  </span>
                  <span style={{ color: "var(--indigo)", fontWeight: 600, fontSize: "0.86rem", marginTop: "auto" }}>
                    Explore →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
