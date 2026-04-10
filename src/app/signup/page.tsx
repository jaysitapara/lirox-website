'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Github, Chrome, CheckCircle2 } from 'lucide-react';

const benefits = [
  "Free 14-day trial of Pro",
  "No credit card required",
  "Unlimited personal projects",
  "Access to all integrations"
];

export default function SignupPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex flex-col md:flex-row bg-slate-950 overflow-hidden">
      {/* Left side: Info */}
      <div className="hidden lg:flex flex-1 relative bg-blue-600/5 items-center justify-center p-20 overflow-hidden border-r border-white/5">
        <div className="absolute top-0 left-0 w-full h-full">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full animate-pulse-glow" />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-md"
        >
           <button 
             onClick={() => router.back()}
             className="inline-flex items-center space-x-2 text-slate-400 hover:text-white transition-colors mb-12 group"
           >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-bold">Back</span>
           </button>
           <h1 className="text-5xl font-black text-white mb-8 leading-tight">Join the future of <span className="text-gradient">intelligent work</span></h1>
           <ul className="space-y-6">
              {benefits.map((benefit, i) => (
                <motion.li 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + (i * 0.1) }}
                  className="flex items-center space-x-4 text-slate-300"
                >
                   <CheckCircle2 className="w-6 h-6 text-blue-500 shrink-0" />
                   <span className="text-xl font-medium">{benefit}</span>
                </motion.li>
              ))}
           </ul>
        </motion.div>
      </div>

      {/* Right side: Form */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-20 relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="mb-10 text-center lg:text-left">
             <Link href="/" className="inline-flex items-center space-x-4 mb-8 lg:hidden">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                   <span className="text-white font-bold text-xl">L</span>
                </div>
                <span className="text-2xl font-bold text-white">Lirox</span>
             </Link>
             <h2 className="text-4xl font-black text-white mb-3">Create Account</h2>
             <p className="text-slate-400 font-medium">Start your journey with Lirox AI today.</p>
          </div>

          <div className="space-y-4 mb-10">
            <button className="w-full py-3.5 px-4 rounded-2xl border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-all flex items-center justify-center space-x-3 font-bold">
               <Chrome className="w-5 h-5" />
               <span>Continue with Google</span>
            </button>
            <button className="w-full py-3.5 px-4 rounded-2xl border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-all flex items-center justify-center space-x-3 font-bold">
               <Github className="w-5 h-5" />
               <span>Continue with GitHub</span>
            </button>
          </div>

          <div className="flex items-center space-x-4 py-2 mb-10">
            <div className="flex-1 h-[1px] bg-white/10" />
            <span className="text-xs text-slate-500 uppercase font-black tracking-widest">or email</span>
            <div className="flex-1 h-[1px] bg-white/10" />
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                 <label className="text-xs font-black text-slate-500 ml-1 uppercase">First Name</label>
                 <input 
                    type="text" 
                    placeholder="Jane"
                    className="w-full bg-slate-900 border border-white/10 rounded-2xl px-5 py-3.5 text-white focus:border-blue-500 outline-none transition-all font-medium"
                 />
              </div>
              <div className="space-y-2">
                 <label className="text-xs font-black text-slate-500 ml-1 uppercase">Last Name</label>
                 <input 
                    type="text" 
                    placeholder="Doe"
                    className="w-full bg-slate-900 border border-white/10 rounded-2xl px-5 py-3.5 text-white focus:border-blue-500 outline-none transition-all font-medium"
                 />
              </div>
            </div>
            <div className="space-y-2">
               <label className="text-xs font-black text-slate-500 ml-1 uppercase">Email Address</label>
               <input 
                  type="email" 
                  placeholder="name@company.com"
                  className="w-full bg-slate-900 border border-white/10 rounded-2xl px-5 py-3.5 text-white focus:border-blue-500 outline-none transition-all font-medium"
               />
            </div>
            <div className="space-y-2">
               <label className="text-xs font-black text-slate-500 ml-1 uppercase">Password</label>
               <input 
                  type="password" 
                  placeholder="Create a secure password"
                  className="w-full bg-slate-900 border border-white/10 rounded-2xl px-5 py-3.5 text-white focus:border-blue-500 outline-none transition-all font-medium"
               />
            </div>
            <button className="btn-primary w-full py-4 mt-4">
               Create Account
            </button>
          </form>

          <p className="text-center lg:text-left text-slate-400 mt-10 font-medium">
             Already have an account? <Link href="/login" className="text-blue-500 font-bold hover:underline transition-all">Sign in here</Link>
          </p>
        </motion.div>
      </div>
    </main>
  );
}
