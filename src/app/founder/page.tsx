import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE, SITE_URL } from "@/lib/siteConfig";
import styles from "./page.module.css";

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
    skills: ["Search Engine Optimization (SEO)", "WordPress", "Editorial Strategy"],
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
    detail:
      "Technical foundation spanning C++, Python, software engineering principles, and analytical problem-solving.",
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

      <main className={styles.main}>
        {/* Hero */}
        <section className={styles.hero}>
          <div className={styles.container}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
              <Link href="/">Home</Link>
              <span aria-hidden="true">›</span>
              <Link href="/about">About</Link>
              <span aria-hidden="true">›</span>
              <span className={styles.breadcrumbCurrent}>Umesh Kumar</span>
            </nav>

            <div className={styles.heroGrid}>
              <div>
                <span className={`${styles.badge} ${styles.badgeGold}`}>
                  <span className={styles.badgeDot} aria-hidden="true" />
                  Official Founder Profile
                </span>

                <h1 className={styles.heroTitle}>
                  Umesh <span className="text-gradient">Kumar</span>
                </h1>

                <p className={styles.heroRole}>
                  Founder of Help With My Assignments &amp; Assigments Plus · Senior Content Writer &amp; Business Analytics Specialist
                </p>

                <div className={styles.metaRow}>
                  <span className={styles.metaPill}>📍 Bhiwani, Haryana, India</span>
                  <span className={styles.metaPill}>🎓 MCA (KUK) · BLIS (IGNOU)</span>
                  <span className={styles.metaPill}>📊 Power BI &amp; SEO</span>
                </div>

                <p className={styles.heroBio}>
                  Umesh Kumar combines expertise in{" "}
                  <strong>Management, Commerce, and Business Analytics tools like Power BI</strong>{" "}
                  with a strong technical foundation in <strong>HTML, CSS, and JavaScript</strong>.
                  He founded{" "}
                  <Link href="/">Help With My Assignments</Link> and{" "}
                  <a
                    href={ASSIGMENTS_PLUS_URL}
                    target="_blank"
                    rel="me noopener noreferrer"
                  >
                    Assigments Plus
                  </a>{" "}
                  to help students build clearer research, stronger academic writing, and practical analytical insight.
                </p>

                <div className={styles.heroActions}>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className={styles.btnPrimary}
                  >
                    Connect on LinkedIn →
                  </a>
                  <a
                    href={ASSIGMENTS_PLUS_URL}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className={styles.btnOutline}
                  >
                    Visit Assigments Plus
                  </a>
                  <Link href="/about" className={styles.btnOutline}>
                    About the Platform
                  </Link>
                </div>

                <div className={styles.quickStats}>
                  <div>
                    <span className={styles.quickStatValue}>2</span>
                    <span className={styles.quickStatLabel}>Founded Platforms</span>
                  </div>
                  <div>
                    <span className={styles.quickStatValue}>4+ Yrs</span>
                    <span className={styles.quickStatLabel}>Content Experience</span>
                  </div>
                  <div>
                    <span className={styles.quickStatValue}>2026</span>
                    <span className={styles.quickStatLabel}>PMI &amp; Excel AI Certs</span>
                  </div>
                </div>
              </div>

              <div className={styles.portraitWrap}>
                <div className={styles.portraitBackdrop} aria-hidden="true" />
                <div className={styles.portraitFrame}>
                  <Image
                    src="/images/umesh-kumar-founder.webp"
                    alt="Umesh Kumar, Founder of Help With My Assignments and Assigments Plus"
                    width={800}
                    height={1200}
                    priority
                    className={styles.portraitImage}
                  />
                </div>
                <div className={styles.portraitCard}>
                  <div>
                    <span className={styles.portraitCardName}>Umesh Kumar</span>
                    <span className={styles.portraitCardSub}>He/Him · Founder</span>
                  </div>
                  <span className={styles.verifiedPill}>Verified Profile</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Platforms Founded */}
        <section className={styles.sectionAlt}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.badge}>Founded Ventures</span>
              <h2 className={styles.sectionTitle}>Platforms Built by Umesh Kumar</h2>
              <p className={styles.sectionDesc}>
                Two student-focused academic platforms centered on clarity, structured research, and ethical learning support.
              </p>
            </div>

            <div className={styles.venturesGrid}>
              <article className={styles.ventureCard}>
                <span className={styles.ventureTag}>Global Platform</span>
                <h3 className={styles.ventureTitle}>Help With My Assignments</h3>
                <p className={styles.ventureText}>
                  Academic support platform offering ethical 1-on-1 tutoring, proofreading, draft feedback, referencing coaching (AGLC4, APA 7th, Harvard), and free study guides for university learners worldwide — including a dedicated Australian support hub.
                </p>
                <Link href="/" className={styles.ventureLink}>
                  Visit helpwithmyassignments.com →
                </Link>
              </article>

              <article className={`${styles.ventureCard} ${styles.ventureCardAlt}`}>
                <span className={styles.ventureTag}>India &amp; Global</span>
                <h3 className={styles.ventureTitle}>Assigments Plus</h3>
                <p className={styles.ventureText}>
                  Academic guidance and study-resource platform founded by Umesh Kumar to help students strengthen subject clarity, research organization, and analytical writing across business, commerce, and technology.
                </p>
                <a
                  href={ASSIGMENTS_PLUS_URL}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className={styles.ventureLink}
                >
                  Visit assigmentsplus.in →
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* About & Philosophy */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.aboutCard}>
              <div>
                <span className={`${styles.badge} ${styles.badgeGold}`}>Background &amp; Approach</span>
                <h2 className={styles.sectionTitle}>Where Analytics Meets Clear Writing</h2>
                <p className={styles.aboutText}>
                  Umesh Kumar&apos;s work sits at the intersection of analytical research, clear communication, and modern digital tools. He focuses on turning data-driven insights and structured storytelling into practical reports, guides, and learning resources across Commerce, Management, and Business Analytics.
                </p>
                <p className={styles.aboutText}>
                  Committed to continuous learning and ethical academic support, Umesh integrates modern tools — including Power BI, Microsoft Excel automation, WordPress, SEO, and responsible generative AI workflows — while keeping human critical thinking and authorship at the centre of every project.
                </p>
              </div>

              <aside className={styles.highlightPanel}>
                <h3 className={styles.highlightPanelTitle}>Core Focus Areas</h3>
                <ul className={styles.highlightList}>
                  <li>
                    <span className={styles.highlightCheck} aria-hidden="true">✦</span>
                    <span>Commerce, Management &amp; Business Analytics research</span>
                  </li>
                  <li>
                    <span className={styles.highlightCheck} aria-hidden="true">✦</span>
                    <span>Data visualization &amp; automation with Power BI and Excel</span>
                  </li>
                  <li>
                    <span className={styles.highlightCheck} aria-hidden="true">✦</span>
                    <span>Search Engine Optimization (SEO), WordPress &amp; web technologies</span>
                  </li>
                  <li>
                    <span className={styles.highlightCheck} aria-hidden="true">✦</span>
                    <span>Information organization, digital archiving &amp; ethical study support</span>
                  </li>
                </ul>
              </aside>
            </div>
          </div>
        </section>

        {/* Experience Timeline */}
        <section className={styles.sectionAlt}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.badge}>Career Journey</span>
              <h2 className={styles.sectionTitle}>Professional Experience</h2>
              <p className={styles.sectionDesc}>
                Hands-on writing, SEO, and academic research experience supporting learners and organizations across India, Australia, and the United Kingdom.
              </p>
            </div>

            <div className={styles.timeline}>
              {experience.map((item) => (
                <article key={`${item.org}-${item.period}`} className={styles.timelineItem}>
                  <span className={styles.timelineDot} aria-hidden="true" />
                  <div className={styles.timelineCard}>
                    <div className={styles.timelineTop}>
                      <h3 className={styles.timelineRole}>
                        {item.role} — {item.org}
                      </h3>
                      <span className={styles.timelinePeriod}>{item.period}</span>
                    </div>
                    <p className={styles.timelineMeta}>{item.location}</p>
                    <p className={styles.timelineSummary}>{item.summary}</p>
                    <div className={styles.tagRow}>
                      {item.skills.map((s) => (
                        <span key={s} className={styles.tag}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Certifications */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.twoCol}>
              <div>
                <span className={styles.badge}>Academic Foundation</span>
                <h2 className={styles.sectionTitle}>Education</h2>
                <div className={styles.stack}>
                  {education.map((edu) => (
                    <div key={edu.degree} className={styles.credCard}>
                      <h3 className={styles.credTitle}>{edu.degree}</h3>
                      <p className={styles.credIssuer}>{edu.institution}</p>
                      <p className={styles.credPeriod}>{edu.period}</p>
                      <p className={styles.credDetail}>{edu.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <span className={`${styles.badge} ${styles.badgeGold}`}>Verified Learning</span>
                <h2 className={styles.sectionTitle}>Licenses &amp; Certifications</h2>
                <div className={styles.stack}>
                  {certifications.map((cert) => (
                    <div key={cert.title} className={styles.credCard}>
                      <h3 className={styles.credTitle}>{cert.title}</h3>
                      <p className={styles.credIssuer}>{cert.issuer}</p>
                      <p className={styles.credPeriod}>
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

        {/* Skills & Causes */}
        <section className={styles.sectionAlt}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.badge}>Capabilities</span>
              <h2 className={styles.sectionTitle}>Core Expertise &amp; Technical Skills</h2>
            </div>

            <div className={styles.skillsGrid}>
              {skills.map((skill) => (
                <span key={skill} className={styles.skillChip}>
                  {skill}
                </span>
              ))}
            </div>

            <div className={styles.causesBox}>
              <p className={styles.causesTitle}>Causes Supported</p>
              <p className={styles.causesText}>{causes.join(" · ")}</p>
            </div>
          </div>
        </section>

        {/* FAQ + Dark Editorial CTA */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={`${styles.sectionHeader} ${styles.sectionHeaderCenter}`}>
              <span className={styles.badge}>Profile FAQ</span>
              <h2 className={styles.sectionTitle}>Frequently Asked Questions About Umesh Kumar</h2>
            </div>

            <div className={styles.faqGrid}>
              {faqs.map((f) => (
                <div key={f.q} className={styles.faqCard}>
                  <h3 className={styles.faqQ}>{f.q}</h3>
                  <p className={styles.faqA}>{f.a}</p>
                </div>
              ))}
            </div>

            <div className={styles.ctaCard}>
              <h2 className={styles.ctaTitle}>Connect With Umesh Kumar &amp; Our Team</h2>
              <p className={styles.ctaText}>
                Have a question about ethical academic support, tutoring, draft feedback, or a collaboration? Reach out on LinkedIn or send a quick message through our contact page.
              </p>
              <div className={styles.ctaButtons}>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className={styles.ctaBtnLight}
                >
                  LinkedIn Profile →
                </a>
                <Link href="/contact" className={styles.ctaBtnGhost}>
                  Contact Our Team
                </Link>
                <Link href="/countries/au" className={styles.ctaBtnGhost}>
                  Australia Support Hub
                </Link>
              </div>
            </div>

            <p className={styles.verifiedFootnote}>
              Profile verified by {SITE.name} · Updated December 2026 ·{" "}
              <Link href="/about">About Help With My Assignments</Link> ·{" "}
              <Link href="/assignment-writing-service">Academic Support Hub</Link>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
