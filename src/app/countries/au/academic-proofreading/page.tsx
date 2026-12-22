import type { Metadata } from "next";
import AuSupportPage from "@/components/AuSupportPage";
import { SITE, SITE_URL } from "@/lib/siteConfig";

const URL_PATH = "/countries/au/academic-proofreading";
const CANONICAL = `${SITE_URL}${URL_PATH}`;

export const metadata: Metadata = {
  title: "Academic Proofreading Australia | Grammar, Clarity & Formatting",
  description:
    "Ethical academic proofreading for Australian university students. Polish grammar, Australian English spelling, punctuation, and reference formatting on drafts you wrote yourself.",
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: "Academic Proofreading Australia | Help With My Assignments",
    description:
      "Line-level proofreading for essays, reports, and theses written in Australian English while preserving your authorship and voice.",
    url: CANONICAL,
    siteName: SITE.name,
    locale: "en_AU",
    type: "website",
  },
};

export default function AuProofreadingPage() {
  return (
    <AuSupportPage
      slug={URL_PATH}
      breadcrumbName="Academic Proofreading"
      badge="Editing & Clarity · Australian English"
      title="Academic Proofreading"
      highlight="for Australian Students"
      lead="Submit a draft you wrote yourself for careful line-level checks on grammar, punctuation, Australian English spelling, tone consistency, and citation formatting — without altering your core ideas."
      integrityNote="Proofreading improves readability and mechanics while preserving your own arguments, research, and voice. We do not generate new substantive content or ghostwrite assessments."
      whatIncluded={[
        {
          title: "Australian English Conventions",
          description:
            "Consistent Australian spelling (e.g., analyse, organisation, programme), punctuation, and academic register.",
        },
        {
          title: "Grammar & Readability Polish",
          description:
            "Fix typos, tense shifts, awkward phrasing, subject-verb agreement, and run-on sentences cleanly.",
        },
        {
          title: "Tracked Changes & Notes",
          description:
            "Review every suggested correction transparently so you learn from the edits and decide what to accept.",
        },
        {
          title: "Formatting & Citation Checks",
          description:
            "Verify headings, spacing, table labels, and consistency across APA 7th, Australian Harvard, or AGLC4.",
        },
      ]}
      whoFor={[
        {
          title: "EAL & International Students",
          description: "Make complex ideas read clearly and naturally in formal academic English.",
        },
        {
          title: "Honours, Masters & PhD Candidates",
          description: "Run a thorough final mechanical pass over long theses, literature reviews, and dissertations.",
        },
        {
          title: "Final-Draft Checkers",
          description: "Catch preventable spelling, formatting, and citation slips before your LMS deadline.",
        },
      ]}
      processSteps={[
        {
          step: "01",
          title: "Send Your Finished Draft",
          description: "Tell us your word count, referencing style, and deadline through our contact form.",
        },
        {
          step: "02",
          title: "Proofreader Reviews Mechanics",
          description: "A qualified editor checks spelling, grammar, flow, and formatting consistency using tracked changes.",
        },
        {
          step: "03",
          title: "Review & Approve Every Edit",
          description: "Read each suggestion, accept what fits your voice, and submit your own polished work.",
        },
      ]}
      relatedLinks={[
        {
          href: "/countries/au/essay-feedback",
          label: "Essay Draft Feedback Australia",
          description: "Need comments on argument strength and structure? Try developmental feedback.",
        },
        {
          href: "/countries/au/referencing-help",
          label: "Referencing Help Australia",
          description: "Get deeper coaching on AGLC4, APA 7th, and Australian Harvard citations.",
        },
        {
          href: "/editing-essay",
          label: "Global Essay Editing & Proofreading",
          description: "See our full academic editing overview across international styles.",
        },
      ]}
      faqs={[
        {
          q: "What is the difference between proofreading and rewriting?",
          a: "Proofreading corrects surface errors (grammar, spelling, punctuation, consistency) without changing your argument or adding new research. We always leave substantive authorship decisions with you.",
        },
        {
          q: "Will I see what was changed?",
          a: "Yes. Every proofreading pass is delivered with clear tracked changes and concise margin notes so you stay in full control.",
        },
        {
          q: "Do you proofread dissertations and capstone reports?",
          a: "Yes. Use our pricing calculator or contact form with your word count and target turnaround to get an AUD estimate.",
        },
      ]}
    />
  );
}
