import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Experience } from "@/components/sections/experience";
import ProjectsSection from "@/components/sections/projects";
import AchievementsSection from "@/components/sections/achievements";
import EducationSection from "@/components/sections/education";
import CurrentlyLearningSection from "@/components/sections/currently-learning";
import ContactSection from "@/components/sections/contact";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <ProjectsSection />
      <AchievementsSection />
      <EducationSection />
      <CurrentlyLearningSection />
      <ContactSection />
      <Footer />
    </>
  );
}
