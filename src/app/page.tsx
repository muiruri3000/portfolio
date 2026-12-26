import type { Metadata } from "next";
import { HeroSection } from "@/features/home/HeroSection";
import { AboutProfileSection } from "@/features/home/AboutProfileSection";
import { ResumeTimelineSection } from "@/features/home/ResumeTimelineSection";
import { ServicesSection } from "@/features/home/ServicesSection";
import { ImpactBandSection } from "@/features/home/ImpactBandSection";
import { PortfolioSection } from "@/features/home/PortfolioSection";
import { ArticlesSection } from "@/features/home/ArticlesSection";
import { FaqSection } from "@/features/home/FaqSection";
import { faqItems } from "@/data/faqs";
import { HomeContactSection } from "@/features/home/HomeContactSection";
import { getRequestNonce } from "@/lib/nonce";
import { buildFaqJsonLd, safeJsonLdStringify } from "@/lib/seo-schema";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const faqJsonLd = buildFaqJsonLd(faqItems);

export default async function HomePage() {
  const nonce = await getRequestNonce();

  return (
    <>
      <script
        nonce={nonce}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(faqJsonLd) }}
      />
      <HeroSection />
      <AboutProfileSection />
      <ResumeTimelineSection />
      <ServicesSection />
      <ImpactBandSection />
      <PortfolioSection />
      <ArticlesSection />
      <FaqSection />
      <HomeContactSection />
    </>
  );
}
