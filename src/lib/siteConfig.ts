export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://helpwithmyassignments.com"
).replace(/\/+$/, "");

export const SITE = {
  name: "Help With My Assignments",
  shortName: "HelpWithMyAssignments",
  legalName: "Help With My Assignments Ltd.",
  tagline: "Ethical Academic Support, Tutoring & Writing Guidance",
  description:
    "Ethical academic writing support, 1-on-1 tutoring, proofreading, draft feedback, and referencing coaching across law, nursing, MBA, IT, finance, and engineering. You always retain authorship.",
  email: "help@helpwithmyassignments.com",
  supportEmail: "support@helpwithmyassignments.com",
  privacyEmail: "privacy@helpwithmyassignments.com",
  refundEmail: "refunds@helpwithmyassignments.com",
  legalEmail: "legal@helpwithmyassignments.com",
  phone: "+91 830 744 9029",
  phoneHref: "tel:+918307449029",
  trustStats: {
    students: "50,000+",
    studentsShort: "50K+",
    experts: "500+",
    onTimeRate: "99%",
    rating: "4.9/5",
    updatedNote: "Updated December 2026",
  },
  foundingDate: "2015-01-01",
  priceRange: "$$",
  startingPriceAud: 16.5,
  logoUrl: `${SITE_URL}/logo.png`,
  imageUrl: `${SITE_URL}/logo.png`,
  address: {
    streetAddress: "488 Madison Ave Suite 1000",
    addressLocality: "New York",
    addressRegion: "NY",
    postalCode: "10001",
    addressCountry: "US",
  },
  geo: {
    latitude: 40.7589,
    longitude: -73.9765,
  },
  rating: {
    ratingValue: "4.9",
    reviewCount: "52347",
    bestRating: "5",
    worstRating: "1",
  },
  sameAs: [
    "https://facebook.com/helpwithmyassignments",
    "https://twitter.com/helpwithmyassignments",
    "https://linkedin.com/company/helpwithmyassignments",
    "https://instagram.com/helpwithmyassignments",
    "https://youtube.com/@helpwithmyassignments",
  ],
};

