/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, Linkedin, Mail, ExternalLink, ChevronRight, Terminal } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'about' | 'projects' | 'contact'>('home');
  const [showRecruiterModal, setShowRecruiterModal] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'about':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-2xl mx-auto p-8 bg-black/5 rounded-3xl backdrop-blur-sm border border-black/10"
          >
            <h2 className="text-3xl font-bold mb-6 font-mono uppercase tracking-tighter">About Me</h2>
            <p className="text-lg leading-relaxed mb-4">
              I am a Computer Science postgraduate student and MERN stack developer passionate about building practical web applications that solve real-world problems. 
              I recently completed a MERN Stack internship at Srishti Campus, where I gained hands-on experience developing full-stack applications using MongoDB, Express.js, React, and Node.js.
            </p>
            <p className="text-lg leading-relaxed">
              One of my key projects is <span className="italic font-bold">UmamiCircle</span>, a social media platform that allows users to create posts, interact with content, and connect with others. 
              I enjoy learning new technologies, improving my backend development skills, and building scalable applications that create meaningful impact.
            </p>
            <button 
              onClick={() => setActiveTab('home')}
              className="mt-8 flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:underline"
            >
              <ChevronRight className="w-4 h-4 rotate-180" /> Back to Home
            </button>
          </motion.div>
        );
      case 'projects':
        const projects = [
          {
            title: "UmamiCircle",
            description: "A premium food-focused social media platform for culinary enthusiasts to share creations, discover recipes, and connect with a global community, developed using the MERN stack.",
            live: "https://umami-circle.vercel.app/",
            github: "https://github.com/premjithx86/UmamiCircle",
            image: "https://i.ibb.co/R4ZS4qrt/home.png"
          },
          {
            title: "Simple POS-Software",
            description: "A Java-based application designed to streamline retail transactions, manage product sales, billing, and inventory, developed with Java, JavaFX, and IntelliJ IDEA.",
            github: "https://github.com/premjithx86/POS-Software",
            image: "https://i.ibb.co/MkxsyD2P/Screenshot-2026-03-17-114747.png"
          },
          {
            title: "EV Connect",
            description: "A web-based platform for electric vehicle users to interact, share knowledge, and access essential EV-related services.",
            live: "https://ev-connect-production.up.railway.app/",
            github: "https://github.com/premjithx86/EV-Connect",
            image: "https://i.ibb.co/jPp4K3BX/Screenshot-2026-03-17-115314.png"
          }
        ];
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-4xl mx-auto p-8"
          >
            <h2 className="text-3xl font-bold mb-8 font-mono uppercase tracking-tighter text-center">Featured Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((project, i) => (
                <div key={i} className="bg-black/5 p-6 rounded-2xl border border-black/10 hover:bg-black/10 transition-colors group">
                  <div className="w-full h-40 bg-black/20 rounded-xl mb-4 overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-2 uppercase">{project.title}</h3>
                  <p className="text-sm opacity-70 mb-4">{project.description}</p>
                  <div className="flex gap-4">
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-5 h-5 cursor-pointer hover:text-blue-600" />
                      </a>
                    )}
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-5 h-5 cursor-pointer hover:text-blue-600" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <button 
              onClick={() => setActiveTab('home')}
              className="mt-12 mx-auto flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:underline"
            >
              <ChevronRight className="w-4 h-4 rotate-180" /> Back to Home
            </button>
          </motion.div>
        );
      case 'contact':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-md mx-auto p-8 bg-black/5 rounded-3xl backdrop-blur-sm border border-black/10"
          >
            <h2 className="text-3xl font-bold mb-6 font-mono uppercase tracking-tighter">Get in Touch</h2>
            <div className="space-y-6">
              <a href="mailto:premjithp17@gmail.com" className="flex items-center gap-4 p-4 bg-white/20 rounded-xl hover:bg-white/40 transition-colors">
                <Mail className="w-6 h-6" />
                <span className="font-bold">premjithp17@gmail.com</span>
              </a>
              <a href="https://www.linkedin.com/in/premjithpp/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-white/20 rounded-xl hover:bg-white/40 transition-colors">
                <Linkedin className="w-6 h-6" />
                <span className="font-bold">linkedin.com/in/premjithpp</span>
              </a>
              <a href="https://github.com/premjithx86" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-white/20 rounded-xl hover:bg-white/40 transition-colors">
                <Github className="w-6 h-6" />
                <span className="font-bold">github.com/premjithx86</span>
              </a>
            </div>
            <button 
              onClick={() => setActiveTab('home')}
              className="mt-8 flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:underline"
            >
              <ChevronRight className="w-4 h-4 rotate-180" /> Back to Home
            </button>
          </motion.div>
        );
      default:
        return (
          <div className="flex flex-col items-center justify-between h-full py-12">
            {/* Top Section */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h1 className="text-2xl md:text-3xl font-bold mb-8 text-black/90">
                Welcome to my portfolio!
              </h1>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => setShowRecruiterModal(true)}
                  className="px-8 py-4 bg-[#1D4ED8] text-white rounded-full font-bold uppercase tracking-wider shadow-lg hover:bg-blue-700 transition-all active:scale-95"
                >
                  For Recruiters
                </button>
                <button 
                  onClick={() => setActiveTab('projects')}
                  className="px-8 py-4 bg-white text-black rounded-full font-bold uppercase tracking-wider shadow-lg hover:bg-gray-100 transition-all active:scale-95"
                >
                  View My Work
                </button>
              </div>
            </motion.div>

            {/* Middle Section - The Device or Animated Character */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
              className="relative group cursor-pointer flex items-center justify-center"
            >
              <div className="relative">
                {/* Animated Video Character (if provided) */}
                <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  className="w-full max-w-[500px] drop-shadow-2xl relative z-10 mix-blend-multiply"
                  style={{ filter: 'contrast(1.1) brightness(1.1)' }}
                >
                  <source src="/character_animation.mp4" type="video/mp4" />
                  {/* Fallback to static image if video fails or isn't present */}
                  <img 
                    src="/untitled.png" 
                    alt="Electronic Device" 
                    className="w-full max-w-[500px] drop-shadow-2xl"
                  />
                </video>

                {/* Interactive Glow Effect */}
                <div className="absolute inset-0 bg-green-500/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-0" />
              </div>
            </motion.div>

            {/* Bottom Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-center"
            >
              <h2 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 text-black">
                PREMJITH
              </h2>
              <nav className="flex items-center justify-center gap-4 md:gap-8 text-sm md:text-lg font-bold uppercase tracking-[0.2em] text-black/80">
                <button onClick={() => setActiveTab('about')} className="hover:text-black transition-colors">About</button>
                <span className="opacity-30">|</span>
                <button onClick={() => setActiveTab('projects')} className="hover:text-black transition-colors">Projects</button>
                <span className="opacity-30">|</span>
                <button onClick={() => setActiveTab('contact')} className="hover:text-black transition-colors">Contact</button>
              </nav>
            </motion.div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#FFC107] text-black font-sans selection:bg-black selection:text-white overflow-x-hidden">
      {/* Background Texture/Grain */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]" />

      <main className="relative z-10 container mx-auto px-4 h-screen">
        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </main>

      {/* Recruiter Contact Modal */}
      <AnimatePresence>
        {showRecruiterModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#ffc107] rounded-3xl p-8 max-w-sm w-full shadow-2xl relative overflow-hidden border border-black/10"
            >
              {/* Decorative background element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -mr-16 -mt-16" />
              
              <h3 className="text-2xl font-bold mb-6 text-black relative z-10">Contact Premjith</h3>
              
              <div className="space-y-4 relative z-10">
                <a 
                  href="tel:+917994466863"
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-blue-50 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                      <Terminal className="w-5 h-5" /> {/* Using Terminal as a techy phone icon placeholder or just keep it simple */}
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Mobile</p>
                      <p className="font-bold text-black">+91 79944 66863</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-blue-500 transition-colors" />
                </a>

                <a 
                  href="mailto:premjithp17@gmail.com"
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-blue-50 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Email</p>
                      <p className="font-bold text-black">premjithp17@gmail.com</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-blue-500 transition-colors" />
                </a>
              </div>

              <button 
                onClick={() => setShowRecruiterModal(false)}
                className="mt-8 w-full py-4 bg-black text-white rounded-2xl font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Decorative Elements */}
      <div className="fixed bottom-4 left-4 flex items-center gap-2 opacity-20 font-mono text-[10px] uppercase tracking-widest">
        <Terminal className="w-3 h-3" />
        <span>System Active // v2.0.4</span>
      </div>
    </div>
  );
}
