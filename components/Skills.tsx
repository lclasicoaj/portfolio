import React, { useEffect, useRef } from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current && blob1Ref.current && blob2Ref.current) {
        const { top } = sectionRef.current.getBoundingClientRect();
        // Parallax effect: Move blobs in opposition to scroll to create depth
        // Creating a "slower" background feel relative to the foreground
        
        blob1Ref.current.style.transform = `translateY(${top * -0.15}px)`;
        blob2Ref.current.style.transform = `translateY(${top * -0.08}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial position calculation
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="skills" className="py-20 relative overflow-hidden" ref={sectionRef}>
      {/* Parallax Background Elements */}
      <div 
        ref={blob1Ref}
        className="absolute top-10 -left-10 w-96 h-96 bg-primary/10 rounded-full blur-[80px] -z-10 pointer-events-none opacity-60"
      />
      <div 
        ref={blob2Ref}
        className="absolute -bottom-10 -right-10 w-80 h-80 bg-purple-500/10 rounded-full blur-[80px] -z-10 pointer-events-none opacity-60"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-3xl font-bold text-white mb-16 text-center drop-shadow-md">Technical Skills</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS.map((skillGroup, index) => {
            const Icon = skillGroup.icon;
            return (
              <div key={index} className="group bg-black/40 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-primary/30 transition-all shadow-lg hover:-translate-y-1 duration-300">
                <div className="flex items-center gap-3 mb-4 border-b border-white/10 pb-2">
                    <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                        <Icon className="text-primary w-6 h-6 transform transition-transform duration-500 group-hover:rotate-12" />
                    </div>
                    <h3 className="text-lg font-bold text-primary group-hover:text-primaryGlow transition-colors">
                        {skillGroup.category}
                    </h3>
                </div>
                
                <div className="flex flex-col gap-2">
                  {skillGroup.items.map((skill) => (
                    <div 
                      key={skill} 
                      className="flex items-center gap-2 w-full group/item hover:scale-105 origin-left transition-transform duration-200 cursor-default"
                      title={skill}
                    >
                      <span className="w-1.5 h-1.5 flex-shrink-0 bg-primary rounded-full shadow-[0_0_8px_rgba(20,184,166,0.8)] group-hover/item:scale-150 transition-transform duration-300"></span>
                      <span className="text-gray-300 text-sm group-hover/item:text-white transition-colors truncate">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;