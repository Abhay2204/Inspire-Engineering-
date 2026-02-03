import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../constants';
import { Plus } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 bg-gray-50 relative scroll-mt-20">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="text-brand-orange font-bold uppercase tracking-[0.2em] mb-4">Our Expertise</h4>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-black">
              INTEGRATED <br /> SOLUTIONS
            </h2>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/3 text-gray-500 mt-6 md:mt-0"
          >
            We combine technical precision with hands-on experience to deliver solutions that stand the test of time.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white p-10 hover:shadow-2xl transition-all duration-500 border-b-4 border-transparent hover:border-brand-orange relative overflow-hidden"
              >
                {/* Number Watermark */}
                <span className="absolute top-4 right-6 text-6xl font-display font-bold text-gray-100 group-hover:text-orange-50 transition-colors duration-500 select-none">
                  0{index + 1}
                </span>

                <div className="w-16 h-16 bg-brand-black text-white flex items-center justify-center mb-8 group-hover:bg-gradient-brand group-hover:scale-110 transition-all duration-500 rounded-sm">
                  <Icon size={32} strokeWidth={1.5} />
                </div>

                <h3 className="text-2xl font-display font-bold text-brand-black mb-4 group-hover:translate-x-2 transition-transform duration-300">
                  {service.title}
                </h3>
                
                <p className="text-gray-500 leading-relaxed mb-8 group-hover:text-gray-600">
                  {service.description}
                </p>

                <div className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center text-gray-400 group-hover:border-brand-orange group-hover:text-brand-orange transition-all duration-300">
                  <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;