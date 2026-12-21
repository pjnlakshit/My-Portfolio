import React from 'react';
import { Navbar } from './components/Navbar.jsx';
import { Hero } from './components/Hero.jsx';
import { About } from './components/About.jsx';
import { Education } from './components/Education.jsx';
import { Projects } from './components/Projects.jsx';
import { Activities } from './components/Activities.jsx';
import { Skills } from './components/Skills.jsx';
import { Certifications } from './components/Certifications.jsx';
import { Contact } from './components/Contact.jsx';
import { Footer } from './components/Footer.jsx';
import { BackToTop } from './components/BackToTop.jsx';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-navy-900 text-white">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-teal-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy-950"
      >
        Skip to main content
      </a>

      <Navbar />

      <main>
        <Hero />
        <About />
        <Education />
        <Projects />
        <Activities />
        <Skills />
        <Certifications />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
