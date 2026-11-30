import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Journey from "@/components/Journey";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Research from "@/components/Research";
import Hackathons from "@/components/Hackathons";
import Achievements from "@/components/Achievements";
import Collaborate from "@/components/Collaborate";
import Recommendations from "@/components/Recommendations";
import Gallery from "@/components/Gallery";
import Updates from "@/components/Updates";
import MotionProvider from "@/components/MotionProvider";
import Contact from "@/components/Contact";
import Footer, { FloatingButtons } from "@/components/Footer";

export default function Home() {
  return (
    <MotionProvider>
      <Navbar />
      <main className="overflow-x-clip">
        <Hero />
        <About />
        <Skills />
        <Journey />
        <Experience />
        <Gallery />
        <Projects />
        <Research />
        <Updates />
        <Hackathons />
        <Achievements />
        <Recommendations />
        <Collaborate />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </MotionProvider>
  );
}
