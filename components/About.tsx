
import React from 'react';
import { PERSONAL_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <h2 className="text-4xl font-display font-black tracking-tighter uppercase">
            THE <br />
            <span className="text-slate-500">ENGINEER</span>
          </h2>
          <div className="w-16 h-1.5 bg-cyan-500 mt-4 rounded-full"></div>
        </div>
        
        <div className="lg:col-span-8 space-y-6">
          <p className="text-2xl font-light text-slate-300 leading-relaxed italic">
            "We are building the digital future of Ghana, one line of clean code at a time."
          </p>
          <div className="h-px w-full bg-slate-800"></div>
          <p className="text-lg text-slate-400 leading-relaxed max-w-3xl">
            {PERSONAL_INFO.bio}
          </p>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-6">
            <div>
              <div className="text-3xl font-black text-white">08+</div>
              <div className="text-sm text-slate-500 uppercase tracking-widest font-bold">Years in Tech</div>
            </div>
            <div>
              <div className="text-3xl font-black text-white">45+</div>
              <div className="text-sm text-slate-500 uppercase tracking-widest font-bold">Accra Projects</div>
            </div>
            <div>
              <div className="text-3xl font-black text-white">12</div>
              <div className="text-sm text-slate-500 uppercase tracking-widest font-bold">Retail Systems</div>
            </div>
            <div>
              <div className="text-3xl font-black text-white">99%</div>
              <div className="text-sm text-slate-500 uppercase tracking-widest font-bold">Uptime Goal</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
