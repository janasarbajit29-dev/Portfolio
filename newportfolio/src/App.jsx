import React from "react";
import TechBackground from "./components/TechBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutMe from "./components/AboutMe";
import Projects from "./components/Projects";
import Process from "./components/Process";
import TestimonialsAndStats from "./components/TestimonialsAndStats";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import TechMarquee from "./components/TechMarquee";

function App() {
  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 selection:bg-emerald-400 selection:text-slate-950">
      
      {/* 5-Color Premium Gradient Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-[150vh] bg-[radial-gradient(ellipse_at_top_left,var(--color-slate-700)_0%,transparent_50%)] opacity-40"></div>
        <div className="absolute top-1/3 right-0 w-[80vw] h-[80vh] bg-[radial-gradient(circle_at_center,var(--color-cyan-400)_0%,transparent_60%)] opacity-20"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[80vw] h-[80vw] bg-[radial-gradient(circle_at_center,var(--color-emerald-400)_0%,transparent_60%)] opacity-25"></div>
        <div className="absolute top-0 right-1/4 w-[30vw] h-[30vh] bg-[radial-gradient(circle_at_top,var(--color-slate-100)_0%,transparent_50%)] opacity-5"></div>
      </div>

      {/* Animated Tech Particle Grid Background */}
      <TechBackground />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero />
        <AboutMe />
        <Projects />
        <Process />
        <TestimonialsAndStats />
        <TechMarquee />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
