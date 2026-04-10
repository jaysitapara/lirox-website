'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Heart, Globe, Users, Target } from 'lucide-react';
import Counter from '@/components/Counter';

const values = [
  { icon: Target, title: "Precision", description: "We believe in high-accuracy AI that doesn't just talk, but solves." },
  { icon: Users, title: "Openness", description: "Built with a focus on seamless integration across the entire modern tool stack." },
  { icon: Heart, title: "Human-centric", description: "AI should serve humans, simplifying complexities and freeing up creative time." },
  { icon: Globe, title: "Sustainability", description: "Efficient models that use less compute and deliver more value." }
];

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <section className="pt-32 pb-24 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-16 mb-32">
            <div className="flex-1">
              <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-4xl md:text-6xl font-bold mb-8"
              >
                Our mission is to <span className="text-gradient">empower teams</span> with AI
              </motion.h1>
              <p className="text-xl text-slate-400 leading-relaxed mb-6">
                Founded in 2024, Lirox began with a simple question: Why is finding actionable information still so hard in the age of AI?
              </p>
              <p className="text-lg text-slate-500 leading-relaxed">
                We're building a world where information is not just available, but immediately useful. 
                Hundreds of companies now rely on Lirox to automate their insight discovery processes.
              </p>
            </div>
            <div className="flex-1 relative flex items-center justify-center">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-blue-600/20 blur-[150px] rounded-full pointer-events-none" />
              <div className="z-10 text-center">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="text-7xl md:text-9xl font-black text-white mb-2 tracking-tighter"
                >
                  <Counter value={1000} suffix="+" />
                </motion.div>
                <div className="text-lg md:text-xl font-bold text-slate-400 uppercase tracking-[0.2em]">Queries resolved monthly</div>
              </div>
            </div>
          </div>

          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">What we value</h2>
            <p className="text-slate-400">The core principles that drive every line of code we write.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass p-8 rounded-3xl text-center"
              >
                <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="glass p-12 md:p-20 rounded-[40px] border-white/5 relative overflow-hidden text-center bg-slate-900/50">
             <h2 className="text-3xl md:text-5xl font-bold mb-6">Built for the future of work</h2>
             <p className="text-slate-400 max-w-2xl mx-auto mb-10">
               Lirox is more than just a search engine — it's your partner in innovation. 
               We're constantly evolving to meet the demands of high-performance teams.
             </p>
             <div className="flex justify-center space-x-4">
                <div className="bg-white/5 px-6 py-2 rounded-full border border-white/10 text-slate-300 text-sm">Remote First</div>
                <div className="bg-white/5 px-6 py-2 rounded-full border border-white/10 text-slate-300 text-sm">AI Driven</div>
                <div className="bg-white/5 px-6 py-2 rounded-full border border-white/10 text-slate-300 text-sm">Global Support</div>
             </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
