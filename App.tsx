import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import EducationCertifications from './components/EducationCertifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen text-gray-200 selection:bg-primary selection:text-black font-sans">
      {/* Fixed Background Video */}
      <div className="fixed inset-0 -z-20 w-full h-full overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute min-w-full min-h-full object-cover"
        >
          {/* Using a stock jellyfish video to match your request. Replace with your local file if needed. */}
          <source src="https://videos.pexels.com/video-files/5453622/5453622-uhd_2560_1440_25fps.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Dark Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-black/70 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <EducationCertifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;