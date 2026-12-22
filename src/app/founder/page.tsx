import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE, SITE_URL } from "@/lib/siteConfig";

const PAGE_URL = `${SITE_URL}/founder`;
const IMAGE_URL = `${SITE_URL}/images/umesh-kumar-founder.webp`;
const LINKEDIN_URL = "https://www.linkedin.com/in/umeshkumarmalik/";
const ASSIGMENTS_PLUS_URL = "https://assigmentsplus.in/";

export const metadata: Metadata = {
  title: {
    absolute: "Umesh Kumar — Founder of Help With My Assignments & Assigments Plus",
  },
  description:
    "Official founder profile of Umesh Kumar (Bhiwani, Haryana, India) — Founder of Help With My Assignments and Assigments Plus, Senior Content Writer specializing in Management, Commerce, Business Analytics, Power BI, and SEO.",
  keywords: [
    "Umesh Kumar",
    "Umesh Kumar founder",
    "Umesh Kumar Help With My Assignments",
    "Umesh Kumar Assigments Plus",
    "Umesh Kumar Malik",
    "Umesh Kumar Bhiwani",
    "Umesh Kumar content writer",
    "Umesh Kumar business analytics",
  ],
  authors: [{ name: "Umesh Kumar", url: PAGE_URL }],
  creator: "Umesh Kumar",
  publisher: SITE.name,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Umesh Kumar — Founder of Help With My Assignments & Assigments Plus",
    description:
      "Meet Umesh Kumar, Founder of Help With My Assignments and Assigments Plus. Senior Content Writer with expertise in Management, Commerce, Business Analytics (Power BI), SEO, and web technologies.",
    url: PAGE_URL,
    siteName: SITE.name,
    type: "profile",
    firstName: "Umesh",
    lastName: "Kumar",
    images: [
      {
        url: IMAGE_URL,
        width: 800,
        height: 1200,
        alt: "Umesh Kumar — Founder of Help With My Assignments and Assigments Plus",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Umesh Kumar — Founder Profile",
    description:
      "Founder of Help With My Assignments & Assigments Plus | Management, Commerce, Business Analytics & SEO Specialist.",
    images: [IMAGE_URL],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const experience = [
  {
    role: "Senior Content Writer",
    org: "Stellar Consultancy 17",
    period: "Jul 2025 – Present",
    location: "India · Hybrid · Full-time",
    skills: ["Search Engine Optimization (SEO)", "WordPress", "Digital Strategy"],
    summary:
      "Leading SEO-focused digital and editorial content strategy, WordPress publishing workflows, and structured business research content.",
  },
  {
    role: "Senior Content Writer",
    org: "Superior Assignments UK",
    period: "Jul 2023 – Jul 2025",
    location: "India · Remote · Full-time",
    skills: ["Commerce", "Management", "Business Analytics", "SEO", "Copywriting"],
    summary:
      "Specialized in Commerce, Management, Business Analytics, and technical academic content combining structured research with HTML, CSS, JavaScript, and Power BI literacy.",
  },
  {
    role: "Content Writer",
    org: "Superior Assignments Australia",
    period: "Jun 2022 – Jun 2023",
    location: "Maharashtra, India · Remote · Full-time",
    skills: ["Australian Academic Standards", "AutoCAD", "Web Content Creation"],
    summary:
      "Developed well-researched content aligned with Australian university guidelines across essays, reports, case studies, and analytical research guides.",
  },
];

const education = [
  {
    degree: "Master of Computer Applications (MCA) — Computer Engineering",
    institution: "Kurukshetra University (KUK)",
    period: "Postgraduate",
    detail: "Technical foundation spanning C++, Python, software principles, and analytical problem-solving.",
  },
  {
    degree: "Bachelor of Library Science (BLIS) — Library Science",
    institution: "Indira Gandhi National Open University (IGNOU), Delhi",
    period: "Jul 2023 – Jun 2024 · Grade: 60.5%",
    detail:
      "Trained in information management, digital archiving, cataloging, knowledge organization, and structured academic research curation.",
  },
];

const certifications = [
  {
    title: "Generative AI Overview for Project Managers",
    issuer: "Project Management Institute (PMI)",
    issued: "Issued Sep 2026",
    credential: null,
  },
  {
    title: "Getting Started with Microsoft Excel AI Automation",
    issuer: "Coursera",
    issued: "Issued Oct 2026",
    credential: "Credential ID: ZNIKCA818U7U",
  },
];

const skills = [
  "Management",
  "Commerce",
  "Business Analytics",
  "Power BI",
  "Microsoft Excel & AI Automation",
  "Search Engine Optimization (SEO)",
  "WordPress",
  "HTML, CSS & JavaScript",
  "Python",
  "C++",
  "Information Management",
  "Digital Archiving & Cataloging",
  "Academic Research Guidance",
  "Copywriting",
];

const causes = [
  "Education",
  "Science and Technology",
  "Civil Rights and Social Action",
  "Human Rights",
  "Environment",
  "Poverty Alleviation",
  "Disaster and Humanitarian Relief",
  "Social Services",
];

const faqs = [
  {
    q: "Who is Umesh Kumar?",
    a: "Umesh Kumar is the founder of Help With My Assignments (helpwithmyassignments.com) and Assigments Plus (assigmentsplus.in). Based in Bhiwani, Haryana, India, he is a Senior Content Writer specializing in Management, Commerce, Business Analytics (including Power BI), SEO, and web technologies.",
  },
  {
    q: "Which platforms did Umesh Kumar found?",
    a: "Umesh Kumar founded Help With My Assignments (https://helpwithmyassignments.com/) and Assigments Plus (https://assigmentsplus.in/), focusing on ethical academic support, tutoring guidance, study resources, and analytical content.",
  },
  {
    q: "What is Umesh Kumar's education and certification background?",
    a: "Umesh Kumar holds a Master of Computer Applications (MCA) from Kurukshetra University (KUK) and a Bachelor of Library Science (BLIS) from Indira Gandhi National Open University (IGNOU), Delhi. He also holds certifications from the Project Management Institute (Generative AI Overview for Project Managers, Sep 2026) and Coursera (Getting Started with Microsoft Excel AI Automation, Oct 2026, Credential ID: ZNIKCA818U7U).",
  },
  {
    q: "How can I connect with Umesh Kumar?",
    a: `You can connect with Umesh Kumar on LinkedIn at ${LINKEDIN_URL} or reach the platform team via the contact page at ${SITE_URL}/contact.`,
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${PAGE_URL}#profilepage`,
      url: PAGE_URL,
      name: "Umesh Kumar — Founder of Help With My Assignments & Assigments Plus",
      description:
        "Official founder profile of Umesh Kumar, Founder of Help With My Assignments and Assigments Plus.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${PAGE_URL}#person` },
      inLanguage: "en",
      dateModified: "2026-12-23",
    },
    {
      "@type": "Person",
      "@id": `${PAGE_URL}#person`,
      name: "Umesh Kumar",
      alternateName: ["Umesh Kumar Malik"],
      givenName: "Umesh",
      familyName: "Kumar",
      jobTitle: "Founder & Senior Content Writer",
      description:
        "Umesh Kumar is the founder of Help With My Assignments and Assigments Plus, and a Senior Content Writer specializing in Management, Commerce, Business Analytics (Power BI), SEO, and web technologies.",
      url: PAGE_URL,
      image: {
        "@type": "ImageObject",
        url: IMAGE_URL,
        width: 800,
        height: 1200,
        caption: "Umesh Kumar — Founder of Help With My Assignments and Assigments Plus",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bhiwani",
        addressRegion: "Haryana",
        addressCountry: "IN",
      },
      homeLocation: {
        "@type": "Place",
        name: "Bhiwani, Haryana, India",
      },
      knowsLanguage: ["English"],
      knowsAbout: skills,
      worksFor: {
        "@type": "Organization",
        name: "Stellar Consultancy 17",
      },
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Kurukshetra University (KUK)",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "Indira Gandhi National Open University (IGNOU), Delhi",
        },
      ],
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "Generative AI Overview for Project Managers",
          recognizedBy: {
            "@type": "Organization",
            name: "Project Management Institute",
          },
          dateCreated: "2026-09",
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Getting Started with Microsoft Excel AI Automation",
          identifier: "ZNIKCA818U7U",
          recognizedBy: {
            "@type": "Organization",
            name: "Coursera",
          },
          dateCreated: "2026-10",
        },
      ],
      founderOf: [
        {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: "Help With My Assignments",
          url: SITE_URL,
        },
        {
          "@type": "Organization",
          name: "Assigments Plus",
          url: ASSIGMENTS_PLUS_URL,
        },
      ],
      sameAs: [LINKEDIN_URL, ASSIGMENTS_PLUS_URL, SITE_URL],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
        { "@type": "ListItem", position: 3, name: "Umesh Kumar", item: PAGE_URL },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function FounderPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main style={{ minHeight: "100vh", paddingTop: "104px" }}>
        {/* Hero / Identity */}
        <section
          style={{
            padding: "56px 0 72px",
            borderBottom: "1px solid var(--border)",
            background:
              "radial-gradient(ellipse 70% 60% at 80% 15%, rgba(99,91,255,0.08) 0%, transparent 60%)",
          }}
        >
          <div className="container" style={{ maxWidth: "1080px", margin: "0 auto" }}>
            <nav
              aria-label="Breadcrumb"
              style={{
                display: "flex",
                gap: "8px",
                fontSize: "0.84rem",
                color: "var(--muted)",
                marginBottom: "24px",
                flexWrap: "wrap",
              }}
            >
              <Link href="/">Home</Link>
              <span aria-hidden="true">›</span>
              <Link href="/about">About</Link>
              <span aria-hidden="true">›</span>
              <span style={{ color: "var(--ink)", fontWeight: 500 }}>Umesh Kumar</span>
            </nav>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "44px",
                alignItems: "center",
              }}
            >
              <div>
                <span
                  className="badge"
                  style={{
                    display: "inline-flex",
                    marginBottom: "16px",
                    background: "rgba(99,91,255,0.08)",
                    color: "var(--indigo)",
                    border: "1px solid rgba(99,91,255,0.22)",
                  }}
                >
                  Founder Profile
                </span>

                <h1
                  style={{
                    fontSize: "clamp(2.5rem, 5vw, 4rem)",
                    lineHeight: 1.05,
                    marginBottom: "12px",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Umesh <span className="text-gradient">Kumar</span>
                </h1>

                <p
                  style={{
                    fontSize: "1.12rem",
                    fontWeight: 600,
                    color: "var(--ink)",
                    marginBottom: "14px",
                    lineHeight: 1.5,
                  }}
                >
                  Founder of Help With My Assignments &amp; Assigments Plus · Senior Content Writer &amp; Business Analytics Specialist
                </p>

                <p
                  style={{
                    fontSize: "0.95rem",
                    color: "var(--muted)",
                    marginBottom: "20px",
                    lineHeight: 1.75,
                  }}
                >
                  Bhiwani, Haryana, India · Commerce, Management, Business Analytics (Power BI), SEO &amp; Web Technologies · He/Him
                </p>

                <p
                  style={{
                    fontSize: "1rem",
                    color: "var(--ink2)",
                    lineHeight: 1.78,
                    marginBottom: "28px",
                  }}
                >
                  Umesh Kumar is a Senior Content Writer and platform founder combining expertise in{" "}
                  <strong>Management, Commerce, and Business Analytics tools like Power BI</strong>{" "}
                  with a strong technical foundation in <strong>HTML, CSS, and JavaScript</strong>.
                  He founded{" "}
                  <Link href="/" style={{ color: "var(--indigo)", fontWeight: 600 }}>
                    Help With My Assignments
                  </Link>{" "}
                  and{" "}
                  <a
                    href={ASSIGMENTS_PLUS_URL}
                    target="_blank"
                    rel="me noopener noreferrer"
                    style={{ color: "var(--indigo)", fontWeight: 600 }}
                  >
                    Assigments Plus
                  </a>{" "}
                  to help learners build clearer research, stronger analytical writing, and better study outcomes.
                </p>

                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="btn btn-primary btn-lg"
                  >
                    Connect on LinkedIn →
                  </a>
                  <a
                    href={ASSIGMENTS_PLUS_URL}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="btn btn-outline btn-lg"
                  >
                    Visit Assigments Plus
                  </a>
                  <Link href="/about" className="btn btn-outline btn-lg">
                    Back to About
                  </Link>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    maxWidth: "360px",
                    aspectRatio: "2 / 3",
                    borderRadius: "var(--radius-xl)",
                    overflow: "hidden",
                    background:
                      "linear-gradient(160deg, #f3f2ff 0%, #eae6dc 55%, #e6e2ff 100%)",
                    border: "1px solid var(--border-strong)",
                    boxShadow: "var(--shadow-xl)",
                  }}
                >
                  <Image
                    src="/images/umesh-kumar-founder.webp"
                    alt="Umesh Kumar, Founder of Help With My Assignments and Assigments Plus"
                    width={800}
                    height={1200}
                    priority
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "top center",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Platforms Founded */}
        <section style={{ padding: "56px 0", background: "var(--bg2)", borderBottom: "1px solid var(--border)" }}>
          <div className="container" style={{ maxWidth: "1080px", margin: "0 auto" }}>
            <h2 style={{ fontSize: "1.9rem", marginBottom: "24px" }}>
              Ventures Founded by Umesh Kumar
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
                gap: "20px",
              }}
            >
              <div
                style={{
                  padding: "26px",
                  borderRadius: "var(--radius-lg)",
                  background: "var(--white)",
                  border: "1px solid var(--border)",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <h3 style={{ fontSize: "1.25rem", marginBottom: "8px" }}>
                  Help With My Assignments
                </h3>
                <p style={{ color: "var(--muted)", fontSize: "0.94rem", lineHeight: 1.7, marginBottom: "16px" }}>
                  Global academic support platform offering ethical tutoring, proofreading, draft feedback, referencing coaching (AGLC4, APA 7th, Harvard), and free study guides.
                </p>
                <Link href="/" style={{ color: "var(--indigo)", fontWeight: 600, fontSize: "0.9rem" }}>
                  helpwithmyassignments.com →
                </Link>
              </div>

              <div
                style={{
                  padding: "26px",
                  borderRadius: "var(--radius-lg)",
                  background: "var(--white)",
                  border: "1px solid var(--border)",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <h3 style={{ fontSize: "1.25rem", marginBottom: "8px" }}>
                  Assigments Plus
                </h3>
                <p style={{ color: "var(--muted)", fontSize: "0.94rem", lineHeight: 1.7, marginBottom: "16px" }}>
                  Academic guidance and study-resource platform founded by Umesh Kumar to help students across India and internationally strengthen subject clarity and writing quality.
                </p>
                <a
                  href={ASSIGMENTS_PLUS_URL}
                  target="_blank"
                  rel="me noopener noreferrer"
                  style={{ color: "var(--indigo)", fontWeight: 600, fontSize: "0.9rem" }}
                >
                  assigmentsplus.in →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* About & Vision */}
        <section style={{ padding: "64px 0" }}>
          <div className="container" style={{ maxWidth: "1080px", margin: "0 auto" }}>
            <h2 style={{ fontSize: "1.9rem", marginBottom: "16px" }}>
              About Umesh Kumar
            </h2>
            <p style={{ color: "var(--ink2)", fontSize: "1rem", lineHeight: 1.82, maxWidth: "820px", marginBottom: "16px" }}>
              Umesh Kumar&apos;s work sits at the intersection of analytical research, clear communication, and modern digital tools. He focuses on turning data-driven insights and storytelling into practical reports, guides, and structured learning resources across Commerce, Management, and Business Analytics.
            </p>
            <p style={{ color: "var(--muted)", fontSize: "0.98rem", lineHeight: 1.8, maxWidth: "820px" }}>
              Committed to continuous learning and ethical academic support, Umesh helps platforms and students adopt emerging technologies — including Power BI, Microsoft Excel automation, and generative AI — responsibly while keeping human critical thinking and authorship at the centre of every project.
            </p>
          </div>
        </section>

        {/* Experience */}
        <section style={{ padding: "64px 0", background: "var(--bg2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
          <div className="container" style={{ maxWidth: "1080px", margin: "0 auto" }}>
            <h2 style={{ fontSize: "1.9rem", marginBottom: "28px" }}>
              Professional Experience
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              {experience.map((item) => (
                <article
                  key={`${item.org}-${item.period}`}
                  style={{
                    padding: "24px 28px",
                    borderRadius: "var(--radius-lg)",
                    background: "var(--white)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: "8px",
                      marginBottom: "6px",
                    }}
                  >
                    <h3 style={{ fontSize: "1.2rem" }}>
                      {item.role} — {item.org}
                    </h3>
                    <span style={{ fontSize: "0.86rem", color: "var(--indigo)", fontWeight: 600 }}>
                      {item.period}
                    </span>
                  </div>
                  <p style={{ fontSize: "0.84rem", color: "var(--muted)", marginBottom: "12px" }}>
                    {item.location}
                  </p>
                  <p style={{ fontSize: "0.94rem", color: "var(--ink2)", lineHeight: 1.72, marginBottom: "14px" }}>
                    {item.summary}
                  </p>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {item.skills.map((s) => (
                      <span
                        key={s}
                        style={{
                          fontSize: "0.76rem",
                          padding: "4px 10px",
                          borderRadius: "999px",
                          background: "var(--bg2)",
                          border: "1px solid var(--border)",
                          color: "var(--ink2)",
                          fontWeight: 500,
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Certifications */}
        <section style={{ padding: "64px 0" }}>
          <div className="container" style={{ maxWidth: "1080px", margin: "0 auto" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "32px",
              }}
            >
              <div>
                <h2 style={{ fontSize: "1.8rem", marginBottom: "20px" }}>Education</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {education.map((edu) => (
                    <div
                      key={edu.degree}
                      style={{
                        padding: "22px",
                        borderRadius: "var(--radius)",
                        background: "var(--surface)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <h3 style={{ fontSize: "1.06rem", marginBottom: "6px" }}>
                        {edu.degree}
                      </h3>
                      <p style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--indigo)", marginBottom: "4px" }}>
                        {edu.institution}
                      </p>
                      <p style={{ fontSize: "0.82rem", color: "var(--muted)", marginBottom: "8px" }}>
                        {edu.period}
                      </p>
                      <p style={{ fontSize: "0.9rem", color: "var(--ink2)", lineHeight: 1.65 }}>
                        {edu.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 style={{ fontSize: "1.8rem", marginBottom: "20px" }}>
                  Licenses &amp; Certifications
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {certifications.map((cert) => (
                    <div
                      key={cert.title}
                      style={{
                        padding: "22px",
                        borderRadius: "var(--radius)",
                        background: "var(--surface)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <h3 style={{ fontSize: "1.06rem", marginBottom: "6px" }}>
                        {cert.title}
                      </h3>
                      <p style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--indigo)", marginBottom: "4px" }}>
                        {cert.issuer}
                      </p>
                      <p style={{ fontSize: "0.84rem", color: "var(--muted)" }}>
                        {cert.issued}
                        {cert.credential ? ` · ${cert.credential}` : ""}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Skills & Causes */}
        <section style={{ padding: "56px 0", background: "var(--bg2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
          <div className="container" style={{ maxWidth: "1080px", margin: "0 auto" }}>
            <h2 style={{ fontSize: "1.8rem", marginBottom: "18px" }}>
              Core Expertise &amp; Technical Skills
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "36px" }}>
              {skills.map((skill) => (
                <span
                  key={skill}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "999px",
                    background: "var(--white)",
                    border: "1px solid var(--border)",
                    fontSize: "0.88rem",
                    fontWeight: 500,
                    color: "var(--ink)",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>

            <h3 style={{ fontSize: "1.2rem", marginBottom: "12px" }}>
              Causes Supported
            </h3>
            <p style={{ color: "var(--muted)", fontSize: "0.94rem", lineHeight: 1.7 }}>
              {causes.join(" · ")}
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section style={{ padding: "64px 0" }}>
          <div className="container" style={{ maxWidth: "1080px", margin: "0 auto" }}>
            <h2 style={{ fontSize: "1.85rem", marginBottom: "24px" }}>
              Frequently Asked Questions About Umesh Kumar
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "18px",
              }}
            >
              {faqs.map((f) => (
                <div
                  key={f.q}
                  style={{
                    padding: "22px",
                    borderRadius: "var(--radius)",
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <h3 style={{ fontSize: "1.05rem", marginBottom: "8px" }}>{f.q}</h3>
                  <p style={{ color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.65 }}>
                    {f.a}
                  </p>
                </div>
              ))}
            </div>

            <p style={{ marginTop: "28px", fontSize: "0.82rem", color: "var(--muted)" }}>
              Profile verified by {SITE.name} · Updated December 2026 ·{" "}
              <Link href="/countries/au" style={{ color: "var(--indigo)", fontWeight: 600 }}>
                Australia Academic Support Hub →
              </Link>{" "}
              ·{" "}
              <Link href="/contact" style={{ color: "var(--indigo)", fontWeight: 600 }}>
                Contact Our Team →
              </Link>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
