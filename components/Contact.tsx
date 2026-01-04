
import React from 'react';
import { PERSONAL_INFO, SOCIAL_LINKS, IconMap } from '../constants';
import { Mail, ArrowUpRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-[3rem] p-12 md:p-20 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Mail size={300} strokeWidth={0.5} />
        </div>

        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-10 h-6 bg-red-600 rounded-sm"></span>
            <span className="w-10 h-6 bg-yellow-400 rounded-sm"></span>
            <span className="w-10 h-6 bg-green-600 rounded-sm"></span>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-2">Based in Accra</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-display font-black mb-8 leading-tight">
            READY TO SCALE YOUR <br />
            <span className="text-gradient">AFRICAN VENTURE?</span>
          </h2>
          
          <div className="flex flex-col gap-4 mb-16">
            <a 
              href={`mailto:${PERSONAL_INFO.email}`} 
              className="group inline-flex items-center gap-4 text-2xl md:text-4xl font-light hover:text-cyan-400 transition-colors"
            >
              {PERSONAL_INFO.email}
              <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
            <a 
              href={`https://wa.me/${PERSONAL_INFO.whatsapp}`} 
              className="group inline-flex items-center gap-4 text-xl md:text-2xl font-medium text-green-400 hover:text-green-300 transition-colors"
            >
              Connect on WhatsApp
              <span className="text-slate-500 text-lg tracking-wider">+{PERSONAL_INFO.whatsapp}</span>
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {SOCIAL_LINKS.map((link) => {
              const IconComponent = IconMap[link.iconName] || IconMap['Github'];
              return (
                <a 
                  key={link.name} 
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 bg-slate-800/50 hover:bg-slate-700 rounded-2xl transition-colors border border-slate-700 group"
                >
                  <IconComponent size={20} className="text-slate-400 group-hover:text-cyan-400" />
                  <span className="font-medium text-slate-300 group-hover:text-white">
                    {link.name}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
