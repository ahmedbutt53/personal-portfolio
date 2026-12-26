import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Focus } from "@/components/sections/focus";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Navbar } from "@/components/sections/navbar";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { BackToTop } from "@/components/ui/back-to-top";
import { CursorGlow } from "@/components/ui/cursor-glow";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { TechSprite } from "@/components/ui/tech-sprite";

export default function Home() {
  return (
    <>
      <TechSprite />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      {/* overflow-x-clip: nothing decorative may ever widen the page on phones */}
      <div className="relative z-10 overflow-x-clip">
        <main id="main">
          <Hero />
          <About />
          <Focus />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
      <BackToTop />
    </>
  );
}
