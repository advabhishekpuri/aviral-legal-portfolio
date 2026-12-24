import { ChambersLoader } from "@/components/ChambersLoader";
import { CustomCursor } from "@/components/CustomCursor";
import { ChambersCanvas } from "@/components/three/ChambersCanvas";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutEducationSection } from "@/components/AboutEducationSection";
import { ExperienceAdvocacySection } from "@/components/ExperienceAdvocacySection";
import { ResearchCompetenciesSection } from "@/components/ResearchCompetenciesSection";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#0b0d11]">
      <ChambersLoader />
      <CustomCursor />
      <ChambersCanvas />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <AboutEducationSection />
        <ExperienceAdvocacySection />
        <ResearchCompetenciesSection />
      </main>
      <ContactFooter />
    </div>
  );
}
