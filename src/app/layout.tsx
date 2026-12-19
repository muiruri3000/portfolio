import type { Metadata } from "next";
import { Poppins, Raleway, Roboto } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ScrollToTopButton } from "@/components/layout/ScrollToTopButton";
import { profile } from "@/data/profile";
import { getSiteUrl } from "@/lib/utils";
import "@/styles/globals.css";

const fontRoboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const fontRaleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-raleway",
  display: "swap",
});

const fontPoppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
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
  },
  alternates: {
    canonical: "/",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  alternateName: profile.name,
  jobTitle: profile.headline,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  sameAs: [profile.githubUrl, profile.linkedinUrl],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fontRoboto.variable} ${fontRaleway.variable} ${fontPoppins.variable}`}
    >
      <body className="min-h-screen font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <ScrollToTopButton />
        </div>
      </body>
    </html>
  );
}
