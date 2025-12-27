import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Resume from "./components/Resume";
import Hire from "./components/Hire";
import FeaturedProjects from "./components/FeaturedProjects";
import InternshipExperience from "./components/InternshipExperience";
import TechnicalSkills from "./components/TechnicalSkills";
import GitHubSection from "./components/GitHubSection";
import ContactSection from "./components/ContactSection";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Resume />
      <Hire />
      <FeaturedProjects />
      <InternshipExperience />
      <TechnicalSkills />
      <GitHubSection />
      <ContactSection />
       
    </>
  );
}

export default App;
