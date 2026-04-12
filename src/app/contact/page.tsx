'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

export default function ContactPage() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => setIsSent(false), 3000);
  };

  return (
    <main className="bg-black min-h-screen">
      <Navbar />
      <section className="pt-48 pb-32 grid-bg">
        <div className="container mx-auto px-6 md:px-16">
          <div className="flex flex-col lg:flex-row gap-24">
            <div className="flex-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="mb-8"
              >
                <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-[#DE6A48] border border-[#DE6A48]/30 px-4 py-2">
                   CONTACT PROTOCOL
                </span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl md:text-8xl font-bold mb-12 uppercase tracking-tighter leading-none"
              >
                REQUEST A <br /> <span className="text-white/30">BRIEFING</span>
              </motion.h1>
              
              <p className="text-xl text-white/50 mb-16 uppercase tracking-widest max-w-xl leading-relaxed">
                CONNECT WITH OUR TECHNICAL TEAM TO DISCUSS CUSTOM DEPLOYMENTS OR INSTITUTIONAL ACCESS.
              </p>

              <div className="space-y-12">
                <div className="border-t border-white/10 pt-8 max-w-sm">
                  <h4 className="text-[10px] font-bold text-white/30 tracking-[0.4em] uppercase mb-4">EMAIL RELAY</h4>
                  <p className="text-white text-sm font-bold tracking-widest uppercase">COMMUNICATIONS@LIROX.AI</p>
                </div>
                <div className="border-t border-white/10 pt-8 max-w-sm">
                  <h4 className="text-[10px] font-bold text-white/30 tracking-[0.4em] uppercase mb-4">GLOBAL NODES</h4>
                  <p className="text-white text-sm font-bold tracking-widest uppercase">SAN FRANCISCO / LONDON / SINGAPORE</p>
                </div>
              </div>
            </div>

            <div className="flex-1">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="p-12 md:p-16 border border-white/10 bg-[#0A0A0A] relative"
              >
                <form onSubmit={handleSubmit} className="space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <label className="text-[10px] font-bold text-white/30 tracking-[0.3em] uppercase">FULL NAME</label>
                      <input 
                        required
                        type="text" 
                        placeholder="IDENTIFY"
                        className="w-full bg-black border border-white/10 px-4 py-4 text-white text-sm font-bold focus:border-[#DE6A48] outline-none transition-all uppercase placeholder:text-white/10"
                        onChange={(e) => setFormState({...formState, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-bold text-white/30 tracking-[0.3em] uppercase">INSTITUTIONAL EMAIL</label>
                      <input 
                        required
                        type="email" 
                        placeholder="EMAIL@PROTOCOL.COM"
                        className="w-full bg-black border border-white/10 px-4 py-4 text-white text-sm font-bold focus:border-[#DE6A48] outline-none transition-all uppercase placeholder:text-white/10"
                        onChange={(e) => setFormState({...formState, email: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold text-white/30 tracking-[0.3em] uppercase">COMMUNICATION</label>
                    <textarea 
                      required
                      rows={5}
                      placeholder="SPECIFY REQUIREMENTS..."
                      className="w-full bg-black border border-white/10 px-4 py-4 text-white text-sm font-bold focus:border-[#DE6A48] outline-none transition-all resize-none uppercase placeholder:text-white/10"
                      onChange={(e) => setFormState({...formState, message: e.target.value})}
                    />
                  </div>
                  <button 
                    disabled={isSent}
                    type="submit" 
                    className={`w-full py-5 font-bold text-[10px] tracking-[0.4em] uppercase flex items-center justify-center space-x-3 transition-all ${isSent ? 'bg-[#DE6A48] text-white' : 'btn-primary'}`}
                  >
                    {isSent ? <span>TRANSMISSION COMPLETE</span> : (
                      <>
                        <span>INITIATE RELAY</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

