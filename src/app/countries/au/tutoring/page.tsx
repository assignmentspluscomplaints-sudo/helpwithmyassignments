import type { Metadata } from "next";
import AuSupportPage from "@/components/AuSupportPage";
import { SITE, SITE_URL } from "@/lib/siteConfig";

const URL_PATH = "/countries/au/tutoring";
const CANONICAL = `${SITE_URL}${URL_PATH}`;

export const metadata: Metadata = {
  title: "Online University Tutoring Australia | 1-on-1 Study Coaching",
  description:
    "Ethical 1-on-1 online tutoring for Australian university students. Unpack marking rubrics, structure arguments, and build subject confidence across law, nursing, business, and IT.",
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: "Online University Tutoring Australia | Help With My Assignments",
    description:
      "1-on-1 subject coaching for Australian students. Rubric walkthroughs, concept explanations, and study planning.",
    url: CANONICAL,
    siteName: SITE.name,
    locale: "en_AU",
    type: "website",
  },
};

export default function AuTutoringPage() {
  return (
    <AuSupportPage
      slug={URL_PATH}
      breadcrumbName="Online Tutoring"
      badge="1-on-1 Australian Tutoring"
      title="Online University Tutoring"
      highlight="for Australian Students"
      lead="Work directly with a subject specialist to unpack assessment criteria, clarify tough lecture concepts, map out your argument, and strengthen independent study habits across AEST, AEDT, and AWST."
      integrityNote="Tutoring sessions teach concepts, structure, and research methods. We never sit exams, take quizzes, or write assessed submissions for you — you remain the author of all coursework."
      whatIncluded={[
        {
          title: "Rubric & Brief Breakdown",
          description:
            "Translate marking criteria into concrete goals for argument depth, evidence quality, and structure.",
        },
        {
          title: "Concept & Theory Coaching",
          description:
            "Plain-English walkthroughs of difficult frameworks in law, nursing, MBA, finance, psychology, and IT.",
        },
        {
          title: "Outline & Research Planning",
          description:
            "Build a logical section-by-section plan and learn how to locate peer-reviewed sources using university databases.",
        },
        {
          title: "Time-Zone Friendly Support",
          description:
            "Flexible scheduling for Sydney, Melbourne, Brisbane, Perth, Adelaide, Canberra, Hobart, and Darwin.",
        },
      ]}
      whoFor={[
        {
          title: "First-Year Undergrads",
          description: "Adjust quickly to university-level analysis, critical thinking, and seminar prep.",
        },
        {
          title: "Postgraduate & MBA Students",
          description: "Sharpen synthesis and strategic reasoning across dense case studies and capstones.",
        },
        {
          title: "Returning & Working Learners",
          description: "Get focused, efficient study coaching that fits around clinical placements or full-time work.",
        },
      ]}
      processSteps={[
        {
          step: "01",
          title: "Share Your Topic & Rubric",
          description: "Tell us which unit, concept, or draft stage you want help understanding via our short contact form.",
        },
        {
          step: "02",
          title: "Match With a Subject Tutor",
          description: "We pair you with a qualified specialist experienced in Australian higher-education standards.",
        },
        {
          step: "03",
          title: "Learn & Apply With Confidence",
          description: "Use your session notes and outline plan to write a stronger, fully original submission.",
        },
      ]}
      relatedLinks={[
        {
          href: "/countries/au",
          label: "Australia Academic Support Hub",
          description: "Overview of all ethical support services for Australian university students.",
        },
        {
          href: "/countries/au/essay-feedback",
          label: "Essay Draft Feedback Australia",
          description: "Get structured developmental feedback on your thesis, flow, and analysis.",
        },
        {
          href: "/blog/how-to-improve-an-assignment-draft",
          label: "How to Improve an Assignment Draft",
          description: "A practical revision checklist before you submit.",
        },
      ]}
      faqs={[
        {
          q: "Can a tutor write my assignment for me?",
          a: "No. Our tutors help you understand concepts, plan outlines, and strengthen your own writing so you stay compliant with Australian university academic integrity rules.",
        },
        {
          q: "Which subjects do you tutor in Australia?",
          a: "We support law, nursing, MBA and business, accounting, finance, psychology, engineering, computer science, and general academic writing.",
        },
        {
          q: "How do I book a tutoring session?",
          a: `Submit the 6-field form on our contact page or call ${SITE.phone} with your subject and preferred Australian time zone.`,
        },
      ]}
    />
  );
}