export interface ServiceItem {
  name: string;
  slug: string;
  href: string;
  category: string;
  description: string;
  startingPriceAud: number;
}

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    name: "Assignment Writing Service",
    slug: "assignment-writing-service",
    href: "/assignment-writing-service",
    category: "Core",
    description: "Custom university assignment writing across 100+ subjects with Turnitin plagiarism reports.",
    startingPriceAud: 16.5,
  },
  {
    name: "Essay Writing Service",
    slug: "essay-writing-service",
    href: "/essay-writing-service",
    category: "Core",
    description: "Original argumentative, analytical, reflective, and persuasive essays written by subject experts.",
    startingPriceAud: 18.15,
  },
  {
    name: "Dissertation Writing Service",
    slug: "dissertation-writing-service",
    href: "/dissertation-writing-service",
    category: "Postgraduate",
    description: "End-to-end dissertation proposals, literature reviews, methodology, analysis, and editing.",
    startingPriceAud: 30.25,
  },
  {
    name: "Coursework Help",
    slug: "coursework-help",
    href: "/coursework-help",
    category: "Core",
    description: "Comprehensive coursework assistance for undergraduate and postgraduate modules.",
    startingPriceAud: 16.5,
  },
  {
    name: "Research Paper Writing Service",
    slug: "research-paper-writing-service",
    href: "/research-paper-writing-service",
    category: "Research",
    description: "Peer-reviewed-source research papers formatted in APA, MLA, Harvard, Chicago, or IEEE.",
    startingPriceAud: 21.78,
  },
  {
    name: "Research Paper Writing",
    slug: "research-paper-writing",
    href: "/research-paper-writing",
    category: "Research",
    description: "Structured academic research writing with rigorous citations and statistical rigor.",
    startingPriceAud: 21.78,
  },
  {
    name: "Case Study Writing Service",
    slug: "case-study-writing-service",
    href: "/case-study-writing-service",
    category: "Business",
    description: "In-depth business, nursing, law, and management case study analyses and recommendations.",
    startingPriceAud: 24.2,
  },
  {
    name: "Affordable Academic Support & Tutoring",
    slug: "cheap-assignment-writing-service",
    href: "/cheap-assignment-writing-service",
    category: "Core",
    description: "Budget-friendly tutoring, proofreading, draft feedback, and referencing guidance starting at AUD 16.50 equivalent.",
    startingPriceAud: 16.5,
  },
  {
    name: "Urgent Essay Help",
    slug: "urgent-essay-help",
    href: "/urgent-essay-help",
    category: "Urgent",
    description: "Express turnaround in as little as 3 hours without compromising citation quality.",
    startingPriceAud: 22.0,
  },
  {
    name: "Essay Editing & Proofreading",
    slug: "editing-essay",
    href: "/editing-essay",
    category: "Editing",
    description: "Academic editing, structural polishing, grammar correction, and referencing checks.",
    startingPriceAud: 12.0,
  },
  {
    name: "Article Writing Services",
    slug: "article-writing-services",
    href: "/article-writing-services",
    category: "Writing",
    description: "Publication-ready academic and editorial articles grounded in verifiable research.",
    startingPriceAud: 18.15,
  },
  {
    name: "Law Assignment Writing Service",
    slug: "law-assignment-writing-service",
    href: "/law-assignment-writing-service",
    category: "Subject",
    description: "Legal essays, case notes, and IRAC problem questions in OSCOLA, AGLC, and Bluebook styles.",
    startingPriceAud: 24.0,
  },
  {
    name: "Nursing Assignment Writing Service",
    slug: "nursing-assignment-writing-service",
    href: "/nursing-assignment-writing-service",
    category: "Subject",
    description: "Evidence-based care plans, clinical reflections, PICOT questions, and healthcare reports.",
    startingPriceAud: 22.5,
  },
  {
    name: "Medical Assignment Writing Service",
    slug: "medical-assignment-writing-service",
    href: "/medical-assignment-writing-service",
    category: "Subject",
    description: "Medical science coursework, pharmacology reviews, and Vancouver-cited literature syntheses.",
    startingPriceAud: 24.5,
  },
  {
    name: "MBA Assignment Writing Service",
    slug: "mba-assignment-writing-service",
    href: "/mba-assignment-writing-service",
    category: "Subject",
    description: "Strategic management, leadership, operations, and capstone MBA projects.",
    startingPriceAud: 27.5,
  },
  {
    name: "Programming Assignment Writing Service",
    slug: "programming-assignment-writing-service",
    href: "/programming-assignment-writing-service",
    category: "Subject",
    description: "Python, Java, C++, JavaScript, SQL, and R coding assignments with documented explanations.",
    startingPriceAud: 26.62,
  },
  {
    name: "Computer Science Assignment Writing Service",
    slug: "computer-science-assignment-writing-service",
    href: "/computer-science-assignment-writing-service",
    category: "Subject",
    description: "Algorithms, AI/ML, databases, networks, cybersecurity, and systems engineering reports.",
    startingPriceAud: 26.62,
  },
  {
    name: "Finance Assignment Writing Service",
    slug: "finance-assignment-writing-service",
    href: "/finance-assignment-writing-service",
    category: "Subject",
    description: "Valuation, corporate finance, DCF modeling, portfolio theory, and econometric analysis.",
    startingPriceAud: 24.0,
  },
  {
    name: "Accounting Assignment Writing Service",
    slug: "accounting-assignment-writing-service",
    href: "/accounting-assignment-writing-service",
    category: "Subject",
    description: "Financial statements, IFRS/GAAP reporting, auditing, taxation, and cost accounting.",
    startingPriceAud: 23.0,
  },
  {
    name: "Engineering Assignment Writing Service",
    slug: "engineering-assignment-writing-service",
    href: "/engineering-assignment-writing-service",
    category: "Subject",
    description: "Civil, mechanical, electrical, and software engineering design reports and calculations.",
    startingPriceAud: 26.0,
  },
  {
    name: "Marketing Assignment Help",
    slug: "marketing-assignment-help",
    href: "/marketing-assignment-help",
    category: "Subject",
    description: "Digital marketing plans, SWOT/PESTLE analyses, consumer behavior, and brand strategies.",
    startingPriceAud: 20.5,
  },
  {
    name: "Psychology Assignment Writing Service",
    slug: "psychology-assignment-writing-service",
    href: "/psychology-assignment-writing-service",
    category: "Subject",
    description: "APA 7th psychology essays, SPSS lab reports, literature reviews, and research proposals.",
    startingPriceAud: 21.5,
  },
  {
    name: "Science Assignment Help",
    slug: "science-assignment-help",
    href: "/science-assignment-help",
    category: "Subject",
    description: "Biology, chemistry, physics, and environmental science lab reports and essays.",
    startingPriceAud: 21.0,
  },
];

