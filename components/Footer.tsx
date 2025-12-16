import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black/80 backdrop-blur-lg py-12 border-t border-white/10 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="text-center md:text-left">
            <h3 className="text-lg font-bold text-white">{PERSONAL_INFO.name}</h3>
            <p className="text-gray-500 text-sm mt-1">
              Building scalable digital experiences.
            </p>
          </div>

          <div className="flex gap-6">
            <a href={PERSONAL_INFO.linkedin} className="text-gray-400 hover:text-white transition-colors">
              <Linkedin size={20} />
            </a>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="text-gray-400 hover:text-white transition-colors">
              <Mail size={20} />
            </a>
          </div>
          
          <div className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Ajay Chavan. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;