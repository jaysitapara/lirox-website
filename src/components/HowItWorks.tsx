'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Cpu, BarChart3 } from 'lucide-react';
import Image from 'next/image';

const steps = [
  {
    title: "Ask a question",
    description: "Input any business question or workflow challenge into our intuitive AI interface.",
    icon: MessageSquare,
    color: "from-blue-600 to-blue-400"
  },
  {
    title: "AI Analysis",
    description: "Our high-performance models process your data and search for actionable insights.",
    icon: Cpu,
    color: "from-purple-600 to-purple-400"
  },
  {
    title: "Get Results",
    description: "Receive deep insights and tool recommendations to move your project forward.",
    icon: BarChart3,
    color: "from-teal-600 to-teal-400"
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-white/[0.02] border-y border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">How it works</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Three simple steps to unlock the full potential of your team with Lirox AI.</p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-[100px] left-[15%] right-[15%] h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-teal-400 opacity-20" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-8 shadow-2xl relative`}>
                  <step.icon className="w-10 h-10 text-white" />
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center text-sm font-bold text-white">
                    {index + 1}
                  </div>
                  {/* Outer glow */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${step.color} blur-2xl opacity-20 -z-10`} />
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                <p className="text-slate-400 leading-relaxed max-w-xs">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
