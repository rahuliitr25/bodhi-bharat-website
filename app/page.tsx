import HeroSection from "@/components/home/hero-section";
import WelcomeMessage from "@/components/home/welcome-message";
import VisionBlock from "@/components/home/vision-block";
import MissionBlock from "@/components/home/mission-block";
import KnowledgeFeatured from "@/components/home/knowledge-featured";
import YouthCTA from "@/components/home/youth-cta";
import NewsletterSignup from "@/components/community/newsletter-signup";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WelcomeMessage />
      <VisionBlock />
      <MissionBlock />
      {/* <KnowledgeFeatured /> */}
      <YouthCTA />
      <NewsletterSignup />
    </>
  );
}
