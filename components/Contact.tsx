import React, { useState } from 'react';
import { Mail, Linkedin, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const { name, email, message } = formData;
      if (!name || !email || !message) {
        alert('Please fill out all fields before sending.');
        return;
      }

      // Use mailto to open the user's email client with a pre-filled message.
      // This avoids requiring a backend. If you prefer server-side sending,
      // we can add EmailJS or a server endpoint later.
      const subject = `Website contact: ${name}`;
      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailto = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      // Attempt to open mail client
      try {
        window.location.href = mailto;
      } catch (err) {
        // Fallback: open in new tab
        window.open(mailto, '_blank');
      }

      setFormData({ name: '', email: '', message: '' });
    };

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-3xl font-bold text-white mb-16 text-center drop-shadow-md">Contact Me</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Get In Touch</h3>
            <p className="text-gray-300 mb-8 leading-relaxed drop-shadow-sm">
              Feel free to contact me for any work, suggestions, or just to say hi! 
              I am always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>
            
            <div className="space-y-6">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-4 text-gray-300 hover:text-primary transition-colors group">
                <div className="p-3 bg-white/10 backdrop-blur-md rounded-lg group-hover:bg-primary group-hover:text-black transition-colors border border-white/5">
                    <Mail size={20} />
                </div>
                <span>{PERSONAL_INFO.email}</span>
              </a>
              
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-gray-300 hover:text-primary transition-colors group">
                <div className="p-3 bg-white/10 backdrop-blur-md rounded-lg group-hover:bg-primary group-hover:text-black transition-colors border border-white/5">
                    <Linkedin size={20} />
                </div>
                <span>LinkedIn Profile</span>
              </a>

              
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-black/40 p-8 rounded-2xl border border-white/10 backdrop-blur-md shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors placeholder-gray-500"
                  placeholder="Your name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors placeholder-gray-500"
                  placeholder="Your email"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors placeholder-gray-500 resize-none"
                  placeholder="Your message"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-black font-bold py-3 px-6 rounded-lg hover:bg-primaryGlow transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
              >
                Send Message
                <Send size={18} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;