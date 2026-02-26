import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Languages } from "@/components/Languages";
import { Goals } from "@/components/Goals";
import { Contact } from "@/components/Contact";
import { AIInsights } from "@/components/AIInsights";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Languages />
      <AIInsights />
      <Goals />
      <Contact />
      <Footer />
    </main>
  );
}
