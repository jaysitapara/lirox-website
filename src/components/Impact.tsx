'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Counter from './Counter';

const Impact = () => {
  return (
    <section className="min-h-screen flex items-center bg-black relative overflow-hidden border-t border-white/5 py-24 md:py-0">
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-16 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-32 w-full">
          {/* Left Column: Mission Description */}
          <div className="flex-1 w-full flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[10px] tracking-[0.5em] uppercase font-black text-[#DE6A48] mb-12 block">
                [ SYSTEM / MISSION ]
              </span>
              <h2 className="text-6xl md:text-8xl lg:text-[110px] font-black mb-12 text-white uppercase tracking-tighter leading-[0.82]">
                 THE <br /> ARCHITECTURE <br /> <span className="text-white/20">OF INTELLIGENCE</span>
              </h2>
              <p className="text-white/40 text-[10px] md:text-xs uppercase tracking-[0.4em] leading-relaxed max-w-xl">
                 FOUNDED TO ADDRESS THE SCALE AND COMPLEXITY OF DATA IN THE INTELLIGENCE AGE.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Key Metrics */}
          <div className="flex-1 w-full flex flex-col justify-center lg:items-end">
             <motion.div 
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="w-full max-w-2xl"
             >
                <div className="text-left lg:text-right mb-12">
                   <div className="text-6xl md:text-[100px] font-black text-white leading-none tracking-tighter tabular-nums mb-4">
                      <Counter value={999} suffix="+" />
                   </div>
                   <div className="text-[10px] tracking-[0.6em] uppercase font-black text-[#DE6A48] ml-2 lg:ml-0">QUERIES RESOLVED/MS</div>
                </div>

                <div className="grid grid-cols-2 gap-16 border-t border-white/10 pt-16">
                   <div className="text-left lg:text-right border-l lg:border-l-0 lg:border-r border-white/10 pl-8 lg:pl-0 lg:pr-12">
                      <div className="text-[9px] tracking-[0.4em] uppercase font-bold text-white/20 mb-4">SYSTEM UPTIME</div>
                      <div className="text-2xl md:text-3xl font-black text-white tabular-nums tracking-tighter flex items-baseline lg:justify-end">
                         <Counter value={99.99} decimals={2} suffix="%" />
                      </div>
                   </div>
                   <div className="text-left border-l border-white/10 pl-8 lg:pl-12">
                      <div className="text-[9px] tracking-[0.4em] uppercase font-bold text-white/20 mb-4">DATA NODES</div>
                      <div className="text-2xl md:text-3xl font-black text-white tabular-nums tracking-tighter flex items-baseline">
                         <Counter value={42000} suffix="+" />
                      </div>
                   </div>
                </div>
             </motion.div>
          </div>
        </div>
      </div>
      
      {/* Decorative center divider hint for ultra-wides */}
      <div className="absolute top-1/2 left-1/2 -translate-y-1/2 w-[1px] h-1/2 bg-white/5 hidden lg:block" />
    </section>
  );
};

export default Impact;
