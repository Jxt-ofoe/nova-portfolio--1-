
import React from 'react';
import { PROJECTS } from '../constants';
import { ExternalLink } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div className="opacity-0 reveal" style={{ animationDelay: '0.4s' }}>
          <h2 className="text-4xl font-display font-black mb-4 uppercase">LIVE SOLUTIONS</h2>
          <p className="text-slate-400 max-w-xl">
            From multi-tenant commerce to mission-critical infrastructure, these projects represent my commitment to engineering excellence.
          </p>
        </div>
        <div className="text-cyan-400 font-bold border-b border-cyan-400 pb-1 cursor-pointer hover:text-cyan-300 hover:border-cyan-300 transition-colors opacity-0 reveal" style={{ animationDelay: '0.5s' }}>
          Explore Full Stack
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PROJECTS.map((project, index) => (
          <div 
            key={project.id} 
            className="group relative bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-500 opacity-0 reveal"
            style={{ animationDelay: `${0.6 + index * 0.15}s` }}
          >
            <div className="aspect-video relative overflow-hidden bg-slate-800">
              <img 
                src={project.imageUrl} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80"></div>
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-slate-900/60 backdrop-blur-sm">
                <a 
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-white text-slate-900 rounded-full font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                >
                  Launch App <ExternalLink size={18} />
                </a>
              </div>
            </div>

            <div className="p-8">
              <div className="flex flex-wrap gap-2 mb-4">
                {project.techStack.map((tech) => (
                  <span 
                    key={tech} 
                    className="px-3 py-1 bg-slate-800/50 text-slate-400 text-xs font-bold rounded-full border border-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <h3 className="text-2xl font-black mb-2 group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-slate-400 leading-relaxed mb-6">
                {project.description}
              </p>
              <div className="flex items-center gap-2 text-cyan-400 text-sm font-medium">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Deployment Active
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
