import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/sections/Preloader";
import Entrance from "@/components/sections/Entrance";
import AboutExhibition from "@/components/sections/AboutExhibition";
import Expertise from "@/components/sections/Expertise";
import Process from "@/components/sections/Process";
import Experience from "@/components/sections/Experience";
import ContactExhibition from "@/components/sections/ContactExhibition";
import MuseumScene from "@/components/museum/MuseumScene";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <Entrance />
        <AboutExhibition />
        <Expertise />
        <MuseumScene projects={projects} />
        <Process />
        <Experience />
        <ContactExhibition />
      </main>
      <Footer />
    </>
  );
}
