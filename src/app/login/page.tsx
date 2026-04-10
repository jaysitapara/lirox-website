'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Github, Chrome } from 'lucide-react';

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-slate-950">
      {/* Aesthetic backgrounds */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 blur-[100px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 blur-[100px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center space-x-2 text-slate-400 hover:text-white transition-colors mb-6 text-sm">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to home</span>
          </Link>
          <div className="flex justify-center mb-4">
             <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-2xl">L</span>
             </div>
          </div>
          <h1 className="text-3xl font-bold text-white">Welcome back</h1>
          <p className="text-slate-400 mt-2">Log in to your Lirox account</p>
        </div>

        <div className="glass p-8 rounded-3xl border-white/5 space-y-6">
           <div className="space-y-4">
              <button className="w-full py-3 px-4 rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-all flex items-center justify-center space-x-3">
                 <Chrome className="w-5 h-5" />
                 <span>Continue with Google</span>
              </button>
              <button className="w-full py-3 px-4 rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-all flex items-center justify-center space-x-3">
                 <Github className="w-5 h-5" />
                 <span>Continue with GitHub</span>
              </button>
           </div>

           <div className="flex items-center space-x-4 py-2">
              <div className="flex-1 h-[1px] bg-white/10" />
              <span className="text-xs text-slate-500 uppercase tracking-widest">or email</span>
              <div className="flex-1 h-[1px] bg-white/10" />
           </div>

           <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                 <label className="text-xs font-semibold text-slate-400 ml-1 uppercase">Email Address</label>
                 <input 
                    type="email" 
                    placeholder="name@company.com"
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 outline-none transition-all"
                 />
              </div>
              <div className="space-y-2">
                 <div className="flex justify-between items-center ml-1">
                    <label className="text-xs font-semibold text-slate-400 uppercase">Password</label>
                    <Link href="#" className="text-[10px] text-blue-500 hover:text-blue-400 font-bold uppercase tracking-wider">Forgot?</Link>
                 </div>
                 <input 
                    type="password" 
                    placeholder="••••••••"
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 outline-none transition-all"
                 />
              </div>
              <button className="btn-primary w-full py-3 mt-4">
                 Sign In
              </button>
           </form>
        </div>

        <p className="text-center text-slate-400 mt-8 text-sm">
           Don't have an account? <Link href="/signup" className="text-blue-500 font-bold hover:underline">Sign up for free</Link>
        </p>
      </motion.div>
    </main>
  );
}
