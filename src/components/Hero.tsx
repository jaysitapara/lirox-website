'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { ArrowRight, Sparkles, Zap, Shield } from 'lucide-react';
import Link from 'next/link';

const Hero = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-slate-950">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none animate-pulse-glow" />
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 blur-[100px] rounded-full pointer-events-none animate-float" />
      
      {/* Floating Elements */}
      <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl rotate-12 animate-float pointer-events-none hidden lg:block" />
      <div className="absolute bottom-1/4 left-1/3 w-16 h-16 bg-blue-500/10 border border-blue-500/20 backdrop-blur-xl rounded-full -rotate-12 animate-float pointer-events-none hidden lg:block" style={{ animationDelay: '2s' }} />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-6 relative z-10 text-center"
      >
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
        >
          <Sparkles className="w-4 h-4 text-blue-400" />
          <span className="text-sm font-medium text-slate-300">New: AI-powered market insights v2.0</span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight text-white"
        >
          AI-powered answers with <br />
          <span className="text-gradient">actionable insights</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10"
        >
          Stop searching, start building. Lirox provides the most accurate AI-driven insights 
          and tool recommendations to accelerate your workflow.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4"
        >
          <Link href="/signup" className="btn-primary flex items-center space-x-2 group">
            <span>Get Started Free</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/about" className="btn-secondary">
            View Case Studies
          </Link>
        </motion.div>

        {/* Feature Highlights */}
        <motion.div
          variants={itemVariants}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
        >
          {[
            { icon: Zap, text: 'Real-time Analysis' },
            { icon: Shield, text: 'Top Security' },
            { icon: Sparkles, text: 'Advanced Integration' }
          ].map((item, index) => (
            <div key={index} className="flex items-center justify-center space-x-3 text-slate-400 bg-white/5 py-3 px-6 rounded-2xl border border-white/5">
              <item.icon className="w-5 h-5 text-blue-500" />
              <span className="text-sm font-medium">{item.text}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
