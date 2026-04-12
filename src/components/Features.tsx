'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, LineChart, Wrench, Search, Zap, BarChart3 } from 'lucide-react';

const featureList = [
  {
    title: 'NEURAL INFRASTRUCTURE',
    description: 'SPECIALIZED ARCHITECTURES OPTIMIZED FOR HIGH-THROUGHPUT AI INFERENCE AND DATA RELAY.',
    icon: Brain,
    bg: 'bg-black',
    border: 'border-white/10'
  },
  {
    title: 'PREDICTIVE ANALYTICS',
    description: 'IDENTIFY EMERGING PATTERNS AND MARKET SHIFTS BEFORE THEY MANIFEST IN STANDARD METRICS.',
    icon: LineChart,
    bg: 'bg-black',
    border: 'border-white/10',
    textColor: 'text-white'
  },
  {
    title: 'TOOL ORCHESTRATION',
    description: 'SEAMLESS INTEGRATION WITH EXISTING TECHNICAL STACKS VIA LOW-LATENCY API GATEWAYS.',
    icon: Wrench,
    bg: 'bg-black',
    border: 'border-white/10'
  },
  {
    title: 'TECHNICAL SCHEMATICS',
    description: 'MAINTAIN DEEP CONTEXT ACROSS MULTI-MODAL DATA STREAMS FOR UNIFIED INTELLIGENCE.',
    icon: Search,
    bg: 'bg-black',
    border: 'border-white/10',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?q=80&w=2000&auto=format&fit=crop'
  },
  {
    title: 'REAL-TIME PROPAGATION',
    description: 'INSTANTANEOUS DATA UPDATES ACROSS GLOBAL NODES WITH VERIFIED CONSISTENCY.',
    icon: Zap,
    bg: 'bg-black',
    border: 'border-white/10'
  },
  {
    title: 'DATA SYNDICATION',
    description: 'HIGH-FIDELITY DATA RENDERING FOR COMPLEX TECHNICAL AND FINANCIAL DATASETS.',
    icon: BarChart3,
    bg: 'bg-black',
    border: 'border-white/10',
    textColor: 'text-white'
  }
];

const Features = () => {
  return (
    <section id="features" className="py-48 relative overflow-hidden bg-black border-t border-white/10">
      <div className="container mx-auto px-6 md:px-16">
        <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-12">
          <div className="max-w-3xl">
            <span className="text-[10px] tracking-[0.5em] uppercase font-bold text-[#DE6A48] mb-10 block">
               [ SECTION / 01 ]
            </span>
            <h2 className="text-5xl md:text-8xl font-black mb-10 text-white uppercase tracking-tighter leading-[0.9]">
              CORE <br /> <span className="text-white/20">CAPABILITIES</span>
            </h2>
            <p className="text-white/40 text-sm md:text-base uppercase tracking-[0.3em] leading-relaxed max-w-xl">
              WE BUILD SPECIALIZED TOOLS TO MANAGE COMPLEXITY AND SCALE IN THE AGE OF INTELLIGENCE.
            </p>
          </div>
          <div className="text-[10px] tracking-[0.3em] uppercase font-bold text-white/20 tabular-nums">
            RELEASE / ALPHA.04
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-white/10">
          {featureList.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`group relative p-16 border-collapse border border-white/10 ${feature.bg} overflow-hidden min-h-[480px] flex flex-col justify-between cursor-crosshair`}
            >
              {feature.image && (
                <div 
                  className="absolute inset-0 z-0 opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-1000"
                  style={{
                    backgroundImage: `url("${feature.image}")`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />
              )}
              
              <div className="relative z-10">
                <div className="mb-14">
                  <feature.icon className={`w-10 h-10 ${feature.textColor || 'text-white'} group-hover:rotate-12 transition-transform duration-500`} strokeWidth={1} />
                </div>
                <h3 className={`text-2xl font-black mb-6 tracking-tight uppercase ${feature.textColor || 'text-white'}`}>
                  {feature.title}
                </h3>
                <p className={`text-xs leading-loose tracking-[0.15em] uppercase ${feature.textColor ? 'text-white/80' : 'text-white/40'}`}>
                  {feature.description}
                </p>
              </div>
              
              <div className={`relative z-10 pt-10 flex items-center text-[10px] font-bold tracking-[0.4em] uppercase transition-all duration-500 group-hover:translate-x-4 ${feature.textColor || 'text-white/40'}`}>
                <span>EXPLORE NODE</span>
                <svg className="w-4 h-4 ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;


