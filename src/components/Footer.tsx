import React from 'react';
import Link from 'next/link';
import { Twitter, Github, Linkedin, X } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-20 border-t border-white/5 bg-slate-950 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-8 group">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <span className="text-white font-bold text-lg">L</span>
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">Lirox</span>
            </Link>
            <p className="text-slate-400 font-medium leading-relaxed mb-8 max-w-xs">
              The AI platform for high-performance teams. 
              Get answers, insights, and recommendations in seconds.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="p-2.5 bg-white/5 border border-white/10 rounded-xl hover:bg-blue-600/20 hover:border-blue-500/50 transition-all group">
                <X className="w-5 h-5 text-slate-300 group-hover:text-blue-400" />
              </Link>
              <Link href="#" className="p-2.5 bg-white/5 border border-white/10 rounded-xl hover:bg-blue-600/20 hover:border-blue-500/50 transition-all group">
                <Github className="w-5 h-5 text-slate-300 group-hover:text-blue-400" />
              </Link>
              <Link href="#" className="p-2.5 bg-white/5 border border-white/10 rounded-xl hover:bg-blue-600/20 hover:border-blue-500/50 transition-all group">
                <Linkedin className="w-5 h-5 text-slate-300 group-hover:text-blue-400" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-white font-black text-sm uppercase tracking-widest mb-8">Product</h4>
            <ul className="space-y-4">
              <li><Link href="/features" className="text-slate-400 hover:text-blue-400 transition-colors font-medium">Features</Link></li>
              <li><Link href="/pricing" className="text-slate-400 hover:text-blue-400 transition-colors font-medium">Pricing</Link></li>
              <li><Link href="/about" className="text-slate-400 hover:text-blue-400 transition-colors font-medium">API Reference</Link></li>
              <li><Link href="/features" className="text-slate-400 hover:text-blue-400 transition-colors font-medium">Integrations</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black text-sm uppercase tracking-widest mb-8">Company</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-slate-400 hover:text-blue-400 transition-colors font-medium">About Us</Link></li>
              {/* <li><Link href="/about" className="text-slate-400 hover:text-blue-400 transition-colors font-medium">Careers</Link></li> */}
              <li><Link href="/about" className="text-slate-400 hover:text-blue-400 transition-colors font-medium">Blog</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-blue-400 transition-colors font-medium">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black text-sm uppercase tracking-widest mb-8">Service Status</h4>
            <div className="glass p-6 rounded-2xl border-white/5">
               <div className="flex items-center space-x-3 mb-4">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-slate-200 text-sm font-bold">All Systems Operational</span>
               </div>
               <p className="text-slate-500 text-xs font-medium">Global uptime 99.98% over the last 30 days.</p>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-widest">
          <p>© {new Date().getFullYear()} Lirox AI. Engineering Excellence.</p>
          <div className="mt-6 md:mt-0 flex space-x-8">
            <Link href="#" className="hover:text-slate-300 transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-slate-300 transition-colors">Terms</Link>
            <Link href="#" className="hover:text-slate-300 transition-colors">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