export interface CountryItem {
  code: string;
  name: string;
  flag: string;
  href: string;
  cities: string[];
  referencing: string;
  currency: string;
}

export const COUNTRIES_CATALOG: CountryItem[] = [
  {
    code: "au",
    name: "Australia",
    flag: "🇦🇺",
    href: "/countries/au",
    cities: ["Sydney", "Melbourne", "Perth", "Brisbane", "Adelaide"],
    referencing: "AGLC, Harvard (Australian), APA 7th",
    currency: "AUD",
  },
  {
    code: "uk",
    name: "United Kingdom",
    flag: "🇬🇧",
    href: "/countries/uk",
    cities: ["London", "Manchester", "Birmingham", "Leeds", "Leicester"],
    referencing: "Harvard (UK), OSCOLA, MHRA",
    currency: "GBP",
  },
  {
    code: "us",
    name: "United States",
    flag: "🇺🇸",
    href: "/countries/us",
    cities: ["New York", "Los Angeles", "Chicago", "Boston", "San Francisco"],
    referencing: "APA 7th, MLA 9th, Chicago, Bluebook",
    currency: "USD",
  },
  {
    code: "ca",
    name: "Canada",
    flag: "🇨🇦",
    href: "/countries/ca",
    cities: ["Toronto", "Vancouver", "Montreal", "Ottawa", "Calgary"],
    referencing: "APA 7th, MLA 9th, Chicago, McGill Guide",
    currency: "CAD",
  },
  {
    code: "nz",
    name: "New Zealand",
    flag: "🇳🇿",
    href: "/countries/nz",
    cities: ["Auckland", "Wellington", "Christchurch", "Dunedin"],
    referencing: "APA 7th, Harvard, NZLSG",
    currency: "NZD",
  },
  {
    code: "uae",
    name: "United Arab Emirates",
    flag: "🇦🇪",
    href: "/countries/uae",
    cities: ["Dubai", "Abu Dhabi", "Sharjah"],
    referencing: "Harvard, APA 7th, IEEE",
    currency: "AED",
  },
  {
    code: "in",
    name: "India",
    flag: "🇮🇳",
    href: "/countries/in",
    cities: ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai"],
    referencing: "APA 7th, IEEE, Harvard, MLA",
    currency: "INR",
  },
];

export const CORE_PAGES = [
  { href: "/", title: "Home", priority: 1.0, changeFrequency: "daily" as const },
  { href: "/pricing", title: "Pricing Calculator", priority: 0.9, changeFrequency: "weekly" as const },
  { href: "/how-it-works", title: "How It Works", priority: 0.85, changeFrequency: "weekly" as const },
  { href: "/blog", title: "Blog & Study Guides", priority: 0.9, changeFrequency: "daily" as const },
  { href: "/about", title: "About Us", priority: 0.7, changeFrequency: "monthly" as const },
  { href: "/founder", title: "Umesh Kumar — Founder", priority: 0.85, changeFrequency: "monthly" as const },
  { href: "/contact", title: "Contact & Submit Project", priority: 0.8, changeFrequency: "monthly" as const },
  { href: "/countries/au", title: "Academic Support Australia", priority: 0.9, changeFrequency: "weekly" as const },
  { href: "/countries/au/tutoring", title: "Online Tutoring Australia", priority: 0.85, changeFrequency: "weekly" as const },
  { href: "/countries/au/academic-proofreading", title: "Academic Proofreading Australia", priority: 0.85, changeFrequency: "weekly" as const },
  { href: "/countries/au/essay-feedback", title: "Essay Feedback Australia", priority: 0.85, changeFrequency: "weekly" as const },
  { href: "/countries/au/referencing-help", title: "Referencing Help Australia", priority: 0.85, changeFrequency: "weekly" as const },
  { href: "/countries/au/law-study-support", title: "Law Study Support Australia", priority: 0.85, changeFrequency: "weekly" as const },
  { href: "/countries/au/nursing-study-support", title: "Nursing Study Support Australia", priority: 0.85, changeFrequency: "weekly" as const },
  { href: "/privacy-policy", title: "Privacy Policy", priority: 0.4, changeFrequency: "yearly" as const },
  { href: "/terms", title: "Terms of Service", priority: 0.4, changeFrequency: "yearly" as const },
  { href: "/refund-policy", title: "Refund Policy", priority: 0.5, changeFrequency: "yearly" as const },
];

