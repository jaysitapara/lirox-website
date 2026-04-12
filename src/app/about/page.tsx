'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Target, Users, Zap, Shield } from 'lucide-react';

const values = [
  { icon: Target, title: "PRECISION", description: "INSTITUTIONAL-GRADE ACCURACY IN EVERY NEURAL INFERENCE." },
  { icon: Users, title: "ORCHESTRATION", description: "SEAMLESS SYNC ACROSS DIVERSE TECHNICAL ECOSYSTEMS." },
  { icon: Zap, title: "VELOCITY", description: "LOW-LATENCY DATA PROPAGATION FOR REAL-TIME DECISIONS." },
  { icon: Shield, title: "INTEGRITY", description: "SYSTEM-WIDE ENCRYPTION AND VERIFIED DATA CONSISTENCY." }
];

export default function AboutPage() {
  return (
    <main className="bg-black min-h-screen">
      <Navbar />
      <section className="pt-48 pb-32 grid-bg">
        <div className="container mx-auto px-6 md:px-16">
          <div className="flex flex-col md:flex-row items-start gap-24 mb-48 border-b border-white/5 pb-32">
            <div className="flex-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="mb-8"
              >
                <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-[#DE6A48] border border-[#DE6A48]/30 px-4 py-2">
                   MISSION PROTOCOL
                </span>
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-6xl md:text-9xl font-black mb-16 uppercase tracking-tighter leading-none"
              >
                THE ARCHITECTURE <br /> <span className="text-white/20">OF INTELLIGENCE</span>
              </motion.h1>
            </div>
            
            <div className="flex-1 space-y-12 pt-12 self-stretch">
               <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-white/50 leading-relaxed uppercase tracking-[0.25em] max-w-xl"
              >
                FOUNDED TO ADDRESS THE SCALE AND COMPLEXITY OF DATA IN THE INTELLIGENCE AGE.
              </motion.p>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-sm text-white/30 leading-loose uppercase tracking-[0.15em] max-w-lg"
              >
                WE ARE BUILDING THE FOUNDATIONAL LAYER FOR SPECIALIZED AI SYSTEMS. 
                OUR INFRASTRUCTURE ENSURES THAT INFORMATION IS NOT JUST PROCESSED, 
                BUT SYNTHESIZED INTO STRATEGIC ADVANTAGE.
              </motion.p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight">
                CORE <br /> <span className="text-white/20">PRINCIPLES</span>
            </h2>
            <div className="text-[10px] tracking-[0.3em] uppercase font-bold text-white/40 mb-2">
                FOUNDRY / PRINCIPLES
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/10 border-collapse mb-48">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-16 border-r border-b border-white/10 bg-[#060606] group hover:bg-black transition-colors"
              >
                <div className="w-12 h-12 border border-white/10 flex items-center justify-center mb-12 group-hover:border-[#DE6A48] transition-colors">
                  <value.icon className="w-5 h-5 text-white/40 group-hover:text-[#DE6A48]" strokeWidth={1} />
                </div>
                <h3 className="text-xl font-black text-white mb-8 tracking-widest uppercase">{value.title}</h3>
                <p className="text-white/30 text-[10px] leading-relaxed uppercase tracking-[0.2em]">{value.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="p-16 md:p-32 border border-white/10 relative overflow-hidden text-left bg-black">
             <div className="absolute top-0 right-0 w-1/2 h-full grid-bg opacity-10 pointer-events-none" />
             <h2 className="text-5xl md:text-7xl font-black mb-12 uppercase tracking-tighter max-w-3xl leading-none">
                ENGINEERED FOR THE <span className="text-white/20">NEXT FRONTIER</span>
             </h2>
             <p className="text-white/40 max-w-2xl mb-20 uppercase tracking-[0.25em] text-sm leading-relaxed">
               LIROX IS MORE THAN AN INTERFACE. IT IS A SYNCHRONIZED INTELLIGENCE LAYER 
               OPERATING AT THE EDGE OF TECHNICAL FEASIBILITY.
             </p>
             <div className="flex flex-wrap gap-16">
                <div className="text-white/60 text-[10px] tracking-[0.5em] uppercase font-bold border-b border-white/20 pb-4">DISTRIBUTED NODES</div>
                <div className="text-white/60 text-[10px] tracking-[0.5em] uppercase font-bold border-b border-white/20 pb-4">NEURAL SYNTHESIS</div>
                <div className="text-white/60 text-[10px] tracking-[0.5em] uppercase font-bold border-b border-white/20 pb-4">SECURE RELAY</div>
             </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

