'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const CTA = () => {
  return (
    <section className="py-24 relative w-full overflow-hidden bg-black border-t border-white/10">
      <div className="container mx-auto px-6 md:px-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="p-16 md:p-32 text-center relative overflow-hidden border border-white/10 bg-[#0A0A0A]"
        >
          {/* Technical Grid Accent */}
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

          <div className="relative z-10">
            <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-[#DE6A48] mb-8 block">
              FINALIZATION LAYER
            </span>
            
            <h2 className="text-5xl md:text-8xl font-bold text-white mb-10 tracking-tighter uppercase leading-none">
              EQUIP YOUR <br /> <span className="text-white/20">FOUNDATION</span>
            </h2>
            
            <p className="text-base md:text-lg text-white/40 mb-16 max-w-2xl mx-auto uppercase tracking-widest leading-relaxed">
              Join the new standard of institutional intelligence. <br />
              Deploy Lirox across your ecosystem today.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-6 sm:space-y-0 sm:space-x-8">
              <Link href="/signup" className="btn-primary flex items-center space-x-3 group min-w-[240px] justify-center">
                <span>GET STARTED</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/contact" className="btn-outline min-w-[240px] justify-center">
                CONTACT SALES
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;

