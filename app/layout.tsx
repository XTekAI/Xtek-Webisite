
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from '../context/LanguageContext';
import LayoutShell from '../components/LayoutShell';
import Script from "next/script";
import JsonLd from "../components/JsonLd";
import DeferredScript from "../components/DeferredScript";
import ThirdPartyScripts from "../components/ThirdPartyScripts";
import CookieConsent from "../components/CookieConsent";
import TrackingCapture from "../components/TrackingCapture";
import {
  SITE_URL,
  SITE_NAME,
  OG_IMAGE,
  organizationJsonLd,
  websiteJsonLd,
} from "../lib/seo";
import { AGENT_SEARCH } from "../lib/agentDiscovery";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Brand: Playfair Display Italic, used only to highlight 1-3 words.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["500"],
});

const DEFAULT_TITLE = "Xtek AI | AI Automation Agency in New Jersey & Nationwide";
const DEFAULT_DESCRIPTION =
  "Xtek AI is a New Jersey AI automation agency building AI agents, workflow automation, websites and AEO marketing for NJ, NYC, Philadelphia and beyond.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.svg?v=2026", type: "image/svg+xml" },
      { url: "/favicon-32.png?v=2026", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16.png?v=2026", type: "image/png", sizes: "16x16" },
      { url: "/icon-192.png?v=2026", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png?v=2026", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=2026", sizes: "180x180" }],
  },
  // Search for agents: tells AI agents to use the site search instead of crawling (lib/agentDiscovery.ts).
  other: {
    "agent:instructions": AGENT_SEARCH.instructions,
    "agent:endpoint": AGENT_SEARCH.endpoint,
    "agent:method": AGENT_SEARCH.method,
    "agent:documentation": AGENT_SEARCH.documentation,
  },
  // Pages override these through buildMetadata() in lib/seo.ts.
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: "/",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body className="font-sans">
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <TrackingCapture />

        {/* GSAP - loaded after hydration; Services.tsx waits until it is available */}
        <Script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js" strategy="afterInteractive" />
        <Script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js" strategy="afterInteractive" />

        {/* Google Analytics + Meta Pixel: loaded according to the visitor's privacy choice (lib/consent.ts) */}
        <ThirdPartyScripts />

        <LanguageProvider>
          <LayoutShell>
            {children}
          </LayoutShell>
          <CookieConsent />
        </LanguageProvider>

        {/* ElevenLabs ConvAI */}
        <div dangerouslySetInnerHTML={{ __html: '<elevenlabs-convai agent-id="agent_8601kgbe8jdvfpc8pdgxzw6wj530"></elevenlabs-convai>' }} />
        <DeferredScript src="https://unpkg.com/@elevenlabs/convai-widget-embed" />
      </body>
    </html>
  );
}
