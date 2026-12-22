import type { Metadata } from "next";
import AuSupportPage from "@/components/AuSupportPage";
import { SITE, SITE_URL } from "@/lib/siteConfig";

const URL_PATH = "/countries/au/law-study-support";
const CANONICAL = `${SITE_URL}${URL_PATH}`;

export const metadata: Metadata = {
  title: "Law Study Support Australia | IRAC, Case Reading & AGLC4 Coaching",
  description:
    "Ethical law study coaching for Australian LLB and JD students. Learn IRAC problem-question structure, statutory interpretation, case analysis, and AGLC4 referencing.",
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: "Law Study Support Australia | Help With My Assignments",
    description:
      "Coaching on IRAC reasoning, Australian authorities, statutory interpretation, and AGLC4 citations for LLB and JD students.",
    url: CANONICAL,
    siteName: SITE.name,
    locale: "en_AU",
    type: "website",
  },
};

export default function AuLawStudySupportPage() {
  return (
    <AuSupportPage
      slug={URL_PATH}
      breadcrumbName="Law Study Support"
      badge="LLB & JD · Australian Law"
      title="Law Study Support"
      highlight="for Australian Students"
      lead="Build sharper legal reasoning across contracts, torts, criminal, constitutional, equity, and administrative law. Get coaching on IRAC problem questions, case synthesis, and AGLC4 citation precision."
      integrityNote="Our law support provides tutoring, problem-question frameworks, draft feedback, and AGLC4 coaching. We do not submit completed legal essays or exam answers on your behalf."
      whatIncluded={[
        {
          title: "IRAC Problem-Question Coaching",
          description:
            "Practice spotting legal issues, stating precise rules, applying facts critically, and writing concise conclusions.",
        },
        {
          title: "Statutory Interpretation Walkthroughs",
          description:
            "Learn how to read Commonwealth and state Acts alongside extrinsic materials and relevant case law.",
        },
        {
          title: "Case Briefing & Synthesis",
          description:
            "Separate ratio decidendi from obiter dicta and connect binding High Court or state appellate authorities.",
        },
        {
          title: "AGLC4 Citation Coaching",
          description:
            "Eliminate footnote formatting errors and learn when to use subsequent references and pinpoints.",
        },
      ]}
      whoFor={[
        {
          title: "LLB & JD First-Years",
          description: "Get comfortable reading Australian judgments and moving from high-school essays to legal analysis.",
        },
        {
          title: "Open-Book Exam Preppers",
          description: "Organise clean, exam-ready issue checklists and authority tables from your own lecture notes.",
        },
        {
          title: "Research Essay Writers",
          description: "Pressure-test your thesis, counter-arguments, and AGLC4 bibliography before submitting.",
        },
      ]}
      processSteps={[
        {
          step: "01",
          title: "Share Your Legal Area & Goal",
          description: "Mention your jurisdiction (e.g., NSW, VIC, QLD, Cth), unit area, and whether you want tutoring or draft feedback.",
        },
        {
          step: "02",
          title: "Work With a Law Specialist",
          description: "Receive clear structural guidance, IRAC feedback, or AGLC4 citation checks tailored to Australian law.",
        },
        {
          step: "03",
          title: "Write Your Own Analysis",
          description: "Apply the legal reasoning steps yourself with stronger clarity and accurate Australian authorities.",
        },
      ]}
      relatedLinks={[
        {
          href: "/blog/how-to-write-a-law-essay-in-australia",
          label: "How to Write a Law Essay in Australia",
          description: "Step-by-step guide to thesis framing and Australian case integration.",
        },
        {
          href: "/blog/aglc-referencing-guide",
          label: "AGLC4 Referencing Guide",
          description: "Examples for citing Australian cases, statutes, and pinpoints accurately.",
        },
        {
          href: "/law-assignment-writing-service",
          label: "Global Law Subject Support",
          description: "Explore law topics and legal citation styles across jurisdictions.",
        },
      ]}
      faqs={[
        {
          q: "Do you cover both Commonwealth and state Australian law?",
          a: "Yes. Coaching can be tailored to Commonwealth legislation as well as NSW, VIC, QLD, WA, SA, TAS, ACT, and NT frameworks.",
        },
        {
          q: "Can you help me check my AGLC4 footnotes?",
          a: "Yes. You can book dedicated AGLC4 checks on our Referencing Help page or alongside law draft feedback.",
        },
        {
          q: "Is law study coaching ethical under TEQSA rules?",
          a: "Yes. Tutoring, conceptual explanations, feedback on your own drafts, and citation coaching support independent learning and keep authorship strictly with you.",
        },
      ]}
    />
  );
}
