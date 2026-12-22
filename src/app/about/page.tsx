import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IntegrityBanner from "@/components/IntegrityBanner";
import { SITE, SITE_URL } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "About Us | Ethical Academic Support & Tutoring",
  description:
    "Learn about Help With My Assignments, founded by Umesh Kumar. Ethical tutoring, proofreading, referencing guidance (AGLC4, APA 7th, Harvard), and draft feedback across 100+ subjects.",
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: `About Us | ${SITE.name}`,
    description:
      "Meet founder Umesh Kumar and explore our ethical mission: tutoring, proofreading, draft feedback, and referencing guidance.",
    url: `${SITE_URL}/about`,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/umesh-kumar-founder.webp`,
        width: 800,
        height: 1200,
        alt: "Umesh Kumar, Founder of Help With My Assignments",
      },
    ],
  },
};

const AwardIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M12 15L8 21L12 18L16 21L12 15Z" />
    <circle cx="12" cy="8" r="6" />
  </svg>
);

const UsersIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <circle cx="9" cy="8" r="4" />
    <circle cx="15" cy="8" r="4" />
    <path d="M5 18v2M19 18v2M3 18h18v-2a7 7 0 0 0-14 0v2" />
  </svg>
);

const GlobeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const ClockIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
    <path d="M20 6L9 17L4 12" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const regions = [
  {
    flag: "🇦🇺",
    name: "Australia",
    href: "/countries/au",
    items: [
      "AGLC4, APA 7th & Australian Harvard",
      "Ethical tutoring & draft feedback",
      "Australian English conventions",
      "Law & nursing study support hubs",
    ],
  },
  {
    flag: "🇬🇧",
    name: "United Kingdom",
    href: "/countries/uk",
    items: [
      "UK Harvard, OSCOLA & MHRA",
      "British English proofreading",
      "Essay structure & rubric coaching",
      "Dissertation planning support",
    ],
  },
  {
    flag: "🇺🇸",
    name: "United States",
    href: "/countries/us",
    items: [
      "APA 7th, MLA 9th, Chicago & Bluebook",
      "US English editing & clarity checks",
      "Research paper outline coaching",
      "24/7 support across US time zones",
    ],
  },
  {
    flag: "🇨🇦",
    name: "Canada",
    href: "/countries/ca",
    items: [
      "APA 7th, MLA, Chicago & McGill Guide",
      "Canadian English conventions",
      "Citation accuracy & draft review",
      "Business, nursing & IT coaching",
    ],
  },
  {
    flag: "🇳🇿",
    name: "New Zealand",
    href: "/countries/nz",
    items: [
      "APA 7th, Harvard & NZLSG",
      "NZ English proofreading support",
      "Structured feedback on drafts",
      "AEST / NZST friendly hours",
    ],
  },
  {
    flag: "🇦🇪",
    name: "UAE & India",
    href: "/countries/in",
    items: [
      "APA 7th, IEEE, Harvard & MLA",
      "Support for EAL & international learners",
      "Clear academic tone & formatting",
      "Direct support in English 24/7",
    ],
  },
];

const timeline = [
  {
    year: "2022",
    title: "Supporting Australian University Standards",
    text: "Deepened hands-on academic content and referencing work focused on Australian university rubrics, reports, case studies, and structured research.",
  },
  {
    year: "2023",
    title: "Expansion Across UK & International Disciplines",
    text: "Broadened subject guidance spanning Commerce, Management, Business Analytics, Power BI, and technical disciplines for global students.",
  },
  {
    year: "2025",
    title: "SEO, Analytics & Study Resource Publishing",
    text: "Launched structured editorial workflows and practical referencing guides covering AGLC4, APA 7th, nursing evidence reviews, and draft revision.",
  },
  {
    year: "2026",
    title: "Ethical Support-First Platform",
    text: "Unified every service page around one clear promise: 1-on-1 tutoring, proofreading, referencing guidance, research support, and feedback on your own draft.",
  },
];

const teamTeams = [
  {
    initials: "UK",
    name: "Umesh Kumar",
    role: "Founder & Editorial Lead",
    bio: "Founder of Help With My Assignments and Assigments Plus. MCA (KUK) & BLIS (IGNOU), specializing in Management, Commerce, Business Analytics (Power BI), SEO, and web technologies.",
    href: "/founder",
    cta: "View Full Founder Profile →",
  },
  {
    initials: "ET",
    name: "Subject Tutoring Team",
    role: "1-on-1 Coaching & Concept Support",
    bio: "Discipline-aligned tutors helping students unpack marking rubrics, structure arguments, and build independent confidence across law, nursing, MBA, IT, and finance.",
    href: "/countries/au/tutoring",
    cta: "Explore Online Tutoring →",
  },
  {
    initials: "ED",
    name: "Editorial & Referencing Team",
    role: "Proofreading & Citation Coaching",
    bio: "Careful reviewers focused on Australian/UK/US English clarity, paragraph flow, and citation consistency across AGLC4, APA 7th, Harvard, OSCOLA, and Bluebook.",
    href: "/countries/au/referencing-help",
    cta: "Explore Referencing Help →",
  },
];

export default function AboutPage() {
  return (
    <main className={styles.main}>
      <Navbar />

      {/* Hero Section */}
      <section className={styles.aboutHero}>
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <span className={`${styles.badge} ${styles.badgeGold}`}>Our Story</span>
            <h1 className={styles.heroTitle}>
              Ethical Academic Support, <span className="text-gradient">Built for Real Learning</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Help With My Assignments is dedicated to helping students write clearer, stronger,
              and properly referenced work — through 1-on-1 tutoring, proofreading, referencing
              guidance, research support, and constructive feedback on your own draft.
            </p>

            <div className={styles.heroStats}>
              <div className={styles.heroStat}>
                <span className={styles.heroStatValue}>24/7</span>
                <span className={styles.heroStatLabel}>Student Support</span>
              </div>
              <div className={styles.heroStat}>
                <span className={styles.heroStatValue}>100+</span>
                <span className={styles.heroStatLabel}>Subject Areas</span>
              </div>
              <div className={styles.heroStat}>
                <span className={styles.heroStatValue}>7+</span>
                <span className={styles.heroStatLabel}>Citation Styles</span>
              </div>
              <div className={styles.heroStat}>
                <span className={styles.heroStatValue}>7</span>
                <span className={styles.heroStatLabel}>Regions Served</span>
              </div>
            </div>

            <div
              style={{
                marginTop: "32px",
                display: "flex",
                gap: "14px",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <Link href="/founder" className={`${styles.btn} ${styles.btnPrimary} ${styles.btnLg}`}>
                Meet Founder — Umesh Kumar
                <ArrowRightIcon />
              </Link>
              <Link href="/countries/au" className={`${styles.btn} ${styles.btnOutline} ${styles.btnLg}`}>
                Australia Support Hub
              </Link>
            </div>
          </div>
        </div>
        <div className={styles.heroBg}>
          <div className={`${styles.heroOrb} ${styles.heroOrb1}`}></div>
          <div className={`${styles.heroOrb} ${styles.heroOrb2}`}></div>
          <div className={`${styles.heroOrb} ${styles.heroOrb3}`}></div>
        </div>
      </section>

      {/* Founder Spotlight */}
      <section
        style={{
          padding: "76px 0",
          background: "var(--bg2)",
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
        }}
        aria-labelledby="founder-spotlight-heading"
      >
        <div className={styles.container}>
          <div
            style={{
              maxWidth: "1040px",
              margin: "0 auto",
              padding: "36px",
              borderRadius: "28px",
              background: "var(--white)",
              border: "1px solid var(--border)",
              boxShadow: "var(--shadow-lg)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
              gap: "40px",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", justifyContent: "center", position: "relative" }}>
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  maxWidth: "290px",
                  aspectRatio: "3 / 4",
                  borderRadius: "24px",
                  overflow: "hidden",
                  background: "radial-gradient(ellipse 80% 55% at 50% 20%, #ffffff 0%, #efece6 70%, #e4dfd4 100%)",
                  border: "1px solid rgba(196, 157, 72, 0.3)",
                  boxShadow: "var(--shadow-md)",
                }}
              >
                <Image
                  src="/images/umesh-kumar-founder.webp"
                  alt="Umesh Kumar, Founder of Help With My Assignments and Assigments Plus"
                  width={580}
                  height={773}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "top center",
                    display: "block",
                  }}
                />
              </div>
            </div>

            <div>
              <span className={`${styles.badge} ${styles.badgeGold}`}>Founder Spotlight</span>
              <h2
                id="founder-spotlight-heading"
                className={styles.sectionTitle}
                style={{ marginBottom: "12px" }}
              >
                Meet Umesh Kumar
              </h2>
              <p
                style={{
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: "var(--indigo)",
                  marginBottom: "14px",
                }}
              >
                Founder of Help With My Assignments &amp; Assigments Plus · Bhiwani, Haryana, India
              </p>
              <p className={styles.missionText} style={{ marginBottom: "22px" }}>
                Umesh Kumar is a Senior Content Writer with expertise in Management, Commerce,
                Business Analytics (Power BI), SEO, and web technologies. Holding an MCA from
                Kurukshetra University (KUK) and a BLIS from IGNOU, Delhi, he founded both
                platforms to make clear, structured, and ethical academic guidance accessible
                to students worldwide.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <Link href="/founder" className={`${styles.btn} ${styles.btnPrimary}`}>
                  View Founder Profile →
                </Link>
                <a
                  href="https://www.linkedin.com/in/umeshkumarmalik/"
                  target="_blank"
                  rel="me noopener noreferrer"
                  className={`${styles.btn} ${styles.btnOutline}`}
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className={styles.missionSection}>
        <div className={styles.container}>
          <div className={styles.missionGrid}>
            <div className={styles.missionContent}>
              <span className={styles.badge}>Our Mission</span>
              <h2 className={styles.sectionTitle}>Helping Students Keep Authorship &amp; Build Skill</h2>
              <p className={styles.missionText}>
                We believe every student deserves practical, transparent coaching — whether
                unpacking a tricky rubric, mastering AGLC4 footnotes, improving paragraph flow,
                or checking citations before submission. You always remain the sole author of
                your coursework.
              </p>
              <div className={styles.missionFeatures}>
                <div className={styles.missionFeature}>
                  <span className={styles.missionFeatureIcon}><CheckIcon /></span>
                  <span>Regional citation styles (AGLC4, APA 7th, Harvard, OSCOLA, MLA, Bluebook)</span>
                </div>
                <div className={styles.missionFeature}>
                  <span className={styles.missionFeatureIcon}><CheckIcon /></span>
                  <span>Clear draft feedback &amp; line-level proofreading with tracked changes</span>
                </div>
                <div className={styles.missionFeature}>
                  <span className={styles.missionFeatureIcon}><CheckIcon /></span>
                  <span>24/7 support across AEST, AEDT, AWST, GMT, and North American time zones</span>
                </div>
                <div className={styles.missionFeature}>
                  <span className={styles.missionFeatureIcon}><CheckIcon /></span>
                  <span>Strict academic-integrity boundary — no completed work for submission</span>
                </div>
              </div>
            </div>
            <div className={styles.missionVisual}>
              <div className={styles.missionCard}>
                <div className={styles.missionCardHeader}>
                  <span className={styles.missionCardFlag} aria-hidden="true">🌍</span>
                  <span className={styles.missionCardTitle}>Global Reach, Local Standards</span>
                </div>
                <div className={styles.missionCardGrid}>
                  <div className={styles.missionCountry}>
                    <span className={styles.countryFlag} aria-hidden="true">🇦🇺</span>
                    <span className={styles.countryName}>Australia</span>
                  </div>
                  <div className={styles.missionCountry}>
                    <span className={styles.countryFlag} aria-hidden="true">🇬🇧</span>
                    <span className={styles.countryName}>UK</span>
                  </div>
                  <div className={styles.missionCountry}>
                    <span className={styles.countryFlag} aria-hidden="true">🇺🇸</span>
                    <span className={styles.countryName}>USA</span>
                  </div>
                  <div className={styles.missionCountry}>
                    <span className={styles.countryFlag} aria-hidden="true">🇨🇦</span>
                    <span className={styles.countryName}>Canada</span>
                  </div>
                  <div className={styles.missionCountry}>
                    <span className={styles.countryFlag} aria-hidden="true">🇳🇿</span>
                    <span className={styles.countryName}>New Zealand</span>
                  </div>
                </div>
                <p className={styles.missionCardText}>
                  Every guide, tutoring session, and proofreading pass aligns with the spelling
                  conventions, citation manuals, and rubric expectations of your region.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Journey Timeline */}
      <section className={styles.timelineSection}>
        <div className={styles.container}>
          <div className={`${styles.sectionHeader} ${styles.center}`}>
            <span className={styles.badge}>Our Journey</span>
            <h2 className={styles.sectionTitle}>Built Around Research, Clarity &amp; Integrity</h2>
            <p className={styles.sectionDesc}>
              How focused academic content and analytics expertise evolved into an ethical, resource-driven student support platform
            </p>
          </div>

          <div className={styles.timeline}>
            {timeline.map((item) => (
              <div key={item.year} className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineContent}>
                  <span className={styles.timelineYear}>{item.year}</span>
                  <h3 className={styles.timelineTitle}>{item.title}</h3>
                  <p className={styles.timelineText}>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className={styles.valuesSection}>
        <div className={styles.container}>
          <div className={`${styles.sectionHeader} ${styles.center}`}>
            <span className={styles.badge}>What Drives Us</span>
            <h2 className={styles.sectionTitle}>Our Core Values</h2>
            <p className={styles.sectionDesc}>
              Four clear principles behind every tutoring session, study guide, and proofreading pass
            </p>
          </div>

          <div className={styles.valuesGrid}>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}><AwardIcon /></div>
              <h3 className={styles.valueTitle}>Academic Integrity</h3>
              <p className={styles.valueText}>
                We coach, critique, proofread, and teach referencing rules — never replacing your
                own authorship or submitting work on your behalf.
              </p>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}><UsersIcon /></div>
              <h3 className={styles.valueTitle}>Student-First Clarity</h3>
              <p className={styles.valueText}>
                Every piece of feedback is practical, rubric-aligned, and written in plain English
                so you know exactly how to strengthen your draft.
              </p>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}><GlobeIcon /></div>
              <h3 className={styles.valueTitle}>Regional Competence</h3>
              <p className={styles.valueText}>
                We follow local spelling and citation guides — including Australian English, AGLC4,
                APA 7th, UK Harvard, OSCOLA, and Bluebook.
              </p>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}><ClockIcon /></div>
              <h3 className={styles.valueTitle}>24/7 Support</h3>
              <p className={styles.valueText}>
                Reach our team around the clock across Australian, UK, US, and international time
                zones on {SITE.phone}.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Support */}
      <section className={styles.countriesSection}>
        <div className={styles.container}>
          <div className={`${styles.sectionHeader} ${styles.center}`}>
            <span className={styles.badge}>Regional Guidance</span>
            <h2 className={styles.sectionTitle}>Tailored to Your University Standards</h2>
            <p className={styles.sectionDesc}>
              Dedicated citation and academic-support hubs across major English-speaking study destinations
            </p>
          </div>

          <div className={styles.countriesGrid}>
            {regions.map((region) => (
              <div key={region.name} className={styles.countryCard}>
                <div className={styles.countryCardHeader}>
                  <span className={styles.countryCardFlag} aria-hidden="true">{region.flag}</span>
                  <h3 className={styles.countryCardTitle}>{region.name}</h3>
                </div>
                <ul className={styles.countryFeatures}>
                  {region.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link href={region.href} className={styles.countryLink}>
                  Explore hub <ArrowRightIcon />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Teams (Real & Transparent) */}
      <section className={styles.teamSection}>
        <div className={styles.container}>
          <div className={`${styles.sectionHeader} ${styles.center}`}>
            <span className={styles.badge}>Leadership &amp; Teams</span>
            <h2 className={styles.sectionTitle}>People Behind the Platform</h2>
            <p className={styles.sectionDesc}>
              Led by founder Umesh Kumar with specialized teams for tutoring, editorial review, and citation accuracy
            </p>
          </div>

          <div className={styles.teamGrid}>
            {teamTeams.map((member) => (
              <div key={member.name} className={styles.teamCard}>
                <div className={styles.teamImagePlaceholder}>
                  <span>{member.initials}</span>
                </div>
                <h3 className={styles.teamName}>{member.name}</h3>
                <p className={styles.teamRole}>{member.role}</p>
                <p className={styles.teamBio}>{member.bio}</p>
                <Link
                  href={member.href}
                  style={{
                    display: "inline-block",
                    marginTop: "14px",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    color: "var(--indigo)",
                  }}
                >
                  {member.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verifiable Highlights */}
      <section className={styles.statsSection}>
        <div className={styles.container}>
          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>24/7</span>
              <span className={styles.statLabel}>Support Available</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>100+</span>
              <span className={styles.statLabel}>Subject Areas</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>7+</span>
              <span className={styles.statLabel}>Citation Styles</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>8</span>
              <span className={styles.statLabel}>Core Study Guides</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>7</span>
              <span className={styles.statLabel}>Regions Covered</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>100%</span>
              <span className={styles.statLabel}>Student Authorship</span>
            </div>
          </div>
        </div>
      </section>

      <IntegrityBanner compact />

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaCard}>
            <h2 className={styles.ctaTitle}>Ready for Feedback on Your Next Draft?</h2>
            <p className={styles.ctaSubtitle}>
              Book ethical 1-on-1 tutoring, proofreading, or referencing guidance — or learn more
              about our founder Umesh Kumar. {SITE.trustStats.updatedNote}.
            </p>
            <div className={styles.ctaActions}>
              <Link href="/contact" className={`${styles.btn} ${styles.btnPrimary} ${styles.btnLg}`}>
                Get Feedback on Your Draft
              </Link>
              <Link href="/founder" className={`${styles.btn} ${styles.btnOutline} ${styles.btnLg}`}>
                Meet Founder — Umesh Kumar
              </Link>
            </div>
            <p className={styles.ctaTrustBadge}>
              <span>🔒 Confidential</span>
              <span>📚 AGLC4 · APA 7 · Harvard</span>
              <span>✓ You Keep Authorship</span>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
