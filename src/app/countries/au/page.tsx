import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import PricingCalculator from "@/components/PricingCalculator";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE, SITE_URL } from "@/lib/siteConfig";
import styles from "./page.module.css";

const PAGE_URL = `${SITE_URL}/countries/au`;
const OG_IMAGE = `${SITE_URL}/images/blog/campus.webp`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    absolute:
      "Academic Writing Support & Tutoring Australia | Help With My Assignments",
  },
  description:
    "Ethical academic support for Australian students: 1-on-1 tutoring, proofreading, referencing guidance, research support, and feedback on your own draft.",
  keywords: [
    "academic writing support australia",
    "online tutoring australia university",
    "academic proofreading australia",
    "essay feedback service australia",
    "aglc referencing help",
    "apa 7 referencing help australia",
    "law study support australia",
    "nursing study support australia",
    "study skills coaching australia",
    "university tutoring sydney melbourne brisbane perth",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: {
    canonical: PAGE_URL,
    languages: {
      "en-AU": PAGE_URL,
    },
  },
  openGraph: {
    title:
      "Academic Writing Support and Tutoring Australia | Help With My Assignments",
    description:
      "Ethical tutoring, essay feedback, proofreading, and referencing guidance for students across Australian universities. 24/7 support across AEST, AEDT, and AWST.",
    url: PAGE_URL,
    siteName: SITE.name,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Ethical Academic Writing Support for Australian Students",
      },
    ],
    locale: "en_AU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Academic Writing Support and Tutoring Australia",
    description:
      "1-on-1 tutoring, draft feedback, proofreading, and AGLC/APA 7 referencing coaching for Australian university students.",
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "education",
  other: {
    "geo.region": "AU",
    "geo.placename": "Australia",
  },
};

const supportServices = [
  {
    href: "/countries/au/tutoring",
    icon: "🎓",
    title: "Online Tutoring Australia",
    description:
      "1-on-1 subject coaching to unpack assessment rubrics, clarify tough concepts, and plan your arguments step by step.",
    tag: "Concept & Rubric Coaching",
  },
  {
    href: "/countries/au/academic-proofreading",
    icon: "✏️",
    title: "Academic Proofreading",
    description:
      "Line-level grammar, clarity, Australian English spelling, and formatting checks on drafts you wrote yourself.",
    tag: "Editing & Clarity",
  },
  {
    href: "/countries/au/essay-feedback",
    icon: "📝",
    title: "Essay Draft Feedback",
    description:
      "Detailed margin comments on thesis strength, paragraph flow, critical analysis, and evidence integration before you submit.",
    tag: "Developmental Review",
  },
  {
    href: "/countries/au/referencing-help",
    icon: "📚",
    title: "Referencing Help (AGLC, APA 7, Harvard)",
    description:
      "Hands-on citation checking and coaching for AGLC4, APA 7th, Australian Harvard, Chicago, and Vancouver reference lists.",
    tag: "Citation Accuracy",
  },
  {
    href: "/countries/au/law-study-support",
    icon: "⚖️",
    title: "Law Study Support Australia",
    description:
      "IRAC problem-question coaching, statutory interpretation walkthroughs, case-reading skills, and AGLC4 guidance.",
    tag: "LLB & JD Support",
  },
  {
    href: "/countries/au/nursing-study-support",
    icon: "🏥",
    title: "Nursing Study Support Australia",
    description:
      "Coaching on clinical reflection frameworks, evidence-based practice reviews, PICOT questions, and APA 7 nursing essays.",
    tag: "Bachelor & Master of Nursing",
  },
];

