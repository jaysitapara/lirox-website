'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Check, Zap } from 'lucide-react';
import Link from 'next/link';

const tiers = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for exploring and small projects.',
    features: ['50 AI Queries / mo', 'Standard response speed', 'Community support', 'Basic tool recommendations'],
    cta: 'Get Started',
    popular: false
  },
  {
    name: 'Pro',
    price: '$49',
    description: 'For power users and growing teams.',
    features: ['Unlimited AI Queries', 'Priority high-speed response', 'Integrated tool execution', 'Direct human support', 'Advanced team collaboration'],
    cta: 'Start Pro Trial',
    popular: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Advanced features for large organizations.',
    features: ['Dedicated AI models', 'Custom API integrations', 'SSO & Advanced Security', 'Strategic consulting', 'Unlimited team seats'],
    cta: 'Contact Sales',
    popular: false
  }
];

export default function PricingPage() {
  return (
    <main>
      <Navbar />
      <section className="pt-32 pb-24 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              Simple and transparent <span className="text-gradient">pricing</span>
            </motion.h1>
            <p className="text-xl text-slate-400">Choose the plan that fits your needs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {tiers.map((tier, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative glass p-8 rounded-[32px] flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)] ${tier.popular ? 'border-2 border-blue-500/50' : 'border border-white/10'}`}
              >
                {tier.popular && (
                  <div className="absolute top-0 right-0 bg-blue-500 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-bl-xl">
                    Most Popular
                  </div>
                )}
                
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-white mb-2">{tier.name}</h3>
                  <div className="flex items-baseline space-x-1 mb-4">
                    <span className="text-4xl font-bold text-white">{tier.price}</span>
                    {tier.price !== 'Custom' && <span className="text-slate-400">/mo</span>}
                  </div>
                  <p className="text-slate-400 text-sm">{tier.description}</p>
                </div>

                <ul className="space-y-4 mb-10 flex-grow">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start space-x-3 text-sm text-slate-300">
                      <Check className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link 
                  href={tier.name === 'Enterprise' ? '/contact' : '/signup'} 
                  className={`w-full text-center py-4 rounded-2xl font-bold transition-all ${tier.popular ? 'bg-blue-600 hover:bg-blue-500 text-white' : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'}`}
                >
                  {tier.cta}
                </Link>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-20 text-center">
            <p className="text-slate-500 text-sm mb-6 flex items-center justify-center space-x-2">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>All plans include a 14-day free trial. No credit card required.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Comparison Table (Simplified) */}
      <section className="pb-24">
        <div className="container mx-auto px-6">
          <div className="glass rounded-[40px] overflow-hidden border-white/5">
            <div className="grid grid-cols-4 p-8 border-b border-white/5 bg-white/5">
              <div className="col-span-1 text-white font-bold">Feature Comparison</div>
              <div className="text-center text-slate-400 font-medium">Free</div>
              <div className="text-center text-blue-400 font-bold">Pro</div>
              <div className="text-center text-slate-400 font-medium">Enterprise</div>
            </div>
            {[
              "Custom Integrations", "History Retention", "Response Speed", "Data Control"
            ].map((feature, i) => (
              <div key={i} className="grid grid-cols-4 p-8 border-b border-white/5">
                <div className="col-span-1 text-slate-300 text-sm">{feature}</div>
                <div className="text-center">—</div>
                <div className="text-center"><Check className="w-5 h-5 text-blue-500 mx-auto" /></div>
                <div className="text-center"><Check className="w-5 h-5 text-blue-500 mx-auto" /></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
