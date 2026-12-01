import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProjects } from "@/components/projects/FeaturedProjects";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <About />
        <Experience />
        <section id="projects" aria-labelledby="projects-title" className="py-20 md:py-28">
          <FeaturedProjects />
          <ProjectGrid />
        </section>
        <Skills />
        <Education />
        <Contact />
      </div>
    </>
  );
}
