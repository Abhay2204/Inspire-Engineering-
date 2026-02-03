import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, CheckCircle2, ChevronDown, MoveRight } from 'lucide-react';
import bgVideo from '../assets/background video.mp4';



const Hero: React.FC = () => {


  return (
    <section id="home" className="relative min-h-screen w-full flex flex-col justify-center overflow-hidden bg-white pt-24 lg:pt-0">
      {/* Background - Subtle Grid Pattern */}
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={bgVideo} type="video/mp4" />
        </video>
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-white/70 backdrop-blur-[8px]"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col lg:flex-row items-center h-full flex-grow py-10">

        {/* Left Side - Typography */}
        <div className="w-full max-w-4xl flex flex-col justify-center items-center z-20 pt-10 lg:pt-0 text-center mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="h-[2px] w-12 bg-brand-orange"></div>
            <span className="text-brand-black font-bold uppercase tracking-[0.3em] text-sm">Est. 2018 &mdash; Excellence</span>
            <div className="h-[2px] w-12 bg-brand-orange"></div>
          </motion.div>

          <div className="relative z-10">
            {/* Static Text */}
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-brand-black leading-tight mb-6"
            >
              Welcome to <br />
              <span className="text-brand-orange">
                Inspire Engineering Service
              </span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-500 font-medium max-w-2xl leading-relaxed mt-6 mb-12"
          >
            Providing world-class industrial fabrication, erection, and maintenance solutions. We turn complex engineering challenges into robust realities.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <a
              href="#projects"
              className="group relative px-8 py-4 bg-brand-black text-white font-bold uppercase tracking-widest overflow-hidden hover:bg-brand-orange transition-colors duration-300 shadow-xl shadow-gray-200 rounded-sm text-center"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                Our Projects <ArrowDownRight size={20} />
              </span>
            </a>

            <a
              href="#contact"
              className="group px-8 py-4 border-2 border-brand-black text-brand-black font-bold uppercase tracking-widest hover:bg-gray-50 transition-all duration-300 rounded-sm flex items-center justify-center gap-3"
            >
              Contact Us <MoveRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>


      </div>

      {/* Bottom Info Bar */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="absolute bottom-0 left-0 right-0 z-20 border-t border-gray-100 bg-white/90 backdrop-blur-sm hidden lg:block"
      >
        <div className="container mx-auto px-6 md:px-12 py-5">
          <div className="flex justify-between items-center text-brand-black">
            <div className="flex gap-16">
              {[
                { label: 'Safety First', sub: 'Zero Incident Policy' },
                { label: 'Precision', sub: 'ISO Standards' },
                { label: 'Timely', sub: 'Rapid Execution' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 group cursor-default">
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition-colors">
                    <CheckCircle2 size={18} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold uppercase tracking-wider">{item.label}</span>
                    <span className="text-xs text-gray-400">{item.sub}</span>
                  </div>
                </div>
              ))}
            </div>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-orange"
            >
              Scroll Down <ChevronDown size={16} />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;