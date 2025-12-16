import React from 'react';
import { EXPERIENCE } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-16 text-center drop-shadow-md">Work Experience</h2>
        
        <div className="relative border-l-2 border-white/10 ml-3 md:ml-6 space-y-12">
          {EXPERIENCE.map((exp, index) => (
            <div key={index} className="relative pl-8 md:pl-12">
              {/* Timeline Dot */}
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-black border-2 border-primary shadow-[0_0_10px_rgba(20,184,166,0.8)]"></div>
              
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <div>
                    <h3 className="text-xl font-bold text-white drop-shadow-sm">{exp.role}</h3>
                    <p className="text-primary text-sm font-medium">{exp.company} | {exp.location}</p>
                </div>
                <span className="text-xs text-gray-300 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 mt-2 sm:mt-0 w-fit">
                  {exp.period}
                </span>
              </div>
              
              <div className="bg-black/40 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-primary/30 transition-colors shadow-lg">
                <ul className="list-disc list-outside ml-4 space-y-2 text-gray-300 text-sm leading-relaxed marker:text-primary">
                  {exp.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;