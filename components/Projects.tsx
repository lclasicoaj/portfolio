import React from 'react';
import { PROJECTS } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-4 text-center drop-shadow-md">Key Initiatives</h2>
        <p className="text-gray-300 text-center mb-16 max-w-2xl mx-auto drop-shadow-sm">
          Highlights of complex AEM implementations and technical solutions delivered.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => {
            const Icon = project.icon;
            return (
              <div key={index} className="group bg-black/40 backdrop-blur-md rounded-xl overflow-hidden border border-white/10 hover:border-primary/40 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-white/5 rounded-lg text-primary">
                      <Icon size={28} />
                    </div>
                    {/* Placeholder for link if available */}
                    <a href="#" className="text-gray-500 hover:text-white transition-colors">
                      <ArrowUpRight size={20} />
                    </a>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-300 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs font-medium px-3 py-1 bg-white/5 text-gray-300 rounded-full border border-white/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;