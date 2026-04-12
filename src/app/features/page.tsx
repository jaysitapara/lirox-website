'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const detailedFeatures = [
  {
    title: "DEEP AI ANALYSIS",
    description: "OUR PROPRIETARY LLM ARCHITECTURE IS TRAINED ON MILLIONS OF DATA POINTS TO PROVIDE SPECIFICALLY TAILORED BUSINESS INSIGHTS.",
    points: ["CONTEXT-AWARE REASONING", "REAL-TIME DATA SCRAPING", "COMPLEX PROBLEM SOLVING"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2000&auto=format&fit=crop",
    accent: "border-[#DE6A48]"
  },
  {
    title: "ECO-SYSTEM INTEGRATION",
    description: "CONNECT LIROX WITH YOUR EXISTING WORKFLOWS. WE SUPPORT HUNDREDS OF THIRD-PARTY TOOL INTEGRATIONS OUT OF THE BOX.",
    points: ["SLACK & DISCORD PROTOCOLS", "GITHUB & JIRA SYNCHRONIZATION", "AUTOMATED AGENTIC RELAYS"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop",
    accent: "border-[#5E8E9E]"
  },
  {
    title: "SECURITY FOUNDATIONS",
    description: "YOUR DATA IS ENCRYPTED END-TO-END. WE MAINTAIN THE HIGHEST STANDARDS OF ENTERPRISE-GRADE SECURITY AND COMPLIANCE.",
    points: ["SOC2 TYPE II COMPLIANT", "256-BIT AES ENCRYPTION", "GRANULAR ACCESS CONTROL"],
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000&auto=format&fit=crop",
    accent: "border-white/20"
  }
];

export default function FeaturesPage() {
  return (
    <main className="bg-black min-h-screen">
      <Navbar />
      <section className="pt-48 pb-32 grid-bg">
        <div className="container mx-auto px-6 md:px-16">
          <div className="flex flex-col md:flex-row justify-between items-end mb-32 border-b border-white/5 pb-20">
            <div className="max-w-4xl">
              <span className="text-[10px] tracking-[0.5em] uppercase font-bold text-[#DE6A48] mb-10 block">
                 [ CAPABILITIES / REPOSITORY ]
              </span>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-6xl md:text-9xl font-black mb-12 uppercase tracking-tighter leading-none"
              >
                EVERYTHING YOU <br /> <span className="text-white/20">NEED TO BUILD</span>
              </motion.h1>
              <p className="text-xl text-white/50 uppercase tracking-[0.25em] leading-relaxed max-w-2xl">
                DETAILED OVERVIEW OF LIROX'S CORE CAPABILITIES AND INSTITUTIONAL SOLUTIONS.
              </p>
            </div>
          </div>

          <div className="space-y-48">
            {detailedFeatures.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-32`}
              >
                <div className="flex-1 w-full relative group">
                  <div className={`border ${feature.accent} overflow-hidden aspect-[16/10] relative text-center flex items-center justify-center p-1 bg-white/5`}>
                     <motion.div 
                       className="absolute inset-0 z-0 group-hover:scale-105 transition-transform duration-1000 opacity-60"
                       style={{
                         backgroundImage: `url("${feature.image}")`,
                         backgroundSize: 'cover',
                         backgroundPosition: 'center',
                       }}
                     />
                     <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-1000" />
                  </div>
                  {/* Decorative corner element */}
                  <div className={`absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 ${feature.accent.split(' ')[0]} opacity-40`} />
                </div>

                <div className="flex-1 space-y-12">
                   <div className="inline-block px-4 py-2 border border-white/10 text-[10px] font-bold tracking-[0.4em] text-white/40 uppercase mb-4">
                      UNIT / 0{index + 1}
                   </div>
                   <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight leading-none">{feature.title}</h2>
                   <p className="text-base text-white/40 leading-loose uppercase tracking-[0.2em]">{feature.description}</p>
                   
                   <ul className="space-y-6">
                    {feature.points.map((point, i) => (
                      <li key={i} className="flex items-center space-x-6">
                        <div className="w-1.5 h-1.5 bg-[#DE6A48] shrink-0" />
                        <span className="text-[12px] font-bold tracking-[0.2em] text-white/60 uppercase">{point}</span>
                      </li>
                    ))}
                   </ul>

                   <div className="pt-8">
                      <button className="group flex items-center space-x-6 text-white font-bold tracking-[0.3em] text-[10px] uppercase hover:text-[#DE6A48] transition-colors">
                        <span>EXPLORE {feature.title.split(' ')[0]} PROTOCOL</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-3 transition-transform" />
                      </button>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-48 bg-black relative border-t border-white/10 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-10" />
        <div className="container mx-auto px-6 md:px-16 text-center relative z-10">
          <div className="p-20 md:p-32 border border-white/10 bg-[#060606] max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-7xl font-black mb-10 uppercase tracking-tighter leading-none">NEED A <span className="text-white/20">CUSTOM SOLUTION?</span></h2>
            <p className="text-white/40 text-sm md:text-base uppercase tracking-[0.3em] mb-16 max-w-2xl mx-auto leading-relaxed">CONTACT OUR SALES UNIT FOR INSTITUTIONAL DEPLOYMENTS AND DEDICATED RELAY SUPPORT.</p>
            <Link href="/contact" className="btn-primary scale-110">INITIATE BRIEFING</Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

