'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Image from 'next/image';

const protocols = [
  {
    id: "01",
    title: "INGESTION PHASE",
    description: "Multi-modal data streams are normalized and prepared for high-fidelity neural processing.",
    details: ["Structured/Unstructured support", "Real-time stream sync", "Encrypted transmission"],
    bg: "bg-black",
    text: "text-white",
    accent: "bg-[#DE6A48]"
  },
  {
    id: "02",
    title: "SYNTHESIS PROTOCOL",
    description: "Our core intelligence layer identifies latent patterns using proprietary synthesis algorithms.",
    details: ["Cross-domain inference", "Heuristic validation", "Contextual layering"],
    bg: "bg-black",
    text: "text-white",
    accent: "bg-white"
  },
  {
    id: "03",
    title: "OUTPUT PROPAGATION",
    description: "Actionable intelligence is delivered via specialized interfaces and secure API endpoints.",
    details: ["99.9% precision relay", "Low-latency delivery", "Automated orchestration"],
    bg: "bg-black",
    text: "text-white",
    accent: "bg-white"
  }
];

const HowItWorks = () => {
  const [isArchitectureOpen, setIsArchitectureOpen] = useState(false);

  return (
    <section id="how-it-works" className="bg-black text-white relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-16 pt-32 pb-16">
        <div className="flex flex-col md:flex-row justify-between items-start mb-24">
          <div className="max-w-3xl">
            <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-white/40 mb-10 block">
               [ SECTION / PROTOCOL ]
            </span>
            <h2 className="text-4xl md:text-8xl font-bold mb-8 uppercase tracking-tighter leading-none">
              A &nbsp;FOUNDATION <br /> <span className="text-white/30 text-3xl md:text-5xl">F O R &nbsp; T H E &nbsp; N E X T &nbsp; E R A</span>
            </h2>
            <p className="text-white/50 text-base uppercase tracking-widest leading-relaxed max-w-xl">
              Our engineering protocol ensures every data point is transformed into institutional-grade intelligence.
            </p>
          </div>
          <div className="mt-4 opacity-30 hover:opacity-100 transition-all duration-500">
            <img 
              src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=300&auto=format&fit=crop" 
              alt="Detailed neural network architecture schematic showing high-throughput data node connections" 
              className="w-100 h-100 object-cover border border-white/10 grayscale contrast-125 brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-700"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col">
        {protocols.map((protocol, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className={`w-full py-24 md:py-32 ${protocol.bg} ${protocol.text} border-t border-white/5`}
          >
            <div className="container mx-auto px-6 md:px-16">
              <div className="flex flex-col md:flex-row items-start">
                <div className="md:w-1/4 mb-12 md:mb-0">
                  <div className={`w-12 h-1 bg-white mb-6 ${index === 1 ? 'bg-white' : 'bg-[#DE6A48]'}`} />
                  <span className="text-6xl md:text-8xl font-bold tracking-tighter tabular-nums opacity-20">
                    {protocol.id}
                  </span>
                </div>
                
                <div className="md:w-2/4 pr-12">
                  <h3 className="text-3xl md:text-5xl font-bold mb-8 tracking-tight uppercase leading-none">
                    {protocol.title}
                  </h3>
                  <p className="uppercase text-sm tracking-[0.15em] leading-relaxed mb-12 text-white/50">
                    {protocol.description}
                  </p>
                </div>

                <div className="md:w-1/4">
                  <ul className="space-y-4">
                    {protocol.details.map((detail, i) => (
                      <li key={i} className="flex items-center text-[10px] font-bold tracking-[0.2em] uppercase opacity-60">
                        <div className={`w-1 h-1 mr-4 ${index === 1 ? 'bg-white' : 'bg-white'}`} />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-black py-24 text-center border-t border-white/10">
          <div 
            onClick={() => setIsArchitectureOpen(true)}
            className="inline-block border border-white/20 p-1 hover:border-white transition-all group"
          >
              <div className="bg-white text-black text-[10px] tracking-[0.4em] uppercase font-bold px-10 py-4 cursor-pointer hover:bg-white/90 transition-all">
                  [ VIEW FULL ARCHITECTURE ]
              </div>
          </div>
      </div>

      {/* Full Architecture Modal */}
      <AnimatePresence>
        {isArchitectureOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-6 md:p-12 overflow-hidden"
          >
            <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
            
            {/* Modal Header */}
            <div className="w-full max-w-[1400px] flex items-center justify-between mb-12 relative z-10 px-4">
               <div>
                  <span className="text-[10px] tracking-[0.5em] text-[#DE6A48] font-bold uppercase mb-4 block">
                    [ SYSTEM / SCHEMATIC ]
                  </span>
                  <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tighter">
                    LIROX NEURAL CORE <span className="text-white/20">V.3.4</span>
                  </h2>
               </div>
               <button 
                 onClick={() => setIsArchitectureOpen(false)}
                 className="p-4 bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
               >
                 <X className="w-8 h-8 text-white group-hover:rotate-90 transition-transform duration-500" />
               </button>
            </div>

            {/* Architecture Image Container */}
            <div className="w-full max-w-[1400px] flex-grow relative bg-[#050505] border border-white/10 shadow-2xl shadow-white/5 overflow-auto custom-scrollbar">
               <div className="min-w-[1000px] relative h-full">
                  <Image 
                    src="/assets/architecture.png" 
                    alt="Lirox Full Neural Architecture Schematic" 
                    fill 
                    className="object-contain p-8 md:p-16"
                    priority
                  />
               </div>
            </div>

            {/* Modal Footer / Metadata */}
            <div className="w-full max-w-[1400px] mt-12 flex flex-wrap gap-12 relative z-10 justify-between items-end px-4">
               <div className="flex gap-16">
                  <div>
                    <div className="text-[9px] tracking-[0.4em] text-white/30 uppercase mb-2">AUTH CODE</div>
                    <div className="text-[11px] tracking-[0.2em] font-mono text-white/80 uppercase">LX-9922-BETA</div>
                  </div>
                  <div>
                    <div className="text-[9px] tracking-[0.4em] text-white/30 uppercase mb-2">RESOLUTION</div>
                    <div className="text-[11px] tracking-[0.2em] font-mono text-white/80 uppercase">8192 X 8192</div>
                  </div>
               </div>
               
               <p className="text-[10px] tracking-[0.2em] text-white/40 uppercase max-w-md text-right leading-loose">
                 THIS DOCUMENT IS PROPRIETARY AND CONFIDENTIAL. UNAUTHORIZED REPRODUCTION IS STRICTLY PROHIBITED BY LIROX INTELLIGENCE PROTOCOLS.
               </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default HowItWorks;


