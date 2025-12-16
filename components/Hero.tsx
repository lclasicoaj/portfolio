import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { Linkedin, Mail, FileText } from 'lucide-react';
import HeroVideo from '../assets/Hero-Animation.mp4';
import ProfileImage from '../assets/profile.png';

const Hero: React.FC = () => {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
      {/* Background video blended with theme */}
      <video
        src={HeroVideo}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay filter saturate-90 brightness-90 pointer-events-none z-0"
      />
      {/* subtle color overlay to match theme */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40 pointer-events-none z-5"></div>
      {/* Subtle lighting effects instead of solid blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-8">
            <div className="relative">
              <span className="text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white/10 to-white/5 opacity-50 absolute -top-16 -left-8 select-none">
                A
              </span>
              <h2 className="text-primary font-medium tracking-wide mb-2 drop-shadow-lg">HELLO, I'M AJAY</h2>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight drop-shadow-md">
                I build scalable <span className="text-primary">AEM</span> solutions and robust <span className="text-purple-400">Java</span> applications.
              </h1>
            </div>
            
            <p className="text-gray-300 text-lg max-w-xl leading-relaxed drop-shadow">
              {PERSONAL_INFO.summary}
            </p>

            <div className="flex flex-wrap gap-4">
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 backdrop-blur-md rounded-lg text-white hover:bg-primary hover:text-black transition-all transform hover:-translate-y-1 border border-white/10">
                <Linkedin size={24} />
              </a>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="p-3 bg-white/10 backdrop-blur-md rounded-lg text-white hover:bg-primary hover:text-black transition-all transform hover:-translate-y-1 border border-white/10">
                <Mail size={24} />
              </a>
              <a href={PERSONAL_INFO.resume} download className="flex items-center gap-2 px-6 py-3 bg-primary text-black font-semibold rounded-lg hover:bg-primaryGlow transition-all shadow-lg shadow-primary/20">
                <FileText size={20} />
                Download Resume
              </a>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
             {/* Decorative Frame with Glass Effect */}
            <div className="relative w-72 h-72 md:w-96 md:h-96">
                <div className="absolute inset-0 border-2 border-primary/30 rounded-3xl transform rotate-6 transition-transform hover:rotate-12 duration-500"></div>
                <div className="absolute inset-0 bg-white/5 backdrop-blur-sm rounded-3xl overflow-hidden shadow-2xl border border-white/10 z-10">
                  {/* Profile Image (place your attached image at assets/profile.jpg) */}
                  <img
                    src={ProfileImage}
                    alt="Ajay Chavan"
                    className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
                  />
                  <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent"></div>
                </div>
                {/* Decorative dots */}
                <div className="absolute -top-4 -right-4 w-4 h-4 bg-primary rounded-full shadow-[0_0_15px_rgba(20,184,166,0.8)]"></div>
                <div className="absolute -bottom-4 -left-4 w-4 h-4 bg-purple-500 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.8)]"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;