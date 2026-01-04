
import React from 'react';
import { PERSONAL_INFO } from '../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState(null, '', `#${id}`);
    }
  };

  const quickLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
  ];

  return (
    <footer className="py-16 border-t border-slate-800 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-indigo-500 rounded flex items-center justify-center font-bold text-white text-sm">
                {PERSONAL_INFO.name.charAt(0)}
              </div>
              <span className="font-display font-bold text-xl tracking-tight">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
              Engineering world-class digital solutions from Accra. Focused on performance, scalability, and user experience.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="grid grid-cols-2 gap-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a 
                    href={`#${link.id}`} 
                    onClick={(e) => handleScroll(e, link.id)}
                    className="text-slate-400 hover:text-cyan-400 text-sm transition-colors duration-300 block py-1"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 text-right md:text-left">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs">Commitment</h4>
            <p className="text-slate-600 text-sm italic">
              "Building the digital infrastructure that powers the next generation of African ventures."
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-slate-500 text-sm font-medium">
            &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          
          <div className="flex items-center gap-8 text-xs font-medium text-slate-600 uppercase tracking-widest">
            <span>Accra, Ghana</span>
            <span className="w-1 h-1 bg-slate-800 rounded-full"></span>
            <span>Software Engineer</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
