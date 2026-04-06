import LoadingScreen from "@/components/LoadingScreen";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import PipelineWidget from "@/components/PipelineWidget";
import WitBoard from "@/components/WitBoard";

export default function Home() {
  return (
    <main className="gradient-mesh min-h-screen">
      <LoadingScreen />
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />
      <Blog />
      <PipelineWidget />
      <WitBoard />
    </main>
  );
}
