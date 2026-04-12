'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const Hero = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.5,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const flickerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: [0, 1, 0.2, 1, 0.8, 1],
      transition: { duration: 1.2, times: [0, 0.1, 0.2, 0.3, 0.4, 1] }
    }
  };

  return (
    <section className="relative min-h-[110vh] flex flex-col justify-center pt-20 overflow-hidden bg-black">
      {/* Technical Grid Overlay */}
      <div className="absolute inset-0 grid-bg opacity-40 z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none z-[2]" />
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-6 md:px-16 relative z-10 text-center"
      >
        <motion.div
          variants={flickerVariants}
          className="mb-16"
        >
          {/* <span className="text-[10px] tracking-[0.5em] uppercase font-bold text-white/40 border border-white/10 px-6 py-3 bg-black/50 backdrop-blur-sm">
             [ FOUNDRY PROTOCOL / INITIALIZED ]
          </span> */}
        </motion.div>

        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-6xl md:text-[130px] font-black tracking-[-0.04em] mb-12 leading-[0.85] text-white uppercase text-center max-w-[1400px] mx-auto overflow-hidden"
        >
          {["ENGINEERING", "THE", "FUTURE"].map((word, i) => (
            <motion.span 
              key={i} 
              className="inline-block mr-4"
              variants={{
                hidden: { opacity: 0, x: -100 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
              }}
            >
              {word}
            </motion.span>
          ))}
          <br className="hidden md:block" />
          {["OF", "AI"].map((word, i) => (
            <motion.span 
              key={i} 
              className={cn("inline-block", word === "AI" ? "text-[#DE6A48]" : "")}
              variants={{
                hidden: { opacity: 0, x: -100 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut", delay: 0.3 } }
              }}
            >
              &nbsp;{word}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="max-w-3xl mx-auto text-sm md:text-lg text-white/50 mb-16 tracking-[0.2em] leading-relaxed uppercase font-light"
        >
          LIROX PROVIDES THE SPECIALIZED NEURAL INFRASTRUCTURE <br className="hidden md:block" /> 
          FOR INSTITUTIONAL-GRADE INTELLIGENCE AND SCALABLE ORCHESTRATION.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center space-y-8 sm:space-y-0 sm:space-x-12"
        >
          <Link href="/signup" className="btn-primary flex items-center space-x-4 group min-w-[280px] justify-center scale-110">
            <span>START WITH LIROX</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </Link>
          <Link href="/about" className="btn-outline min-w-[280px] justify-center scale-110">
            VIEW SYSTEMS
          </Link>
        </motion.div>

        {/* Dynamic Metric Scroller */}
        <motion.div
          variants={itemVariants}
          className="mt-48 pt-20 border-t border-white/5 grid grid-cols-2 lg:grid-cols-4 gap-12 max-w-7xl mx-auto"
        >
          {[
            { label: 'PRECISION CORE', value: '99.98%' },
            { label: 'RELAY LATENCY', value: '< 14MS' },
            { label: 'TOTAL THROUGHPUT', value: '1.8TB/S' },
            { label: 'NODE CONSENSUS', value: 'VERIFIED' }
          ].map((item, index) => (
            <div key={index} className="text-left border-l border-white/10 pl-8">
              <div className="text-[10px] tracking-[0.3em] uppercase font-bold text-white/20 mb-3">{item.label}</div>
              <div className="text-3xl font-bold text-white tabular-nums tracking-tighter">{item.value}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Decorative Corner Brackets */}
      <div className="absolute top-10 left-10 w-20 h-20 border-t-2 border-l-2 border-[#DE6A48]/30 pointer-events-none" />
      <div className="absolute top-10 right-10 w-20 h-20 border-t-2 border-r-2 border-[#DE6A48]/30 pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-20 h-20 border-b-2 border-l-2 border-[#DE6A48]/30 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-20 h-20 border-b-2 border-r-2 border-[#DE6A48]/30 pointer-events-none" />
    </section>
  );
};

export default Hero;

