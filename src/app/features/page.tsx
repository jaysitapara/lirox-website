'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const detailedFeatures = [
  {
    title: "Deep AI Analysis",
    description: "Our proprietary LLM architecture is trained on millions of data points to provide specifically tailored business insights.",
    points: ["Context-aware reasoning", "Real-time data scraping", "Complex problem solving"]
  },
  {
    title: "Eco-system Integration",
    description: "Connect Lirox with your existing workflows. We support hundreds of third-party tool integrations out of the box.",
    points: ["Slack & Discord notifications", "GitHub & Jira sync", "Zapier automation"]
  },
  {
    title: "Security Foundations",
    description: "Your data is encrypted end-to-end. We maintain the highest standards of enterprise-grade security and compliance.",
    points: ["SOC2 Type II compliant", "256-bit AES encryption", "Granular access control"]
  }
];

export default function FeaturesPage() {
  return (
    <main>
      <Navbar />
      <section className="pt-32 pb-20 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              Everything you need to <span className="text-gradient">build faster</span>
            </motion.h1>
            <p className="text-xl text-slate-400">Detailed overview of Lirox's core capabilities and Enterprise solutions.</p>
          </div>

          <div className="space-y-24">
            {detailedFeatures.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12`}
              >
                <div className="flex-1">
                  <div className="glass p-8 rounded-[32px] border-blue-500/20 aspect-video flex items-center justify-center bg-gradient-to-br from-blue-600/10 to-purple-600/10 transition-all hover:scale-[1.02]">
                    {/* Abstract UI representation */}
                    <div className="w-full h-full relative overflow-hidden rounded-xl bg-slate-900/50 p-4">
                      <div className="w-1/2 h-4 bg-blue-500/20 rounded-full mb-4 animate-pulse" />
                      <div className="w-3/4 h-3 bg-white/10 rounded-full mb-2" />
                      <div className="w-2/3 h-3 bg-white/10 rounded-full" />
                      <div className="absolute bottom-4 right-4 w-12 h-12 bg-purple-500/20 rounded-lg animate-bounce" />
                    </div>
                  </div>
                </div>
                <div className="flex-1 space-y-6">
                  <h2 className="text-3xl font-bold text-white">{feature.title}</h2>
                  <p className="text-lg text-slate-400 leading-relaxed">{feature.description}</p>
                  <ul className="space-y-4">
                    {feature.points.map((point, i) => (
                      <li key={i} className="flex items-center space-x-3 text-slate-300">
                        <CheckCircle2 className="w-5 h-5 text-blue-500" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="flex items-center space-x-2 text-blue-400 font-bold hover:text-blue-300 transition-colors">
                    <span>Explore {feature.title.split(' ')[0]} API</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-24">
        <div className="container mx-auto px-6 text-center">
          <div className="glass p-12 rounded-[40px] border-white/5 bg-gradient-to-r from-blue-600/5 to-purple-600/5">
            <h2 className="text-3xl font-bold mb-6">Need a custom solution?</h2>
            <p className="text-slate-400 mb-8">Contact our sales team for enterprise-level deployments and dedicated support.</p>
            <Link href="/contact" className="btn-primary">Talk to an Expert</Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
