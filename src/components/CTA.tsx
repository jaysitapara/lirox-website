'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const CTA = () => {
  return (
    <div className="py-12 relative w-full overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass p-12 md:p-20 rounded-[40px] text-center relative overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-600/30 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-purple-600/30 blur-[120px] rounded-full pointer-events-none" />

          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6 relative z-10">
            Ready to <span className="text-gradient">transform</span> <br className="hidden md:block" />
            your workflow?
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl mx-auto relative z-10">
            Join thousands of teams who use Lirox to make faster decisions and build better products.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 relative z-10">
            <Link href="/signup" className="btn-primary flex items-center space-x-2 group scale-110">
              <span>Start Your Free Trial</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/contact" className="btn-secondary scale-110">
              Contact Sales
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CTA;
