import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, TrendingUp, Users } from 'lucide-react';
import { STATS } from '../constants';
import groupImage from '../assets/group.jpg';
import fabImage from '../assets/fab.png';
import eretImage from '../assets/eret.png';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-white relative overflow-hidden scroll-mt-20">
      {/* Background Typography */}
      <div className="absolute top-20 right-0 font-display font-bold text-[20rem] text-gray-50 leading-none select-none -z-10 opacity-60 pointer-events-none">
        IES
      </div>

      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-20">

          {/* Left Content */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-[2px] bg-brand-orange"></div>
                <h4 className="text-brand-orange font-bold uppercase tracking-[0.2em]">About The Company</h4>
              </div>

              <h2 className="text-5xl md:text-6xl font-display font-bold text-brand-black mb-8 leading-[1.1]">
                ENGINEERING THE <br />
                <span className="text-transparent bg-clip-text bg-gradient-brand">FUTURE OF INDUSTRY</span>
              </h2>

              <p className="text-gray-500 text-lg leading-relaxed mb-10 border-l-4 border-gray-100 pl-6">
                Inspire Engineering Services (IES) stands at the forefront of industrial infrastructure. Since 2018, we have translated complex engineering challenges into robust realities. Our commitment goes beyond fabrication; it is about creating sustainable value through precision, safety, and unwavering reliability.
              </p>

              <div className="space-y-8">
                {[
                  { title: "Safety First", desc: "Zero incident policy with rigorous protocols.", icon: ShieldCheck },
                  { title: "Innovation Driven", desc: "Adopting modern techniques for complex problems.", icon: TrendingUp },
                  { title: "Client Centric", desc: "Tailored solutions ensuring 100% satisfaction.", icon: Users },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 * idx, duration: 0.6 }}
                    className="flex items-start gap-5 group p-4 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <div className="w-14 h-14 bg-white shadow-lg rounded-full flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition-all duration-300 shrink-0">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-xl text-brand-black mb-1">{item.title}</h4>
                      <p className="text-gray-500 text-sm">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Visuals - Bento Style */}
          <div className="lg:w-1/2 relative">
            <div className="grid grid-cols-2 gap-4 h-full">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="col-span-2 h-64 md:h-80 rounded-sm overflow-hidden relative group shadow-2xl"
              >
                <img
                  src={groupImage}
                  alt="Industrial"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/60 to-transparent"></div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-white p-8 flex flex-col justify-center items-center text-center relative overflow-hidden group shadow-xl"
              >
                <img
                  src={fabImage}
                  alt="Projects Completed"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-brand-orange/50 backdrop-blur-[1px] z-10"></div>
                <h3 className="text-5xl font-display font-bold relative z-20">{STATS[0].value}</h3>
                <p className="text-xs font-bold uppercase tracking-widest relative z-20 text-white/90 mt-2">{STATS[0].label}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-brand-black p-8 flex flex-col justify-center items-center text-center relative overflow-hidden group shadow-xl"
              >
                <img
                  src={eretImage}
                  alt="Years Experience"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-white/70 backdrop-blur-[1px] z-10"></div>
                <h3 className="text-5xl font-display font-bold relative z-20">{STATS[1].value}</h3>
                <p className="text-xs font-bold uppercase tracking-widest relative z-20 text-brand-black/90 mt-2">{STATS[1].label}</p>
              </motion.div>
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, rotate: -20, scale: 0 }}
              whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-orange rounded-full flex items-center justify-center text-white font-bold text-center p-4 shadow-xl z-10 hidden md:flex"
            >
              <div className="text-sm uppercase tracking-wider leading-tight">
                ISO <br /> Certified
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;