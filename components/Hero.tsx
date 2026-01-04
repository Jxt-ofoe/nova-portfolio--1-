
import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { ArrowRight, MessageCircle } from 'lucide-react';

const Hero: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState(null, '', `#${id}`);
    }
  };

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center pt-32 pb-20 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] -z-10 animate-pulse delay-700"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 text-cyan-400 text-sm font-medium animate-bounce">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            Available for new projects
          </div>

          <h1 className="font-display text-5xl md:text-8xl font-black leading-[1.1]">
            I'm <span className="text-gradient">{PERSONAL_INFO.name}</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-400 max-w-xl font-light leading-relaxed">
            {PERSONAL_INFO.tagline}
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a 
              href="#projects" 
              onClick={(e) => handleScroll(e, 'projects')}
              className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl border border-slate-700 transition-all active:scale-95 outline-none focus:ring-4 focus:ring-slate-700/30 flex items-center gap-2"
            >
              View Work <ArrowRight size={20} />
            </a>
            <a 
              href={`https://wa.me/${PERSONAL_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold rounded-xl transition-all flex items-center gap-2 shadow-xl shadow-green-500/20 active:scale-95 outline-none focus:ring-4 focus:ring-green-500/30"
            >
              Contact me <MessageCircle size={20} />
            </a>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-indigo-500/20 rounded-3xl rotate-6 -z-10 scale-105 blur-xl"></div>
            <div className="absolute inset-0 border-2 border-slate-800 rounded-3xl -rotate-3 -z-10"></div>
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTWRelW1NB-PR0B_IM2nrKgO6FbDudLh1dow&s" 
              alt={PERSONAL_INFO.name}
              className="w-full h-full object-cover rounded-3xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 ease-out border border-slate-800 bg-slate-800"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
