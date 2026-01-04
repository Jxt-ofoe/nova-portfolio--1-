
import React from 'react';
import { SKILLS, IconMap } from '../constants';

const Skills: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-display font-black mb-4">EXPERTISE</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Leveraging modern technologies to build scalable, high-performance web applications and seamless user interfaces.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {SKILLS.map((skill, index) => {
          const IconComponent = IconMap[skill.iconName] || IconMap['Code2'];
          return (
            <div 
              key={index} 
              className="group p-8 bg-slate-800/20 border border-slate-800 rounded-3xl hover:border-cyan-500/50 hover:bg-slate-800/40 transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-cyan-500/10 group-hover:text-cyan-400 transition-colors">
                <IconComponent size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2 text-white group-hover:text-cyan-400 transition-colors">
                {skill.name}
              </h3>
              <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">
                {skill.category}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Skills;
