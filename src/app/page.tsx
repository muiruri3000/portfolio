import { HeroSection } from "@/features/home/HeroSection";
import { AboutProfileSection } from "@/features/home/AboutProfileSection";
import { ResumeTimelineSection } from "@/features/home/ResumeTimelineSection";
import { ServicesSection } from "@/features/home/ServicesSection";
import { ImpactBandSection } from "@/features/home/ImpactBandSection";
import { PortfolioSection } from "@/features/home/PortfolioSection";
import { ArticlesSection } from "@/features/home/ArticlesSection";
import { FaqSection } from "@/features/home/FaqSection";
import { HomeContactSection } from "@/features/home/HomeContactSection";

export default function HomePage() {
  return (
    <>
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
