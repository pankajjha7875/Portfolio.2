import { useState } from "react";
import { PortfolioProvider, usePortfolio } from "./context/PortfolioContext.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ProjectModal from "./components/ProjectModal.jsx";

function PortfolioShell() {
  const [selectedProject, setSelectedProject] = useState(null);
  const { portfolio } = usePortfolio();

  return (
    <>
      <div
        className="page-bg-photo"
        style={{ backgroundImage: `url("${portfolio.profile.imageUrl}")` }}
        aria-hidden="true"
      />
      <div className="page-bg-scrim" aria-hidden="true" />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects onSelectProject={setSelectedProject} />
        <Contact />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <PortfolioShell />
    </PortfolioProvider>
  );
}
