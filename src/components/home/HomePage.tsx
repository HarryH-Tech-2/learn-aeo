import IndustryLinks from "@/components/IndustryLinks";
import Navbar from "@/components/Navbar";
import JsonLd from "@/components/JsonLd";
import { courseSchema } from "@/lib/schema";
import HeroSection, { type HeroVariant } from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import LessonsPreview from "@/components/LessonsPreview";
import ToolsSection from "@/components/ToolsSection";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

/** The homepage: the hero (HeroSection), then what you'll learn, the lessons, the free tools, pricing, FAQ and contact. */
export default function HomePage({ hero }: { hero: HeroVariant }) {
  return (
    <main className="grain-overlay">
      <JsonLd data={courseSchema()} />
      <Navbar lightHero={hero === "path"} />
      <HeroSection variant={hero} />
      <FeaturesSection />
      <LessonsPreview />
      <ToolsSection />
      <IndustryLinks />
      <PricingSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
