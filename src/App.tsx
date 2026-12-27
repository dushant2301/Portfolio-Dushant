import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import InfoCards from './components/InfoCards';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'blog', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Triggers when the section takes up the major center of screen
      threshold: 0,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    sections.forEach((secId) => {
      const el = document.getElementById(secId);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((secId) => {
        const el = document.getElementById(secId);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  return (
    <div className="bg-background-custom text-on-surface antialiased overflow-x-hidden min-h-screen relative font-sans">
      
      {/* Background Spatial Atmosphere / Starry Shader */}
      <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden bg-[#121317]">
        {/* Abstract floating blur elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-primary/5 blur-[120px] mix-blend-screen"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-tertiary/5 blur-[100px] mix-blend-screen"></div>
        <div className="absolute top-[40%] right-[10%] w-[35vw] h-[35vw] rounded-full bg-secondary/5 blur-[90px] mix-blend-screen"></div>
        
        {/* Subtle geometric gird pattern */}
        <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
      </div>

      {/* Floating Spatial Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Main Container Stage */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 pb-16 flex flex-col gap-12 sm:gap-16">
        
        {/* 1. Hero Presentation */}
        <Hero />

        {/* 2. Biography narrative */}
        <About />

        {/* 3. Operational focus array cards */}
        <InfoCards />

        {/* 4. Skills categorised pill grid */}
        <Skills />

        {/* 5. Custom analytical project emulators */}
        <Projects />

        {/* 6. SEO-optimized engineering blog */}
        <Blog />

        {/* 7. Decryption feedback inquire form */}
        <Contact />

      </main>

      {/* Structured Footer */}
      <Footer />
    </div>
  );
}
