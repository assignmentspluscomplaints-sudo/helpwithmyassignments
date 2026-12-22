import type { Metadata } from "next";
import AuSupportPage from "@/components/AuSupportPage";
import { SITE, SITE_URL } from "@/lib/siteConfig";

const URL_PATH = "/countries/au/essay-feedback";
const CANONICAL = `${SITE_URL}${URL_PATH}`;

export const metadata: Metadata = {
  title: "Essay Feedback Service Australia | Developmental Draft Review",
  description:
    "Get actionable, rubric-aligned feedback on your university essay draft in Australia. Improve thesis clarity, critical analysis, paragraph flow, and evidence integration.",
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: "Essay Feedback Service Australia | Help With My Assignments",
    description:
      "Rubric-based comments showing how to lift your own essay draft from description to critical analysis.",
    url: CANONICAL,
    siteName: SITE.name,
    locale: "en_AU",
    type: "website",
  },
};

export default function AuEssayFeedbackPage() {
  return (
    <AuSupportPage
      slug={URL_PATH}
      breadcrumbName="Essay Feedback"
      badge="Developmental Review"
      title="Essay Draft Feedback"
      highlight="for Australian Students"
      lead="Turn a rough draft into a persuasive academic argument. Receive detailed margin comments aligned to your marking rubric so you know exactly what to revise before you submit."
      integrityNote="Our feedback service critiques the draft you wrote and recommends how you can strengthen it. We do not rewrite paragraphs for submission or author assessed essays on your behalf."
      whatIncluded={[
        {
          title: "Thesis & Question Alignment",
          description:
            "Check whether your central claim directly answers the prompt and stays consistent from intro to conclusion.",
        },
        {
          title: "Critical Analysis Audit",
          description:
            "Spot where your draft is only describing sources and get concrete tips to add evaluation and synthesis.",
        },
        {
          title: "Structure & Paragraph Flow",
          description:
            "Review topic sentences, transitions, signposting, and word-count balance across sections.",
        },
        {
          title: "Prioritised Revision Checklist",
          description:
            "Leave with a clear top-5 action list ranked by likely rubric impact so your editing time pays off.",
        },
      ]}
      whoFor={[
        {
          title: "Students Aiming for Higher Bands",
          description: "Bridge the gap between descriptive passes and sharp, evidence-led analytical writing.",
        },
        {
          title: "Early-Draft Writers",
          description: "Catch structural gaps before spending hours polishing sentences in the wrong direction.",
        },
        {
          title: "Reflective & Case Essay Authors",
          description: "Balance theory, real-world evidence, and structured reflection clearly.",
        },
      ]}
      processSteps={[
        {
          step: "01",
          title: "Share Your Draft & Rubric",
          description: "Let us know the essay topic, word count, and marking criteria when you reach out.",
        },
        {
          step: "02",
          title: "Annotated Review",
          description: "A subject specialist reads your draft and adds specific, constructive margin comments plus a summary report.",
        },
        {
          step: "03",
          title: "Revise Your Own Work",
          description: "Apply the prioritised checklist yourself to produce a sharper, fully original final essay.",
        },
      ]}
      relatedLinks={[
        {
          href: "/blog/how-to-improve-an-assignment-draft",
          label: "How to Improve an Assignment Draft",
          description: "Self-review steps to apply alongside our expert feedback.",
        },
        {
          href: "/countries/au/academic-proofreading",
          label: "Academic Proofreading Australia",
          description: "Follow up substantive revisions with a mechanical spelling and grammar pass.",
        },
        {
          href: "/countries/au/tutoring",
          label: "Online University Tutoring Australia",
          description: "Talk through complex feedback questions 1-on-1 with a tutor.",
        },
      ]}
      faqs={[
        {
          q: "Is essay feedback allowed under university academic integrity policies?",
          a: "Yes — receiving formative feedback and coaching on a draft you authored yourself works just like a university writing-centre consultation. You remain responsible for writing and revising the final essay.",
        },
        {
          q: "Can I submit an incomplete draft?",
          a: "Yes. Early outlines and half-finished drafts are ideal for checking thesis direction and structure before you write the rest.",
        },
        {
          q: "Do you check my referencing at the same time?",
          a: "We flag obvious citation gaps in essay feedback. For full line-by-line citation checks, pair it with our Referencing Help service.",
        },
      ]}
    />
  );
}
