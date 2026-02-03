import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const Leadership: React.FC = () => {
  return (
    <section id="leadership" className="py-24 bg-white relative overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row gap-16 items-center">

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-5/12 relative"
          >
            <div className="relative aspect-[3/4] md:aspect-[4/5] bg-gray-100 overflow-hidden rounded-sm">
              <div className="absolute inset-[5px] overflow-hidden rounded-sm">
                {/* Professional Placeholder for Founder */}
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80"
                  alt="Rateeesh N - Founder"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10"></div>

                <div className="absolute bottom-8 left-8 text-white z-20 drop-shadow-lg">
                  <h3 className="text-3xl font-display font-bold">Rateeesh N</h3>
                  <p className="text-brand-orange font-bold uppercase tracking-widest text-xs mt-2">Founder and Proprietor</p>
                </div>
              </div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-brand -z-10 rounded-full blur-2xl opacity-50"></div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full md:w-7/12"
          >
            <h4 className="text-brand-orange font-bold uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
              <span className="w-8 h-[2px] bg-brand-orange"></span>
              Leadership
            </h4>

            <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-black mb-10 leading-tight">
              VISION DRIVING <br />
              <span className="text-transparent bg-clip-text bg-gradient-brand">EXCELLENCE</span>
            </h2>

            <div className="relative">
              <Quote className="absolute -top-6 -left-4 text-gray-100 w-20 h-20 -z-10" />
              <blockquote className="text-xl md:text-2xl text-gray-600 leading-relaxed font-light italic mb-8">
                "With over 17 years of industry experience, I believe in building systems that last — driven by integrity, safety, and precision. Every project is a commitment to quality, and every team member is a reflection of our values."
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="h-[2px] w-12 bg-brand-black"></div>
                <div>
                  <p className="font-display font-bold text-lg text-brand-black">Inspire Engineering Services</p>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">Est. 2018</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Leadership;