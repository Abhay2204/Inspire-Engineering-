import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowRight, Instagram, Linkedin, Facebook } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <footer id="contact" className="bg-brand-black text-white pt-24 pb-10 relative overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Big CTA */}
        <div className="border-b border-white/10 pb-20 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row items-center justify-between gap-10"
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white max-w-4xl leading-[0.9]">
              READY TO BUILD <br />
              SOMETHING <span className="text-transparent bg-clip-text bg-gradient-brand">ENDURING?</span>
            </h2>
            <a href="mailto:contact@ies.com" className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-brand-orange text-white flex items-center justify-center font-bold uppercase tracking-widest hover:scale-110 transition-transform duration-300 shadow-[0_0_40px_rgba(255,77,0,0.4)] text-center text-xs md:text-sm">
              Let's Talk
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-8">
               <div className="w-10 h-10 bg-white text-brand-black flex items-center justify-center font-display font-bold text-xl rounded-sm">
                 I
               </div>
               <span className="font-display font-bold text-2xl">IES<span className="text-brand-orange">.</span></span>
            </div>
            <p className="text-gray-400 max-w-md leading-relaxed mb-8">
              Inspire Engineering Services delivers world-class industrial fabrication and erection solutions. Building trust through precision since 2018.
            </p>
            <div className="flex gap-4">
              {[Facebook, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Explore</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Services', 'Projects', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(' ', '')}`} className="text-gray-400 hover:text-brand-orange transition-colors flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-2 h-[1px] bg-brand-orange transition-all duration-300"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-gray-400">
                <MapPin className="shrink-0 text-brand-orange" size={20} />
                <span>Industrial Area Phase II, New Delhi, India 110020</span>
              </li>
              <li className="flex items-center gap-4 text-gray-400">
                <Phone className="shrink-0 text-brand-orange" size={20} />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-4 text-gray-400">
                <Mail className="shrink-0 text-brand-orange" size={20} />
                <span>info@ies-india.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 border-t border-white/10 pt-8 uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} Inspire Engineering Services.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;