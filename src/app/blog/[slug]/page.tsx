'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';

const blogData: Record<string, any> = {
  'ai-orchestration-2026': {
    title: 'THE FUTURE OF AI ORCHESTRATION',
    date: 'APRIL 12, 2026',
    category: 'SYSTEM ARCHITECTURE',
    image: '/blog/ai-orchestration.png',
    content: `
      <p>THE INTELLIGENCE LANDSCAPE IS UNDERGOING A RADICAL TRANSFORMATION. THE ERA OF STATIC, MONOLITHIC MODELS IS GIVING WAY TO DYNAMIC, AGENTIC ORCHESTRATION LAYERS THAT OPERATE AT SCALE AND WITH NEAR-ZERO LATENCY.</p>
      
      <h3>01 / FROM MODELS TO WORKFLOWS</h3>
      <p>IN THE PREVIOUS PARADIGM, THE MODEL WAS THE FINAL OUTPUT. IN THE AGE OF ORCHESTRATION, THE MODEL IS MERELY A COMPONENT IN A VAST, NEURAL WORKFLOW. THESE WORKFLOWS ARE DESIGNED TO BE SELF-HEALING, CONTEXT-AWARE, AND CAPABLE OF REAL-TIME RE-CONFIGURATION BASED ON INCOMING DATA STREAMS.</p>
      
      <h3>02 / THE LATENCY BARRIER</h3>
      <p>FOR INSTITUTIONAL APPLICATIONS, LATENCY IS NOT JUST A METRIC—IT IS THE DEFINING CONSTRAINT. LIROX'S PROPRIETARY ORCHESTRATION ENGINE MINIMIZES THE "THOUGHT-TO-ACTION" GAP BY IMPLEMENTING DISTRIBUTED INFERENCE NODES THAT PROCESS DATA AT THE EDGE, REDUCING ROUND-TRIP OVERHEAD BY UP TO 85%.</p>
      
      <div className="quote">"THE ARCHITECTURE IS NO LONGER ABOUT WHAT THE MODEL KNOWS, BUT HOW QUICKLY THE SYSTEM CAN REASON ACROSS ITS ENTIRE DISTRIBUTED BRAIN."</div>
      
      <h3>03 / AGENTIC AUTONOMY</h3>
      <p>WE ARE BUILDING TOWARDS A FUTURE WHERE AI AGENTS DO NOT JUST RESPOND TO PROMPTS BUT ANTICIPATE NEEDS. BY SYNDICATING REAL-TIME DATA ACROSS GLOBAL NODES, THE LIROX STACK ALLOWS AGENTS TO MAINTAIN DEEP CONTEXT ACROSS MILLIONS OF CONCURRENT SESSIONS, CREATING A UNIFIED INTELLIGENCE LAYER THAT TRULY FEELS "ALWAYS-ON."</p>
    `
  },
  'neural-networks-evolution': {
    title: 'NEURAL EVOLUTION: BEYOND TRANSFORMERS',
    date: 'APRIL 10, 2026',
    category: 'NEURAL RESEARCH',
    image: '/blog/neural-architectures.png',
    content: `
      <p>WHILE THE TRANSFORMER ARCHITECTURE HAS BEEN THE WORKHORSE OF THE AI REVOLUTION, WE ARE APPROACHING THE THEORETICAL LIMITS OF ITS EFFICIENCY. RESEARCH AT LIROX IS NOW FOCUSED ON "NEUROMORPHIC SYNTHESIS"—A NEW CLASS OF ARCHITECTURES THAT MIMIC BIOLOGICAL EFFICIENCY WHILE MAINTAINING MATHEMATICAL RIGOR.</p>
      
      <h3>01 / SPARSE ACTIVATION</h3>
      <p>TRADITIONAL DENSE MODELS WASTE ENORMOUS COMPUTATIONAL RESOURCES BY ACTIVATING EVERY PARAMETER FOR EVERY QUERY. OUR NEW NEURAL CORES UTILIZE DYNAMIC SPARSITY, ONLY ENGAGING THE SPECIFIC SURDS NECESSARY FOR THE TASK AT HAND. THIS REDUCES ENERGY CONSUMPTION BY 10X WHILE INCREASING INFERENCE SPEED EXPONENTIALLY.</p>
      
      <div className="quote">"EFFICIENCY IS THE ULTIMATE SOPHISTICATION IN NEURAL DESIGN."</div>
      
      <h3>02 / PERSISTENT STATE MANAGEMENT</h3>
      <p>UNLIKE STANDARD MODELS WHICH ARE "STATELESS," OUR EXPERIMENTAL ARCHITECTURES FEATURE A PERSISTENT NEURAL MEMORY LAYER. THIS ALLOWS THE SYSTEM TO LEARN FROM EVERY INTERACTION IN REAL-TIME, CREATING A VIRTUOUS CYCLE OF ACCURACY IMPROVEMENT WITHOUT THE NEED FOR COSTLY RE-TRAINING CYCLES.</p>
    `
  },
  'data-syndication-paradigm': {
    title: 'DATA SYNDICATION: THE NEW ALPHA',
    date: 'APRIL 08, 2026',
    category: 'DATA SCIENCE',
    image: '/blog/data-syndication.png',
    content: `
      <p>DATA IS THE RAW ORE OF THE 21ST CENTURY, BUT RAW ORE HAS LITTLE VALUE ON ITS OWN. DATA SYNDICATION IS THE PROCESS OF REFINING, STRUCTURING, AND DISTRIBUTING THIS ORE INTO HIGH-FIDELITY INTELLIGENCE DERIVATIVES THAT CAN BE CONSUMED BY AUTONOMOUS SYSTEMS.</p>
      
      <h3>01 / MULTI-MODAL NORMALIZATION</h3>
      <p>OUR SYNDICATION PIPELINES TAKE DATA FROM DIVERSE SOURCES—TICKER FEEDS, SATELLITE IMAGERY, UNSTRUCTURED TEXT—AND NORMALIZE IT INTO A UNIFIED NEURAL FORMAT. THIS ALLOWS CROSS-DOMAIN REASONING THAT WAS PREVIOUSLY IMPOSSIBLE.</p>
      
      <h3>02 / THE VERIFICATION PROTOCOL</h3>
      <p>IN AN ERA OF SYNTHETIC DATA, VERACITY IS PARAMOUNT. LIROX IMPLEMENTS A CRYPTOGRAPHIC VERIFICATION LAYER FOR EVERY DATA POINT SYNDICATED THROUGH OUR NETWORK, ENSURING THAT THE INTELLIGENCE YOU RECEIVE IS SOURCE-VERIFIED AND TAMPER-PROOF.</p>
    `
  }
};

