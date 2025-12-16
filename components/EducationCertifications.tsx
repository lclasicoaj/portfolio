import React from 'react';
import { EDUCATION, CERTIFICATIONS } from '../constants';
import { Award, GraduationCap } from 'lucide-react';
import AdobeIcon from '../assets/adobe.png';

const EducationCertifications: React.FC = () => {
  return (
    <section id="education" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Education Column */}
          <div>
            <div className="flex items-center gap-3 mb-8">
                <GraduationCap className="text-primary" size={28} />
                <h2 className="text-3xl font-bold text-white drop-shadow-md">Education</h2>
            </div>
            
            <div className="space-y-6">
              {EDUCATION.map((edu, index) => (
                <div key={index} className="bg-black/40 backdrop-blur-md rounded-xl p-6 border border-white/10 shadow-lg">
                  <h3 className="text-xl font-bold text-white mb-1">{edu.degree}</h3>
                  <p className="text-gray-300 mb-2">{edu.institution}</p>
                  <p className="text-sm text-primary mb-4">{edu.period}</p>
                  <p className="text-gray-400 text-sm">{edu.details}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div id="certifications">
             <div className="flex items-center gap-3 mb-8">
                <Award className="text-primary" size={28} />
                <h2 className="text-3xl font-bold text-white drop-shadow-md">Certifications</h2>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {CERTIFICATIONS.map((cert, index) => (
                <div key={index} className="bg-black/40 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:bg-white/5 transition-all flex items-start gap-4 shadow-lg">
                  <div className="p-3 bg-white/5 rounded-lg text-primary">
                    <img src={AdobeIcon} alt="Adobe" className="w-8 h-8 object-contain opacity-80" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white leading-tight mb-1">{cert.subtitle}</h3>
                    <p className="text-sm text-gray-300">{cert.title}</p>
                    <a href={cert.link} className="text-xs text-primary mt-2 inline-block hover:underline">View Certificate</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default EducationCertifications;