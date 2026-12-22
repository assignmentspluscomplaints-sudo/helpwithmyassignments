import Link from "next/link";
import { SITE } from "@/lib/siteConfig";

interface IntegrityBannerProps {
  compact?: boolean;
}

/**
 * Single consistent academic-integrity statement and editorial attribution
 * used across service pages so the entire site carries one compliant promise.
 */
export default function IntegrityBanner({ compact = false }: IntegrityBannerProps) {
  return (
    <section
      aria-label="Academic integrity statement"
      style={{
        padding: compact ? "28px 0" : "44px 0",
        background: "var(--bg2)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="container" style={{ maxWidth: "1040px", margin: "0 auto" }}>
        <div
          style={{
            padding: "22px 26px",
            borderRadius: "var(--radius-lg)",
            background: "var(--white)",
            border: "1px solid rgba(99,91,255,0.2)",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <p
            style={{
              fontSize: "0.75rem",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--indigo)",
              marginBottom: "6px",
            }}
          >
            Academic Integrity Statement
          </p>
          <p
            style={{
              color: "var(--ink)",
              fontSize: "0.95rem",
              lineHeight: 1.7,
              marginBottom: "10px",
            }}
          >
            We provide <strong>tutoring, proofreading, referencing guidance, research support, and feedback on your own draft</strong>. We do not deliver completed assessed work for submission — you always retain authorship and remain responsible for complying with your university&apos;s academic integrity policy.
          </p>
          <p style={{ fontSize: "0.82rem", color: "var(--muted)" }}>
            Reviewed by {SITE.name} Editorial Team · {SITE.trustStats.updatedNote} ·{" "}
            <Link href="/blog/academic-integrity-guide-australian-universities" style={{ color: "var(--indigo)", fontWeight: 600 }}>
              Read our Academic Integrity Guide →
            </Link>{" "}
            ·{" "}
            <Link href="/countries/au" style={{ color: "var(--indigo)", fontWeight: 600 }}>
              Australia Support Hub →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
