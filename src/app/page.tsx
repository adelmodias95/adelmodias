import { getFeaturedProjects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { profile } from "@/data/profile";
import {
  publicAssetExists,
  resolveExperienceAssets,
  resolveProjectAssets,
} from "@/lib/assets";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  const featured = getFeaturedProjects().map(resolveProjectAssets);
  const resolvedExperiences = experiences.map(resolveExperienceAssets);
  const resumeExists = publicAssetExists(profile.resumeUrl);

  return (
    <>
      <HeroSection resumeExists={resumeExists} />
      <AboutSection />
      <FeaturedProjectsSection projects={featured} />
      <ExperienceSection experiences={resolvedExperiences} />
      <ContactSection />
    </>
  );
}
