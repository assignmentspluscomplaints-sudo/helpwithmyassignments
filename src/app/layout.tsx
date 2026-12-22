// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Playfair_Display } from "next/font/google";
import "./globals.css";
import WebMCPTools from "@/components/WebMCPTools";
import { SITE, SITE_URL, buildOrganizationJsonLd } from "@/lib/siteConfig";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "arial"],
  weight: ["300", "400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display-alt",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  preload: true,
  fallback: ["Georgia", "serif"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf8" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e10" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

const verification: Metadata["verification"] = {};
if (process.env.GOOGLE_SITE_VERIFICATION) {
  verification.google = process.env.GOOGLE_SITE_VERIFICATION;
}
if (process.env.YANDEX_SITE_VERIFICATION) {
  verification.yandex = process.env.YANDEX_SITE_VERIFICATION;
}
const otherVerification: Record<string, string> = {};
if (process.env.BING_SITE_VERIFICATION) {
  otherVerification["msvalidate.01"] = process.env.BING_SITE_VERIFICATION;
}
if (Object.keys(otherVerification).length > 0) {
  verification.other = otherVerification;
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: `%s | ${SITE.name}`,
    default: `${SITE.name} | Expert Academic Writing Service`,
  },
  description: SITE.description,
  keywords: [
    "assignment writing service",
    "assignment writing services",
    "assignment writing help",
    "online assignment writing service",
    "assignment help online",
    "cheap assignment writing service",
    "best assignment writing service",
    "urgent assignment writing help",
    "custom assignment writing service",
    "academic writing help",
    "essay writing service",
    "dissertation help",
    "thesis writing service",
    "coursework help",
    "homework help online",
  ],
  authors: [{ name: SITE.name, url: SITE_URL }],
  creator: SITE.name,
  publisher: SITE.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: `${SITE.name} | Expert Academic Writing Service`,
    description: SITE.description,
    url: SITE_URL,
    siteName: SITE.name,
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: `${SITE.name} - Expert Academic Writing Service`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Expert Academic Writing Service`,
    description: SITE.description,
    images: ["/logo.png"],
    creator: "@helpwithmyassignments",
    site: "@helpwithmyassignments",
  },
  alternates: {
    canonical: SITE_URL,
    types: {
      "application/rss+xml": `${SITE_URL}/rss.xml`,
      "text/markdown": `${SITE_URL}/index.md`,
    },
    languages: {
      "x-default": SITE_URL,
      "en-US": `${SITE_URL}/countries/us`,
      "en-AU": `${SITE_URL}/countries/au`,
      "en-GB": `${SITE_URL}/countries/uk`,
      "en-CA": `${SITE_URL}/countries/ca`,
      "en-NZ": `${SITE_URL}/countries/nz`,
      "en-AE": `${SITE_URL}/countries/uae`,
      "en-IN": `${SITE_URL}/countries/in`,
    },
  },
  ...(Object.keys(verification).length > 0 ? { verification } : {}),
  category: "education",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  appleWebApp: {
    capable: true,
    title: SITE.name,
    statusBarStyle: "default",
  },
  applicationName: SITE.name,
  referrer: "origin-when-cross-origin",
  other: {
    "mobile-web-app-capable": "yes",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = buildOrganizationJsonLd();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${playfair.variable}`}
    >
      <head>
        <link rel="icon" href="/logo.png" type="image/png" />
        <link rel="shortcut icon" href="/logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/logo.png" />

        {/* Agent & AI discovery links */}
        <link rel="describedby" href="/llms.txt" type="text/plain" title="LLM Site Summary" />
        <link rel="alternate" href="/llms-full.txt" type="text/plain" title="Full LLM Context" />
        <link rel="alternate" href="/index.md" type="text/markdown" title="Markdown Version" />
        <link rel="alternate" href="/rss.xml" type="application/rss+xml" title="Blog RSS Feed" />
        <link rel="service-meta" href="/.well-known/mcp/server-card.json" type="application/json" title="MCP Server Card" />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />

        {/* Site-wide Organization, LocalBusiness, ProfessionalService & WebSite JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        <WebMCPTools />
        {children}
      </body>
    </html>
  );
}