export const HOMEPAGE_FAQS = [
  {
    q: "How does your service support academic integrity?",
    a: "We provide tutoring, draft feedback, proofreading, referencing coaching, and research planning. We do not complete assessed work for submission — you remain the sole author of your coursework and follow your institution's policies.",
  },
  {
    q: "How quickly can I get feedback on my draft?",
    a: "Turnaround depends on word count, academic level, and subject complexity. Short drafts and referencing checks can be reviewed quickly, while longer theses and capstone reports receive scheduled feedback windows.",
  },
  {
    q: "Is my information kept confidential?",
    a: "Yes. We do not share your personal details or draft files with third parties. Contact submissions are encrypted over HTTPS.",
  },
  {
    q: "What if I want follow-up clarification on feedback?",
    a: "You can request clarification on any margin comment, structural suggestion, or citation note so you know exactly how to revise your draft yourself.",
  },
  {
    q: "Do you support all university levels?",
    a: "Yes — we coach undergraduate, honours, postgraduate, MBA, and doctoral students across 100+ subject areas and 7+ major referencing styles.",
  },
];

export const PRICING_CONFIG = {
  basePricesAudPer1000Words: {
    essay: 18.15,
    research: 21.78,
    dissertation: 30.25,
    case_study: 24.2,
    programming: 26.62,
    thesis: 33.0,
    coursework: 16.5,
    lab_report: 19.8,
    nursing: 22.5,
    law: 24.0,
    mba: 27.5,
    engineering: 26.0,
  } as Record<string, number>,
  pptSlideBaseInr: 120,
  inrPerAud: 55.0,
  levelMultipliers: {
    high_school: 0.85,
    undergraduate: 1.0,
    masters: 1.35,
    phd: 1.7,
  } as Record<string, number>,
  deadlineMultipliers: {
    "24_hours": 1.6,
    "48_hours": 1.4,
    "3_days": 1.3,
    "5_days": 1.2,
    "7_days": 1.1,
    "14_days": 1.0,
    "21_days": 0.95,
  } as Record<string, number>,
  currencies: {
    AUD: { symbol: "$", rate: 1.0, country: "Australia" },
    NZD: { symbol: "$", rate: 1.07, country: "New Zealand" },
    GBP: { symbol: "£", rate: 0.52, country: "United Kingdom" },
    USD: { symbol: "$", rate: 0.66, country: "United States" },
    CAD: { symbol: "$", rate: 0.9, country: "Canada" },
    INR: { symbol: "₹", rate: 55.0, country: "India" },
  } as Record<string, { symbol: string; rate: number; country: string }>,
};

export function calculateAssignmentQuote(params: {
  assignmentType: string;
  academicLevel: string;
  wordCount: number;
  deadline: string;
  currency?: string;
  referralDiscount?: boolean;
}) {
  const type = (params.assignmentType || "essay").toLowerCase();
  const level = (params.academicLevel || "undergraduate").toLowerCase();
  const deadline = (params.deadline || "14_days").toLowerCase();
  const currency = (params.currency || "AUD").toUpperCase();
  const isPresentation = type === "ppt_presentation";
  const count = isPresentation
    ? Math.max(1, Math.min(500, Number(params.wordCount) || 10))
    : Math.max(250, Math.min(50000, Number(params.wordCount) || 1000));

  const levelMult = PRICING_CONFIG.levelMultipliers[level] ?? 1.0;
  const deadlineMult = PRICING_CONFIG.deadlineMultipliers[deadline] ?? 1.0;
  const currInfo = PRICING_CONFIG.currencies[currency] ?? PRICING_CONFIG.currencies.AUD;

  let baseCalculatedAud: number;
  if (isPresentation) {
    const perSlideAud = PRICING_CONFIG.pptSlideBaseInr / PRICING_CONFIG.inrPerAud;
    baseCalculatedAud = perSlideAud * levelMult * deadlineMult * count;
  } else {
    const base = PRICING_CONFIG.basePricesAudPer1000Words[type] ?? PRICING_CONFIG.basePricesAudPer1000Words.essay;
    baseCalculatedAud = base * levelMult * deadlineMult * (count / 1000);
  }

  const discountedAud = params.referralDiscount ? baseCalculatedAud * 0.95 : baseCalculatedAud;
  const originalAud = baseCalculatedAud * 1.25;

  return {
    assignmentType: type,
    academicLevel: level,
    unit: isPresentation ? "slides" : "words",
    wordCount: count,
    ...(isPresentation ? { slideCount: count, baseRatePerSlideInr: PRICING_CONFIG.pptSlideBaseInr } : {}),
    deadline,
    currency: PRICING_CONFIG.currencies[currency] ? currency : "AUD",
    currencySymbol: currInfo.symbol,
    originalPrice: Number((originalAud * currInfo.rate).toFixed(2)),
    estimatedPrice: Number((discountedAud * currInfo.rate).toFixed(2)),
    discountPercent: params.referralDiscount ? 25 : 20,
    included: [
      "Rubric-aligned draft feedback & structure guidance",
      "Clarification notes on every suggestion",
      "Subject-matter specialist coaching",
      "Referencing checks (APA 7, Harvard, MLA, OSCOLA, AGLC4, IEEE)",
      "24/7 confidential support across AEST/AEDT/AWST",
    ],
    orderUrl: `${SITE_URL}/contact`,
  };
}

