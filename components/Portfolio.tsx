import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const Portfolio: React.FC = () => {
  return (
    <section id="projects" className="py-32 bg-brand-black text-white overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-6 md:px-12 mb-20">
        <div className="flex flex-col md:flex-row items-end justify-between">
           <motion.div
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
           >
              <h4 className="text-brand-orange font-bold uppercase tracking-[0.2em] mb-4">Featured Works</h4>
              <h2 className="text-5xl md:text-6xl font-display font-bold text-white">
                RECENT <span className="text-transparent bg-clip-text bg-gradient-brand">PROJECTS</span>
              </h2>
           </motion.div>
           
           <motion.a 
             href="#"
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="hidden md:flex items-center gap-2 border-b border-white/30 pb-1 text-sm font-bold uppercase tracking-widest hover:text-brand-orange hover:border-brand-orange transition-all"
           >
             View All Works <ArrowUpRight size={16} />
           </motion.a>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="group relative h-[500px] overflow-hidden bg-brand-dark cursor-pointer"
            >
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-70 group-hover:opacity-100"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 transition-opacity duration-300" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-brand-orange font-bold uppercase tracking-widest text-xs mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-display font-bold text-white mb-2 leading-tight">
                    {project.title}
                  </h3>
                  <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-500">
                    <p className="text-gray-400 text-sm mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                      {project.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center md:hidden">
          <a href="#" className="inline-block px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors">
            View All Works
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;