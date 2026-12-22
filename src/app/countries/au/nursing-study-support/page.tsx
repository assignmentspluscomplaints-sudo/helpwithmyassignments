import type { Metadata } from "next";
import AuSupportPage from "@/components/AuSupportPage";
import { SITE, SITE_URL } from "@/lib/siteConfig";

const URL_PATH = "/countries/au/nursing-study-support";
const CANONICAL = `${SITE_URL}${URL_PATH}`;

export const metadata: Metadata = {
  title: "Nursing Study Support Australia | Care Plans, Reflection & APA 7",
  description:
    "Ethical nursing study support for Australian Bachelor and Master of Nursing students. Coaching on clinical reflections, PICOT frameworks, evidence-based practice, and APA 7th referencing.",
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: "Nursing Study Support Australia | Help With My Assignments",
    description:
      "Coaching on clinical reasoning, Gibbs' reflective cycle, PICOT questions, and APA 7th citations for Australian nursing students.",
    url: CANONICAL,
    siteName: SITE.name,
    locale: "en_AU",
    type: "website",
  },
};

export default function AuNursingStudySupportPage() {
  return (
    <AuSupportPage
      slug={URL_PATH}
      breadcrumbName="Nursing Study Support"
      badge="BN & MN · Australian Healthcare"
      title="Nursing Study Support"
      highlight="for Australian Students"
      lead="Navigate clinical case studies, reflective journals, evidence-based practice reviews, and NMBA-aligned discussions with practical tutoring, draft feedback, and APA 7th citation coaching."
      integrityNote="Nursing study support helps you structure reflections, interpret research, and apply clinical reasoning frameworks to your own writing. We never complete assessed care plans or clinical submissions for you."
      whatIncluded={[
        {
          title: "Reflective Framework Coaching",
          description:
            "Apply Gibbs' Reflective Cycle, Driscoll, or Rolfe cleanly while maintaining safe patient-confidentiality standards.",
        },
        {
          title: "PICOT & Literature Review Planning",
          description:
            "Turn broad clinical questions into searchable PICOT terms and synthesise peer-reviewed healthcare evidence.",
        },
        {
          title: "Clinical Reasoning & Rubric Review",
          description:
            "Get constructive feedback on how well your draft links pathophysiology, nursing interventions, and rationale.",
        },
        {
          title: "APA 7th Healthcare Referencing",
          description:
            "Check citations for Australian clinical guidelines, government health reports, Cochrane reviews, and journal articles.",
        },
      ]}
      whoFor={[
        {
          title: "Bachelor of Nursing Students",
          description: "Build confidence linking classroom theory, anatomy, and placement reflections clearly.",
        },
        {
          title: "Master of Nursing & Postgrad Students",
          description: "Refine critical appraisal, systematic literature reviews, and advanced practice discussions.",
        },
        {
          title: "Students Balancing Clinical Placements",
          description: "Get focused, fast feedback on your own drafts between shift rotations.",
        },
      ]}
      processSteps={[
        {
          step: "01",
          title: "Share Your Framework & Draft",
          description: "Send your prompt focus (e.g., reflection, case study, PICOT review), word count, and timeline.",
        },
        {
          step: "02",
          title: "Receive Healthcare-Focused Feedback",
          description: "A nursing specialist reviews clinical clarity, evidence strength, structure, and APA 7th formatting.",
        },
        {
          step: "03",
          title: "Finalise Your Own Submission",
          description: "Revise confidently using clear rationale links and accurate Australian healthcare references.",
        },
      ]}
      relatedLinks={[
        {
          href: "/blog/how-to-structure-a-nursing-assignment",
          label: "How to Structure a Nursing Assignment",
          description: "Practical structure guide for care plans, reflections, and clinical evidence.",
        },
        {
          href: "/countries/au/referencing-help",
          label: "APA 7th Referencing Help Australia",
          description: "Stop losing marks on clinical guidelines and journal formatting.",
        },
        {
          href: "/nursing-assignment-writing-service",
          label: "Global Nursing Subject Support",
          description: "Explore additional nursing study resources and topics.",
        },
      ]}
      faqs={[
        {
          q: "Should I remove patient details before sharing a reflection draft?",
          a: "Yes — always de-identify any clinical scenario in line with your university and Australian privacy requirements before sharing your draft for feedback.",
        },
        {
          q: "Do you support APA 7th edition for nursing?",
          a: "Yes. APA 7th is the standard style for Australian nursing degrees, and we check both in-text citations and reference lists.",
        },
        {
          q: "Can you coach me on the Clinical Reasoning Cycle?",
          a: "Yes. We help you organise drafts around Levett-Jones' Clinical Reasoning Cycle, Gibbs' Reflective Cycle, or whichever model your rubric specifies.",
        },
      ]}
    />
  );
}
