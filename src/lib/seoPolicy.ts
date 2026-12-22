/**
 * Central SEO policy helpers for crawl budget, canonical consistency,
 * and ethical blog curation.
 *
 * Only original, evergreen study guides are indexed and listed in sitemap.xml.
 * Unit-code / assessment-brief archive posts remain accessible on-site and in
 * the Admin CMS, but carry `noindex, follow` so they do not dilute topical
 * authority or waste crawl budget.
 */

export const INDEXABLE_GUIDE_SLUGS = new Set<string>([
  "how-to-write-a-law-essay-in-australia",
  "aglc-referencing-guide",
  "apa-7-referencing-guide-australia",
  "how-to-structure-a-nursing-assignment",
  "mba-case-study-structure-guide",
  "how-to-improve-an-assignment-draft",
  "academic-integrity-guide-australian-universities",
  "human-ai-collaboration-in-australian-financial-services",
]);

export function isIndexableGuideSlug(slug: string): boolean {
  return INDEXABLE_GUIDE_SLUGS.has(slug);
}

export const ETHICAL_SERVICE_PROMISE =
  "We provide tutoring, draft feedback, proofreading, referencing coaching, and study planning. We do not complete assessed work for submission — you always retain authorship of your coursework.";

export const ETHICAL_PRIMARY_CTA = "Book Tutoring or Draft Feedback";
export const ETHICAL_SECONDARY_CTA = "Get Feedback on Your Draft";

export const VERIFIED_HIGHLIGHTS = [
  { value: "24/7", label: "Student Support" },
  { value: "100+", label: "Subject Areas" },
  { value: "7+", label: "Citation Styles" },
  { value: "AEST/AWST", label: "Time-Zone Coverage" },
] as const;

export const RELATED_GUIDE_MAP: Record<
  string,
  { href: string; label: string; desc: string }
> = {
  "how-to-write-a-law-essay-in-australia": {
    href: "/blog/aglc-referencing-guide",
    label: "AGLC4 Referencing Guide",
    desc: "Format Australian cases, statutes, pinpoints, and bibliographies accurately.",
  },
  "aglc-referencing-guide": {
    href: "/blog/how-to-write-a-law-essay-in-australia",
    label: "How to Write a Law Essay in Australia",
    desc: "Structure a thesis-led legal essay using High Court and appellate authorities.",
  },
  "apa-7-referencing-guide-australia": {
    href: "/blog/how-to-structure-a-nursing-assignment",
    label: "How to Structure a Nursing Assignment",
    desc: "Apply APA 7th rules across care plans, clinical reflections, and PICOT reviews.",
  },
  "how-to-structure-a-nursing-assignment": {
    href: "/blog/apa-7-referencing-guide-australia",
    label: "APA 7th Referencing Guide (Australia)",
    desc: "Check in-text citations, corporate authors, and Australian clinical guidelines.",
  },
  "mba-case-study-structure-guide": {
    href: "/blog/how-to-improve-an-assignment-draft",
    label: "How to Improve an Assignment Draft",
    desc: "Run a 7-step structural and critical-analysis revision pass before submitting.",
  },
  "how-to-improve-an-assignment-draft": {
    href: "/blog/academic-integrity-guide-australian-universities",
    label: "Academic Integrity Guide for Australian Universities",
    desc: "Understand acceptable proofreading, tutoring, and referencing support.",
  },
  "academic-integrity-guide-australian-universities": {
    href: "/blog/how-to-improve-an-assignment-draft",
    label: "How to Improve an Assignment Draft",
    desc: "Turn a rough draft into stronger independent writing with a 7-step checklist.",
  },
  "human-ai-collaboration-in-australian-financial-services": {
    href: "/blog/academic-integrity-guide-australian-universities",
    label: "Academic Integrity Guide for Australian Universities",
    desc: "Use study tools and AI disclosures ethically in Australian coursework.",
  },
};
