import type { Metadata } from "next";
import AuSupportPage from "@/components/AuSupportPage";
import { SITE, SITE_URL } from "@/lib/siteConfig";

const URL_PATH = "/countries/au/referencing-help";
const CANONICAL = `${SITE_URL}${URL_PATH}`;

export const metadata: Metadata = {
  title: "Referencing Help Australia | AGLC4, APA 7th & Harvard Coaching",
  description:
    "Get expert citation coaching and formatting checks for Australian university styles: AGLC4, APA 7th, Australian Harvard, Chicago, Vancouver, and IEEE.",
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: "Referencing Help Australia | Help With My Assignments",
    description:
      "Fix footnote errors, pinpoint citations, and reference list formatting in AGLC4, APA 7th, and Australian Harvard.",
    url: CANONICAL,
    siteName: SITE.name,
    locale: "en_AU",
    type: "website",
  },
};

export default function AuReferencingHelpPage() {
  return (
    <AuSupportPage
      slug={URL_PATH}
      breadcrumbName="Referencing Help"
      badge="AGLC4 · APA 7th · Harvard"
      title="Referencing Help"
      highlight="for Australian Universities"
      lead="Master tricky footnotes, pinpoint citations, secondary sources, and bibliographies. Get practical checks and coaching across AGLC4, APA 7th, Australian Harvard, Vancouver, Chicago, and IEEE."
      integrityNote="Referencing help checks and explains how to cite sources you already found and used. We do not invent sources or add unread references to your work."
      whatIncluded={[
        {
          title: "AGLC4 (Law) Checks",
          description:
            "Cases, legislation, pinpoint rules, subsequent references ('ibid' and 'n'), and ordered bibliographies.",
        },
        {
          title: "APA 7th Edition Checks",
          description:
            "In-text narrative/parenthetical rules, DOIs, hanging indents, corporate authors, and nursing/psych sources.",
        },
        {
          title: "Australian Harvard Checks",
          description:
            "Author-date consistency, page numbers for direct quotes, online reports, and alphabetical reference lists.",
        },
        {
          title: "In-Text to List Cross-Check",
          description:
            "Catch orphan entries in your bibliography and missing citations in body paragraphs before submission.",
        },
      ]}
      whoFor={[
        {
          title: "Law Students Using AGLC4",
          description: "Stop losing easy rubric marks on case neutral citations, italics, and footnote punctuation.",
        },
        {
          title: "Nursing & Psychology Students",
          description: "Keep APA 7th edition rules consistent across clinical guidelines, government reports, and journals.",
        },
        {
          title: "Business & IT Students",
          description: "Verify Harvard, Chicago, or IEEE formatting for company reports, datasets, and technical standards.",
        },
      ]}
      processSteps={[
        {
          step: "01",
          title: "Tell Us Your Style Guide",
          description: "Share your draft and confirm your university's exact style (e.g., AGLC4, APA 7th, Harvard).",
        },
        {
          step: "02",
          title: "Line-by-Line Citation Audit",
          description: "We review in-text citations/footnotes against your reference list and annotate every formatting fix.",
        },
        {
          step: "03",
          title: "Apply & Learn the Rules",
          description: "Use the corrected examples and short rule notes so future assignments are faster and error-free.",
        },
      ]}
      relatedLinks={[
        {
          href: "/blog/aglc-referencing-guide",
          label: "AGLC4 Referencing Guide",
          description: "Free walkthrough with Australian case, statute, and journal citation examples.",
        },
        {
          href: "/countries/au/law-study-support",
          label: "Law Study Support Australia",
          description: "Combine AGLC4 accuracy with IRAC problem-question coaching.",
        },
        {
          href: "/countries/au/academic-proofreading",
          label: "Academic Proofreading Australia",
          description: "Pair citation checks with full grammar and Australian English proofreading.",
        },
      ]}
      faqs={[
        {
          q: "Do you check AGLC4 footnotes and bibliographies?",
          a: "Yes. We review italics, pinpoint formatting, legislation jurisdiction abbreviations, subsequent references, and bibliography categorisation.",
        },
        {
          q: "What if my university uses a custom Harvard variation?",
          a: "Just mention your university's library guide name when contacting us and we will check against those exact conventions.",
        },
        {
          q: "Will you add new sources I haven't read?",
          a: "No. Ethical referencing support verifies and formats the sources you actually used and flags where a claim still needs a citation from your own research.",
        },
      ]}
    />
  );
}