const auGuides = [
  {
    href: "/blog/how-to-write-a-law-essay-in-australia",
    category: "Law",
    title: "How to Write a Law Essay in Australia: Structure, Cases & Tips",
    desc: "Step-by-step guide to framing a legal thesis, applying Australian authorities, and avoiding descriptive summaries.",
  },
  {
    href: "/blog/aglc-referencing-guide",
    category: "Referencing",
    title: "AGLC4 Referencing Guide for Australian Law Students",
    desc: "Practical examples for citing Australian cases, legislation, journal articles, and pinpoint references in AGLC4.",
  },
  {
    href: "/blog/how-to-structure-a-nursing-assignment",
    category: "Nursing",
    title: "How to Structure a Nursing Assignment Using Clinical Evidence",
    desc: "How to align care plans, Gibbs' reflective cycle, and literature reviews with Australian marking rubrics.",
  },
  {
    href: "/blog/apa-7-referencing-guide-australia",
    category: "Referencing",
    title: "APA 7th Referencing Guide for Australian University Students",
    desc: "Practical rules for in-text citations, corporate authors, clinical guidelines, and reference lists.",
  },
  {
    href: "/blog/academic-integrity-guide-australian-universities",
    category: "Academic Integrity",
    title: "Academic Integrity Guide for Australian Universities",
    desc: "Clear guide on ethical tutoring, proofreading boundaries, referencing, and responsible AI disclosures.",
  },
];

const whoThisIsFor = [
  {
    title: "First-Year & Transitioning Students",
    desc: "Learn how Australian university marking rubrics, academic tone, and APA 7 or Harvard referencing actually work.",
  },
  {
    title: "International & EAL Students",
    desc: "Strengthen sentence clarity, academic vocabulary, and Australian English conventions without losing your own voice.",
  },
  {
    title: "Busy Postgrad & Working Professionals",
    desc: "Turn scattered lecture notes and early drafts into coherent arguments with structured feedback and study planning.",
  },
  {
    title: "Law, Nursing & MBA Candidates",
    desc: "Get discipline-specific coaching on IRAC problem questions, AGLC4 footnotes, clinical reflections, and case frameworks.",
  },
];

const australianUniversities = [
  { name: "University of Sydney", logo: "/auuniversities/usyd.png", alt: "University of Sydney logo" },
  { name: "University of Melbourne", logo: "/auuniversities/melbourne.png", alt: "University of Melbourne logo" },
  { name: "UNSW Sydney", logo: "/auuniversities/unsw.png", alt: "UNSW Sydney logo" },
  { name: "Australian National University", logo: "/auuniversities/anu.png", alt: "Australian National University logo" },
  { name: "Monash University", logo: "/auuniversities/Monash.png", alt: "Monash University logo" },
  { name: "University of Queensland", logo: "/auuniversities/uq.png", alt: "University of Queensland logo" },
  { name: "University of Western Australia", logo: "/auuniversities/uwa.png", alt: "University of Western Australia logo" },
  { name: "University of Adelaide", logo: "/auuniversities/adelaide.png", alt: "University of Adelaide logo" },
  { name: "University of Technology Sydney", logo: "/auuniversities/uts.png", alt: "UTS logo" },
  { name: "Macquarie University", logo: "/auuniversities/macquarie.png", alt: "Macquarie University logo" },
  { name: "RMIT University", logo: "/auuniversities/rmit.png", alt: "RMIT University logo" },
  { name: "Curtin University", logo: "/auuniversities/curtin.png", alt: "Curtin University logo" },
  { name: "Queensland University of Technology", logo: "/auuniversities/qut.png", alt: "QUT logo" },
  { name: "Deakin University", logo: "/auuniversities/deakin.png", alt: "Deakin University logo" },
  { name: "Griffith University", logo: "/auuniversities/griffith.png", alt: "Griffith University logo" },
  { name: "La Trobe University", logo: "/auuniversities/latrobe.png", alt: "La Trobe University logo" },
];

