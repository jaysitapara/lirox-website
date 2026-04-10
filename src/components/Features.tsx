'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, LineChart, Wrench, Search, Zap, BarChart3 } from 'lucide-react';

const featureList = [
  {
    title: 'AI Answers',
    description: 'Get deep, context-aware answers to complex business questions instantly.',
    icon: Brain,
    color: 'from-blue-500 to-cyan-400'
  },
  {
    title: 'Smart Insights',
    description: 'Our AI analyzes trends and patterns to provide actionable recommendations.',
    icon: LineChart,
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Tool Recommendations',
    description: 'Automatically identify the best tools for your specific workflow or project.',
    icon: Wrench,
    color: 'from-indigo-500 to-blue-600'
  },
  {
    title: 'Knowledge Search',
    description: 'Search across your documentation and data with semantic understanding.',
    icon: Search,
    color: 'from-emerald-500 to-teal-400'
  },
  {
    title: 'Real-time Processing',
    description: 'Process vast amounts of data in seconds with our optimized AI models.',
    icon: Zap,
    color: 'from-amber-500 to-orange-500'
  },
  {
    title: 'Data Visualization',
    description: 'Transform complex outputs into beautiful, easy-to-understand charts.',
    icon: BarChart3,
    color: 'from-rose-500 to-red-500'
  }
];

const Features = () => {
  return (
    <section id="features" className="py-24 relative overflow-hidden bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Powerful features for <span className="text-gradient">modern teams</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Everything you need to turn data into decisions and ideas into execution.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featureList.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass p-8 rounded-3xl relative group cursor-pointer overflow-hidden"
            >
              {/* Glow effect on hover */}
              <div className={feature.color + " absolute -top-24 -right-24 w-48 h-48 rounded-full blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity duration-500"} />
              
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-shadow`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">{feature.description}</p>
              
              <div className="mt-6 flex items-center text-sm font-medium text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Learn more</span>
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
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