export default function BlogPost() {
  const { slug } = useParams();
  const blog = blogData[slug as string];

  if (!blog) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <h1 className="text-white font-black uppercase tracking-tighter">PROTOCOL NOT FOUND</h1>
    </div>
  );

  return (
    <main className="relative bg-black min-h-screen">
      <Navbar />
      
      {/* Article Header */}
      <section className="pt-48 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-5 pointer-events-none" />
        <div className="container mx-auto px-6 md:px-16 relative z-10">
          <Link href="/blog" className="inline-flex items-center text-[10px] font-bold tracking-[0.4em] uppercase text-white/40 hover:text-white transition-colors mb-16">
            <svg className="w-4 h-4 mr-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
            BACK TO REPOSITORY
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl"
          >
            <div className="flex items-center gap-8 mb-12">
              <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-[#DE6A48]">
                [ {blog.category} ]
              </span>
              <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-white/20">
                {blog.date}
              </span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black mb-16 text-white uppercase tracking-tighter leading-[0.9]">
              {blog.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="px-6 md:px-16 mb-24">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="aspect-[21/9] relative overflow-hidden border border-white/10"
          >
            <Image 
              src={blog.image} 
              alt={blog.title} 
              fill 
              className="object-cover"
              priority
            />
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="pb-32">
        <div className="container mx-auto px-6 md:px-16">
          <div className="max-w-3xl mx-auto">
             <div 
               className="blog-content text-white/60 text-sm md:text-base leading-relaxed tracking-wider space-y-12 uppercase"
               dangerouslySetInnerHTML={{ __html: blog.content }}
             />
             
             <style jsx global>{`
               .blog-content h3 {
                 color: white;
                 font-weight: 900;
                 font-size: 1.25rem;
                 letter-spacing: 0.3em;
                 margin-top: 4rem;
                 margin-bottom: 2rem;
                 border-left: 2px solid #DE6A48;
                 padding-left: 1.5rem;
               }
               .blog-content p {
                 margin-bottom: 2rem;
               }
               .blog-content .quote {
                 font-size: 1.5rem;
                 color: #DE6A48;
                 font-weight: 900;
                 letter-spacing: -0.02em;
                 line-height: 1.2;
                 margin: 4rem 0;
                 padding: 3rem;
                 border: 1px solid rgba(222, 106, 72, 0.2);
                 text-align: center;
               }
             `}</style>

             <div className="mt-24 pt-16 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-12">
                <div>
                   <span className="text-[10px] tracking-[0.4em] text-white/40 uppercase mb-4 block">SHARE PROTOCOL</span>
                   <div className="flex gap-8">
                      {['X', 'LINKEDIN', 'GITHUB'].map(social => (
                        <button key={social} className="text-[10px] tracking-[0.2em] font-bold hover:text-[#DE6A48] transition-colors">{social}</button>
                      ))}
                   </div>
                </div>
                
                <Link href="/blog" className="btn-primary !py-4 !px-12 text-[10px]">
                   BACK TO INSIGHTS
                </Link>
             </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
