import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import SelectedWork from "@/components/sections/SelectedWork";
import About from "@/components/sections/About";
import Expertise from "@/components/sections/Expertise";
import Process from "@/components/sections/Process";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import TechMarquee from "@/components/sections/TechMarquee";
import Highlights from "@/components/sections/Highlights";
import BlueprintBackground from "@/components/ui/BlueprintBackground";
import Intro from "@/components/ui/Intro";
import ScrollProgress from "@/components/ui/ScrollProgress";
import BackToTop from "@/components/ui/BackToTop";

export default function Home() {
  return (
    <div className="relative isolate min-h-screen text-ink">
      <Intro />
      <BlueprintBackground />
      <ScrollProgress />
      <Navbar />
      <main id="main-content">
        <Hero />
        <TechMarquee />
        <Highlights />
        <SelectedWork />
        <About />
        <Expertise />
        <Process />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
