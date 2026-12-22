// src/app/contact/page.tsx
import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from './ContactForm';
import styles from './contact.module.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { SITE, SITE_URL } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Contact Us | Get Academic Support in Minutes',
  description:
    'Send your academic support request in 60 seconds using our simple 6-field form. 24/7 confidential replies from qualified subject specialists.',
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    title: `Contact Us | ${SITE.name}`,
    description:
      'Quick 6-field enquiry form for tutoring, proofreading, essay feedback, referencing help, and assignment guidance.',
    url: `${SITE_URL}/contact`,
    type: 'website',
  },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <section className={styles.contactHero}>
        <div className={styles.heroBg}>
          <div className={`${styles.heroOrb} ${styles.heroOrb1}`} />
          <div className={`${styles.heroOrb} ${styles.heroOrb2}`} />
        </div>
        <div className="container">
          <div className={styles.heroContent}>
            <div className={`${styles.badge} ${styles.badgeGold}`}>
              <span>✦ Quick 60-Second Enquiry</span>
            </div>
            <h1 className={styles.heroTitle}>
              Get Academic <span className={styles.gradientText}>Support</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Fill out the 6 quick fields below and our support team will connect you with
              the right subject specialist — confidential and available 24/7.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.formSection}>
        <div className="container">
          <div className={styles.formWrapper}>
            <div className={styles.formHeader}>
              <h2 className={styles.formTitle}>Send Your Request</h2>
              <p className={styles.formDesc}>
                Simple 6-field form — no account required
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className={styles.infoSection}>
        <div className="container">
          <div className={styles.infoGrid}>
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>🎓</div>
              <h3 className={styles.infoTitle}>500+ Subject Specialists</h3>
              <p className={styles.infoText}>
                Matched to your discipline — law, nursing, MBA, IT, finance, engineering, and more.
              </p>
            </div>
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>⏰</div>
              <h3 className={styles.infoTitle}>24/7 Fast Response</h3>
              <p className={styles.infoText}>
                Round-the-clock support across Australian, UK, US, Canadian, and global time zones.
              </p>
            </div>
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>🔒</div>
              <h3 className={styles.infoTitle}>100% Confidential</h3>
              <p className={styles.infoText}>
                Your enquiry and personal details are never shared with third parties.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaCard}>
            <h2 className={styles.ctaTitle}>Prefer Direct Contact?</h2>
            <p className={styles.ctaSubtitle}>
              Reach our 24/7 student support desk by email or phone, or check instant pricing first.
            </p>
            <div className={styles.ctaActions}>
              <a
                href={`mailto:${SITE.email}`}
                className={`${styles.btn} ${styles.btnPrimary} ${styles.btnLg}`}
              >
                {SITE.email}
              </a>
              <Link
                href="/pricing"
                className={`${styles.btn} ${styles.btnOutline} ${styles.btnLg}`}
              >
                View Pricing Calculator
              </Link>
            </div>
            <div className={styles.ctaTrustBadge}>
              <span>✓ 50,000+ Students Supported</span>
              <span>✓ 500+ Subject Experts</span>
              <span>✓ 99% On-Time Support</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
