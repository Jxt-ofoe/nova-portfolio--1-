
import React from 'react';
import { PERSONAL_INFO } from '../constants';

interface NavbarProps {
  activeSection: string;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState(null, '', `#${id}`);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between bg-glass px-4 sm:px-6 py-3 rounded-2xl shadow-2xl border border-white/5">
        <div className="flex items-center gap-2">
          <a 
            href="#home" 
            onClick={(e) => handleScroll(e, 'home')}
            className="flex items-center gap-2 group outline-none"
          >
            <div className="w-9 h-9 bg-gradient-to-br from-cyan-400 to-indigo-500 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-all">
              {PERSONAL_INFO.name.charAt(0)}
            </div>
            <span className="font-display font-bold text-lg sm:text-xl tracking-tight hidden xs:block group-hover:text-cyan-400 transition-colors">
              {PERSONAL_INFO.name}
            </span>
          </a>
        </div>

        <ul className="flex items-center gap-1 sm:gap-2">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => handleScroll(e, item.id)}
                className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 outline-none ${
                  activeSection === item.id
                    ? 'bg-cyan-500/10 text-cyan-400 shadow-inner'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
