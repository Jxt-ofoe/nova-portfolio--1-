
import React, { useEffect, useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { MessageCircle } from 'lucide-react';
import { PERSONAL_INFO } from './constants';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px',
      threshold: 0,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    const sections = ['home', 'about', 'skills', 'projects'];
    
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen selection:bg-cyan-500/30 bg-slate-950">
      <Navbar activeSection={activeSection} />
      
      <main>
        {/* Home Section */}
        <section id="home" className="scroll-mt-32">
          <Hero />
        </section>
        
        {/* About Section */}
        <section id="about" className="scroll-mt-32 py-24 opacity-0 reveal" style={{ animationDelay: '0.2s' }}>
          <About />
        </section>
        
        {/* Skills Section */}
        <section id="skills" className="scroll-mt-32 py-24 bg-slate-900/10 opacity-0 reveal" style={{ animationDelay: '0.3s' }}>
          <Skills />
        </section>
        
        {/* Projects Section */}
        <section id="projects" className="scroll-mt-32 py-24">
          <Projects />
        </section>
      </main>

      <Footer />

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${PERSONAL_INFO.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 transition-all duration-300 hover:scale-110 active:scale-95 z-[100] group"
        aria-label="Contact on WhatsApp"
      >
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-white"></span>
        </span>
        <MessageCircle size={32} fill="currentColor" />
        <div className="absolute right-20 bg-slate-900 text-white text-sm font-bold py-2 px-4 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-slate-800 pointer-events-none">
          Let's build something!
        </div>
      </a>
    </div>
  );
};

export default App;
