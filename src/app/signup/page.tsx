'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Github, Chrome, ShieldCheck } from 'lucide-react';

export default function SignupPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex bg-black overflow-hidden selection:bg-[#DE6A48] selection:text-white">
      {/* Left side: Technical Visual */}
      <div className="hidden lg:flex flex-1 relative border-r border-white/5 overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.5 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 grid-bg opacity-30 z-[1]" />
        
        <div className="relative z-10 w-full h-full flex flex-col justify-between p-24">
           <button 
             onClick={() => router.back()}
             className="inline-flex items-center space-x-6 text-white/40 hover:text-white transition-colors group"
           >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform" />
              <span className="text-[10px] font-bold tracking-[0.5em] uppercase">SYSTEM / RETURN</span>
           </button>
           
           <div>
              <span className="text-[10px] tracking-[0.5em] uppercase font-bold text-[#DE6A48] mb-8 block">
                 [ DEPLOYMENT / INITIALIZE ]
              </span>
              <h2 className="text-6xl font-black text-white uppercase tracking-tighter leading-none mb-8">
                 JOIN THE <br /> <span className="text-white/20">INTELLIGENCE LAYER</span>
              </h2>
              <p className="text-sm text-white/40 uppercase tracking-[0.2em] leading-relaxed max-w-sm">
                 ESTABLISH YOUR NODE WITHIN THE LIROX ECOSYSTEM TO SCALE YOUR AGENTIC CAPABILITIES.
              </p>
           </div>
           
           <div className="text-[10px] tracking-[0.3em] uppercase font-bold text-white/20">
              STABILITY / VERIFIED ALPHA.04
           </div>
        </div>
      </div>

      {/* Right side: Form */}
      <div className="flex-1 flex items-center justify-center p-8 md:p-24 relative overflow-y-auto">
        <div className="absolute inset-0 grid-bg opacity-5 lg:hidden" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md relative z-10 py-12"
        >
          <div className="mb-16 text-center lg:text-left">
             <div className="inline-block p-4 border border-white/10 mb-10">
                <ShieldCheck className="w-8 h-8 text-[#DE6A48]" strokeWidth={1} />
             </div>
             <h1 className="text-4xl font-black text-white uppercase tracking-tight mb-4">NEW DEPLOYMENT</h1>
             <p className="text-xs text-white/30 uppercase tracking-[0.3em]">INITIALIZE YOUR SYSTEM IDENTITY AND CREDENTIALS.</p>
          </div>

          <div className="space-y-4 mb-12">
             <button className="w-full py-5 px-6 border border-white/10 bg-black text-white hover:border-[#DE6A48] transition-all flex items-center justify-center space-x-4 group">
                <Chrome className="w-5 h-5 opacity-40 group-hover:opacity-100 transition-opacity" />
                <span className="text-[10px] font-black tracking-[0.4em] uppercase">LINK / GOOGLE</span>
             </button>
             <button className="w-full py-5 px-6 border border-white/10 bg-black text-white hover:border-[#DE6A48] transition-all flex items-center justify-center space-x-4 group">
                <Github className="w-5 h-5 opacity-40 group-hover:opacity-100 transition-opacity" />
                <span className="text-[10px] font-black tracking-[0.4em] uppercase">LINK / GITHUB</span>
             </button>
          </div>

          <div className="flex items-center space-x-6 mb-12">
             <div className="flex-1 h-[1px] bg-white/5" />
             <span className="text-[10px] text-white/20 uppercase tracking-[0.5em] font-bold">OR TERMINAL</span>
             <div className="flex-1 h-[1px] bg-white/5" />
          </div>

          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
             <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4">
                   <label className="text-[10px] font-bold text-white/40 tracking-[0.4em] uppercase ml-1">GIVEN NAME</label>
                   <input 
                      type="text" 
                      className="w-full bg-black border border-white/10 p-5 text-white focus:border-[#DE6A48] outline-none transition-all text-xs tracking-[0.2em] placeholder:text-white/10"
                      placeholder="JANE"
                   />
                </div>
                <div className="space-y-4">
                   <label className="text-[10px] font-bold text-white/40 tracking-[0.4em] uppercase ml-1">SURNAME</label>
                   <input 
                      type="text" 
                      className="w-full bg-black border border-white/10 p-5 text-white focus:border-[#DE6A48] outline-none transition-all text-xs tracking-[0.2em] placeholder:text-white/10"
                      placeholder="DOE"
                   />
                </div>
             </div>
             <div className="space-y-4">
                <label className="text-[10px] font-bold text-white/40 tracking-[0.4em] uppercase ml-1">IDENTIFIER / EMAIL</label>
                <input 
                   type="email" 
                   className="w-full bg-black border border-white/10 p-5 text-white focus:border-[#DE6A48] outline-none transition-all text-xs tracking-[0.2em] placeholder:text-white/10"
                   placeholder="USER@DOMAIN.SYS"
                />
             </div>
             <div className="space-y-4">
                <label className="text-[10px] font-bold text-white/40 tracking-[0.4em] uppercase ml-1">SECRET / PASSWORD</label>
                <input 
                   type="password" 
                   className="w-full bg-black border border-white/10 p-5 text-white focus:border-[#DE6A48] outline-none transition-all text-xs tracking-[0.2em] placeholder:text-white/10"
                   placeholder="••••••••"
                />
             </div>
             <button className="w-full py-6 bg-white text-black font-black text-[12px] tracking-[0.6em] uppercase hover:bg-[#DE6A48] hover:text-white transition-all">
                INITIALIZE DEPLOYMENT
             </button>
          </form>

          <p className="text-center lg:text-left text-white/30 mt-16 text-[10px] tracking-[0.3em] uppercase">
             ESTABLISHED UNIT? <Link href="/login" className="text-[#DE6A48] font-black hover:text-white transition-colors">INITIALIZE ACCESS</Link>
          </p>
        </motion.div>
      </div>
    </main>
  );
}