const auFaqs = [
  {
    q: "How does your academic support stay aligned with Australian academic integrity standards?",
    a: "We focus strictly on tutoring, draft feedback, proofreading, referencing guidance, and study planning. We do not complete assessed work for students to submit as their own, and you always retain full authorship and control over your final submission.",
  },
  {
    q: "What is the difference between proofreading and rewriting?",
    a: "Academic proofreading fixes surface-level errors — grammar, punctuation, Australian English spelling, consistency, and citation formatting — while keeping your ideas, structure, and voice intact. For deeper argument issues, we provide developmental feedback notes so you can revise the draft yourself.",
  },
  {
    q: "Do you support Australian referencing styles like AGLC4, APA 7th, and Harvard?",
    a: "Yes. Our referencing coaches regularly review AGLC4 footnotes and bibliographies for law, APA 7th for nursing, psychology, and education, Australian Harvard for business and humanities, plus Chicago, IEEE, and Vancouver.",
  },
  {
    q: "What happens in a feedback or tutoring session?",
    a: "You share your assessment rubric, draft or topic outline, and key questions. A subject specialist reviews your work and delivers structured comments, annotated guidance, or a live walkthrough showing exactly how to strengthen analysis, evidence, and structure.",
  },
  {
    q: "Do you support students across Australian time zones?",
    a: `Yes. Our support team operates 24/7 across AEST, AEDT, ACST, and AWST, covering students in Sydney, Melbourne, Brisbane, Perth, Adelaide, Canberra, Hobart, and Darwin. Reach us via our contact form or on ${SITE.phone}.`,
  },
  {
    q: "How is pricing calculated in AUD?",
    a: "Pricing is transparent in AUD and depends on your support type, word or slide count, academic level, and requested turnaround. Use the calculator on this page for an instant estimate before booking.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Ethical Academic Writing Support and Tutoring Australia",
      serviceType: "Academic Tutoring, Proofreading, Essay Feedback & Referencing Support",
      description:
        "Ethical academic writing support for Australian university students, including 1-on-1 tutoring, draft feedback, proofreading, and AGLC4/APA 7 referencing coaching.",
      url: PAGE_URL,
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      areaServed: {
        "@type": "Country",
        name: "Australia",
      },
      telephone: SITE.phone,
      email: SITE.supportEmail,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Australian Academic Support Services",
        itemListElement: supportServices.map((s) => ({
          "@type": "Offer",
          url: `${SITE_URL}${s.href}`,
          itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.description,
            url: `${SITE_URL}${s.href}`,
          },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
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
          name: "Australia Academic Support",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: auFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  ],
};

export default function AustralianHomePage() {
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
          <div className={styles.heroBackground}>
            <div className={styles.heroPattern}></div>
            <div className={styles.heroOverlay}></div>
          </div>

          <div className={styles.heroContent}>
            <div className={styles.container}>
              <div className={styles.heroGrid}>
                <div className={styles.heroText}>
                  <div className={styles.badge}>
                    <span className={styles.australiaFlag} aria-hidden="true">🇦🇺</span>
                    <span className={styles.badgeText}>
                      Academic Support for Australian Universities
                    </span>
                  </div>

                  <h1 className={styles.heroTitle}>
                    Ethical Academic Support{" "}
                    <span className={styles.highlight}>for Australian Students</span>
                  </h1>

                  <p className={styles.heroDescription}>
                    Build stronger arguments and keep full authorship with 1-on-1
                    tutoring, proofreading, referencing guidance (AGLC4, APA 7th,
                    Harvard), research support, and feedback on your own draft.
                  </p>

                  <div className={styles.heroStats}>
                    <div className={styles.statItem}>
                      <span className={styles.statNumber}>24/7</span>
                      <span className={styles.statLabel}>AEST / AWST Support</span>
                    </div>
                    <div className={styles.statDivider}></div>
                    <div className={styles.statItem}>
                      <span className={styles.statNumber}>100+</span>
                      <span className={styles.statLabel}>Subject Areas</span>
                    </div>
                    <div className={styles.statDivider}></div>
                    <div className={styles.statItem}>
                      <span className={styles.statNumber}>7+</span>
                      <span className={styles.statLabel}>Citation Styles</span>
                    </div>
                  </div>
                  <p style={{ fontSize: "0.78rem", color: "var(--muted2)", marginTop: "-14px" }}>
                    International support line (English, 24/7 AEST/AEDT/AWST) · {SITE.trustStats.updatedNote}
                  </p>

                  <div className={styles.heroCta}>
                    <Link href="/contact" className={styles.primaryButton}>
                      Get Feedback on Your Draft
                    </Link>
                    <Link href="/countries/au/tutoring" className={styles.phoneButton}>
                      Book Online Tutoring
                    </Link>
                  </div>

                  <div className={styles.trustBadges}>
                    <div className={styles.trustItem}>
                      <span className={styles.trustIcon}>✓</span>
                      <span>You Keep Authorship</span>
                    </div>
                    <div className={styles.trustItem}>
                      <span className={styles.trustIcon}>✓</span>
                      <span>AGLC4 · APA 7 · Harvard</span>
                    </div>
                    <div className={styles.trustItem}>
                      <span className={styles.trustIcon}>✓</span>
                      <span>24/7 AEST / AEDT / AWST</span>
                    </div>
                  </div>
                </div>

                <div className={styles.heroVisual}>
                  <div className={styles.calculatorWrapper}>
                    <Suspense
                      fallback={
                        <div className={styles.calculatorSkeleton}>
                          Loading calculator...
                        </div>
                      }
                    >
                      <PricingCalculator />
                    </Suspense>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Academic Integrity Statement */}
        <section
          aria-labelledby="integrity-heading"
          style={{
            padding: "48px 0",
            background: "var(--bg2)",
            borderTop: "1px solid var(--border)",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <div className={styles.container}>
            <div
              style={{
                maxWidth: "960px",
                margin: "0 auto",
                padding: "28px 32px",
                borderRadius: "var(--radius-lg)",
                background: "rgba(255,255,255,0.85)",
                border: "1px solid rgba(99,91,255,0.22)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <h2
                id="integrity-heading"
                style={{
                  fontSize: "1.35rem",
                  marginBottom: "10px",
                  color: "var(--ink)",
                }}
              >
                Our Academic Integrity Commitment
              </h2>
              <p style={{ color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.75 }}>
                We provide <strong>tutoring, draft feedback, proofreading, referencing coaching, and study planning</strong> — never completed assessed work for submission. You remain the sole author of every essay, report, or presentation you hand in, so you can learn the material confidently and comply with your university&apos;s academic integrity policy.
              </p>
            </div>
          </div>
        </section>

        {/* University Logos */}
        <section className={styles.universities}>
          <div className={styles.container}>
            <p className={styles.universitiesTagline}>
              Supporting learners studying at universities across Australia
            </p>
            <div className={styles.universitiesMarquee}>
              <div className={styles.universitiesTrack}>
                {australianUniversities.map((uni, index) => (
                  <div key={index} className={styles.universityLogo}>
                    <Image
                      src={uni.logo}
                      alt={uni.alt}
                      width={120}
                      height={60}
                      style={{ objectFit: "contain" }}
                      className={styles.universityImage}
                    />
                  </div>
                ))}
                {australianUniversities.map((uni, index) => (
                  <div key={`dup-${index}`} className={styles.universityLogo}>
                    <Image
                      src={uni.logo}
                      alt={uni.alt}
                      width={120}
                      height={60}
                      style={{ objectFit: "contain" }}
                      className={styles.universityImage}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Dedicated AU Ethical Support Pages */}
        <section className={styles.services} aria-labelledby="au-services-heading">
          <div className={styles.container}>
            <h2 id="au-services-heading" className={styles.sectionTitle}>
              Academic Support Services in Australia
            </h2>
            <p className={styles.sectionSubtitle}>
              Choose targeted, ethical support matched to where you are in your draft
            </p>

            <div className={styles.servicesGrid}>
              {supportServices.map((service) => (
                <Link
                  href={service.href}
                  key={service.href}
                  className={styles.serviceCard}
                >
                  <div style={{ fontSize: "1.6rem" }} aria-hidden="true">
                    {service.icon}
                  </div>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceDescription}>{service.description}</p>
                  <span className={styles.servicePrice}>
                    {service.tag} →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Who This Is For */}
        <section className={styles.features} aria-labelledby="who-heading">
          <div className={styles.container}>
            <h2 id="who-heading" className={styles.sectionTitle}>
              Who This Is For
            </h2>
            <p className={styles.sectionSubtitle}>
              Practical coaching for real study goals across undergraduate and postgraduate degrees
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "20px",
              }}
            >
              {whoThisIsFor.map((item) => (
                <div key={item.title} className={styles.featureCard}>
                  <h3 className={styles.featureTitle}>{item.title}</h3>
                  <p className={styles.featureDescription}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Free Australian Study Guides */}
        <section className={styles.services} aria-labelledby="au-guides-heading">
          <div className={styles.container}>
            <h2 id="au-guides-heading" className={styles.sectionTitle}>
              Free Australian Study &amp; Referencing Guides
            </h2>
            <p className={styles.sectionSubtitle}>
              Learn proven structures for Australian university assessments
            </p>

            <div className={styles.servicesGrid}>
              {auGuides.map((guide) => (
                <Link
                  href={guide.href}
                  key={guide.href}
                  className={styles.serviceCard}
                >
                  <span
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: "var(--indigo)",
                    }}
                  >
                    {guide.category} Guide
                  </span>
                  <h3 className={styles.serviceTitle}>{guide.title}</h3>
                  <p className={styles.serviceDescription}>{guide.desc}</p>
                  <span className={styles.servicePrice}>Read Guide →</span>
                </Link>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: "32px", display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/assignment-writing-service" className={styles.phoneButton}>
                All Assignment Support &amp; Tutoring →
              </Link>
              <Link href="/law-assignment-writing-service" className={styles.phoneButton}>
                Law Study &amp; AGLC4 Support →
              </Link>
              <Link href="/blog/how-to-improve-an-assignment-draft" className={styles.phoneButton}>
                How to Improve an Academic Draft →
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className={styles.faq} aria-labelledby="au-faq-heading">
          <div className={styles.container}>
            <h2 id="au-faq-heading" className={styles.sectionTitle}>
              Frequently Asked Questions
            </h2>
            <p className={styles.sectionSubtitle}>
              Clear answers on ethics, proofreading boundaries, referencing, and support hours
            </p>

            <div className={styles.faqGrid}>
              {auFaqs.map((item) => (
                <div key={item.q} className={styles.faqItem}>
                  <h3 className={styles.faqQuestion}>{item.q}</h3>
                  <p className={styles.faqAnswer}>{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className={styles.cta}>
          <div className={styles.container}>
            <div className={styles.ctaContent}>
              <h2 className={styles.ctaTitle}>
                Get Ethical Feedback on Your Next Draft
              </h2>
              <p className={styles.ctaText}>
                Book ethical tutoring, draft feedback, proofreading, or AGLC4/APA 7
                referencing coaching. International Support Line (24/7 AEST/AEDT/AWST):{" "}
                {SITE.phone}.
              </p>
              <div className={styles.ctaButtons}>
                <Link href="/contact" className={styles.ctaPrimary}>
                  Get Feedback on Your Draft
                </Link>
                <Link href="/countries/au/tutoring" className={styles.ctaSecondary}>
                  Book Online Tutoring
                </Link>
              </div>
              <div className={styles.ctaTrust}>
                <span>✓ You Retain Full Authorship</span>
                <span>✓ Ethical Proofreading &amp; Feedback</span>
                <span>✓ {SITE.trustStats.updatedNote}</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