export function buildLinkHeader(pathname = "/"): string {
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const mdUrl = cleanPath === "/" ? "/index.md" : `/api/markdown?path=${encodeURIComponent(cleanPath)}`;
  return [
    `</llms.txt>; rel="describedby"; type="text/plain"; title="LLM Site Summary"`,
    `</llms-full.txt>; rel="alternate"; type="text/plain"; title="Full LLM Context"`,
    `<${mdUrl}>; rel="alternate"; type="text/markdown"; title="Markdown Representation"`,
    `</.well-known/mcp/server-card.json>; rel="service-meta"; type="application/json"; title="MCP Server Card"`,
    `</api/mcp>; rel="service"; type="application/json"; title="MCP Endpoint"`,
    `</sitemap.xml>; rel="sitemap"; type="application/xml"`,
    `</rss.xml>; rel="alternate"; type="application/rss+xml"; title="Blog RSS Feed"`,
  ].join(", ");
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE.name,
        alternateName: SITE.shortName,
        legalName: SITE.legalName,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}/#logo`,
          url: SITE.logoUrl,
          contentUrl: SITE.logoUrl,
          width: 512,
          height: 512,
          caption: SITE.name,
        },
        image: SITE.imageUrl,
        description: SITE.description,
        foundingDate: SITE.foundingDate,
        founder: {
          "@type": "Person",
          "@id": `${SITE_URL}/founder#person`,
          name: "Umesh Kumar",
          alternateName: "Umesh Kumar Malik",
          url: `${SITE_URL}/founder`,
          image: `${SITE_URL}/images/umesh-kumar-founder.webp`,
          sameAs: [
            "https://www.linkedin.com/in/umeshkumarmalik/",
            "https://assigmentsplus.in/",
          ],
        },
        email: SITE.email,
        telephone: SITE.phone,
        address: {
          "@type": "PostalAddress",
          ...SITE.address,
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: SITE.supportEmail,
            telephone: SITE.phone,
            availableLanguage: ["English"],
            areaServed: ["AU", "GB", "US", "CA", "NZ", "AE", "IN"],
            hoursAvailable: {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ],
              opens: "00:00",
              closes: "23:59",
            },
          },
        ],
        areaServed: ["AU", "GB", "US", "CA", "NZ", "AE", "IN"],
        sameAs: SITE.sameAs,
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": `${SITE_URL}/#localbusiness`,
        name: SITE.name,
        url: SITE_URL,
        logo: SITE.logoUrl,
        image: SITE.imageUrl,
        description: SITE.description,
        priceRange: SITE.priceRange,
        telephone: SITE.phone,
        email: SITE.email,
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
        address: {
          "@type": "PostalAddress",
          ...SITE.address,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: SITE.geo.latitude,
          longitude: SITE.geo.longitude,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
          },
        ],
        areaServed: COUNTRIES_CATALOG.map((c) => ({
          "@type": "Country",
          name: c.name,
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE.name,
        description: SITE.description,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}
