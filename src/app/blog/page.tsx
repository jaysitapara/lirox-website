'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';

const blogs = [
  {
    slug: 'ai-orchestration-2026',
    title: 'THE FUTURE OF AI ORCHESTRATION',
    excerpt: 'EXPLORING THE SHIFT FROM STATIC MODELS TO DYNAMIC, LOW-LATENCY AGENTIC WORKFLOWS.',
    date: 'APRIL 12, 2026',
    category: 'SYSTEM ARCHITECTURE',
    image: '/blog/ai-orchestration.png',
    readTime: '8 MIN READ'
  },
  {
    slug: 'data-syndication-paradigm',
    title: 'DATA SYNDICATION: THE NEW ALPHA',
    excerpt: 'TRANSFORMING RAW MULTI-MODAL STREAMS INTO HIGH-FIDELITY DERIVATIVE ASSETS.',
    date: 'APRIL 08, 2026',
    category: 'DATA SCIENCE',
    image: '/blog/data-syndication.png',
    readTime: '6 MIN READ'
  },
  {
    slug: 'neural-networks-evolution',
    title: 'NEURAL EVOLUTION: BEYOND TRANSFORMERS',
    excerpt: 'HOW LIROX IS PIONEERING NEXT-GEN ARCHITECTURES FOR INSTITUTIONAL-GRADE INTELLIGENCE.',
    date: 'APRIL 10, 2026',
    category: 'NEURAL RESEARCH',
    image: '/blog/neural-architectures.png',
    readTime: '12 MIN READ'
  },
];

export default function BlogPage() {
  return (
    <main className="relative bg-black min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-48 pb-24 border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
        <div className="container mx-auto px-6 md:px-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <span className="text-[10px] tracking-[0.5em] uppercase font-bold text-[#DE6A48] mb-12 block">
              [ INTEL / REPOSITORY ]
            </span>
            <h1 className="text-6xl md:text-9xl font-black mb-12 text-white uppercase tracking-tighter leading-[0.85]">
              INSIGHTS <br /> <span className="text-white/20">FOR THE FUTURE</span>
            </h1>
            <p className="text-white/40 text-[10px] md:text-xs uppercase tracking-[0.4em] leading-relaxed max-w-xl">
              DEEP DIVES INTO THE ENGINEERING AND PHILOSOPHY BEHIND THE ARCHITECTURE OF INTELLIGENCE.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
            {blogs.map((blog, index) => (
              <motion.article
                key={blog.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group relative bg-black flex flex-col h-full"
              >
                <Link href={`/blog/${blog.slug}`} className="cursor-crosshair flex flex-col h-full">
                  {/* Image Container */}
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={blog.image}
                      alt={blog.title}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-60 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-20 transition-opacity" />
                    
                    <div className="absolute top-8 left-8">
                       <span className="text-[9px] tracking-[0.3em] font-bold text-white bg-[#DE6A48] px-4 py-2 uppercase">
                          {blog.category}
                       </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-10 flex flex-col flex-grow">
                    <div className="flex justify-between items-center mb-8">
                       <span className="text-[9px] tracking-[0.2em] font-bold text-white/40 uppercase">
                          {blog.date}
                       </span>
                       <span className="text-[9px] tracking-[0.2em] font-bold text-white/40 uppercase">
                          {blog.readTime}
                       </span>
                    </div>
                    
                    <h2 className="text-2xl font-black text-white mb-6 uppercase tracking-tight group-hover:text-[#DE6A48] transition-colors leading-tight">
                      {blog.title}
                    </h2>
                    
                    <p className="text-xs text-white/40 leading-relaxed uppercase tracking-widest mb-10 flex-grow">
                      {blog.excerpt}
                    </p>
                    
                    <div className="flex items-center text-[10px] font-bold tracking-[0.4em] uppercase text-white/60 group-hover:text-white transition-colors mt-auto">
                      <span>READ PROTOCOL</span>
                      <svg className="w-4 h-4 ml-4 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / CTA Section */}
      <section className="py-24 border-t border-white/5 bg-black">
        <div className="container mx-auto px-6 md:px-16">
          <div className="bg-[#DE6A48] p-12 md:p-24 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none mb-6">
                STAY CONNECTED <br /> <span className="text-black/40">TO THE SOURCE</span>
              </h2>
              <p className="text-white/80 text-xs uppercase tracking-widest leading-loose max-w-lg">
                RECEIVE DEEP-TECHNICAL UPDATES AND ARCHITECTURE BREAKDOWNS DIRECTLY IN YOUR INBOX.
              </p>
            </div>
            
            <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="bg-white/10 border border-white/20 text-white placeholder:text-white/40 px-8 py-4 text-[10px] tracking-[0.3em] font-bold uppercase focus:outline-none focus:border-white min-w-[300px]"
              />
              <button className="bg-black text-white px-10 py-4 text-[10px] tracking-[0.3em] font-bold uppercase hover:bg-black/90 transition-all border border-black">
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
