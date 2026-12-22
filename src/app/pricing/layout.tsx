import type { Metadata } from "next";
import { SITE, SITE_URL } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Pricing Calculator | Transparent Assignment Help Rates",
  description:
    "Calculate your instant assignment writing quote in AUD, NZD, GBP, USD, or CAD. Starting from AUD 16.50 per 1,000 words with Turnitin report and unlimited free revisions.",
  alternates: { canonical: `${SITE_URL}/pricing` },
  openGraph: {
    title: `Pricing Calculator | ${SITE.name}`,
    description:
      "Transparent pricing with no hidden fees. Instant quote calculator across currencies and deadlines.",
    url: `${SITE_URL}/pricing`,
    type: "website",
  },
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
