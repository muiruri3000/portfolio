import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ScrollToTopButton } from "@/components/layout/ScrollToTopButton";
import { WebVitalsReporter } from "@/components/common/WebVitalsReporter";
import { profile } from "@/data/profile";
import { getRequestNonce } from "@/lib/nonce";
import { buildSiteGraphJsonLd, safeJsonLdStringify } from "@/lib/seo-schema";
import { getSiteUrl } from "@/lib/utils";
import "@/styles/globals.css";

const fontRoboto = localFont({
  src: "./fonts/roboto-latin.woff2",
  weight: "100 900",
  variable: "--font-roboto",
  display: "swap",
});

const fontRaleway = localFont({
  src: "./fonts/raleway-latin.woff2",
  weight: "100 900",
  variable: "--font-raleway",
  display: "swap",
});

const fontPoppins = localFont({
  src: [
    { path: "./fonts/poppins-latin-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins-latin-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
  preload: false,
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — ${profile.headline}`,
    template: `%s | ${profile.name}`,
  },
  description: profile.subheadline,
  keywords: [
    "Joseph Muiruri",
    "Backend Engineer",
    "Cloud Solutions Architect",
    "AWS",
    "Python",
    "Django",
    "Kubernetes",
    "Model Context Protocol",
    "MCP",
    "Multi-Tenant SaaS",
    "Nairobi",
  ],
  authors: [{ name: profile.fullName, url: profile.githubUrl }],
  alternates: {
    types: {
      "text/markdown": "/llms.txt",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: `${profile.name} — Portfolio`,
    title: `${profile.name} — ${profile.headline}`,
    description: profile.subheadline,
    images: [
      {
        url: "/images/projects/rentflow-architecture.jpg",
        width: 1200,
        height: 630,
        alt: "Joseph Muiruri — Backend, Cloud & AI Systems Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.headline}`,
    description: profile.subheadline,
    images: ["/images/projects/rentflow-architecture.jpg"],
  },
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? {
          other: {
            "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION,
          },
        }
      : {}),
  },
};

const siteGraphJsonLd = buildSiteGraphJsonLd();

const TRUSTED_TYPES_BOOTSTRAP = `if(window.trustedTypes&&window.trustedTypes.createPolicy&&!window.trustedTypes.defaultPolicy){window.trustedTypes.createPolicy("default",{createHTML:function(h){if(h==="<scr"+"ipt></scr"+"ipt>"||(h.length<2000&&h.indexOf("if(window.trustedTypes&&window.trustedTypes.createPolicy")===0))return h;if(/<(?:script|iframe|object|embed)\\b/i.test(h)||/\\bon[a-z]+\\s*=/i.test(h)||/javascript\\s*:/i.test(h)){throw new TypeError("Blocked unsafe HTML")}return h},createScriptURL:function(u){var p=new URL(u,window.location.origin);if(p.origin===window.location.origin)return u;throw new TypeError("Blocked untrusted script URL")}});}`;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nonce = await getRequestNonce();

  return (
    <html
      lang="en"
      className={`${fontRoboto.variable} ${fontRaleway.variable} ${fontPoppins.variable}`}
    >
      <body className="min-h-screen font-sans">
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: TRUSTED_TYPES_BOOTSTRAP }}
        />
        <script
          nonce={nonce}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLdStringify(siteGraphJsonLd),
          }}
        />
        <div className="flex min-h-screen flex-col">
          <SiteHeader brandName={profile.name} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <ScrollToTopButton />
          <WebVitalsReporter />
        </div>
      </body>
    </html>
  );
}
