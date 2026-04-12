import React from 'react';
import Link from 'next/link';
import { Twitter, Github, Linkedin, X } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-32 bg-black border-t border-white/10 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-32">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center space-x-3 mb-10 group">
              <div className="w-8 h-8 bg-white flex items-center justify-center shrink-0">
                <span className="text-black font-black text-xl leading-none">L</span>
              </div>
              <span className="text-xl font-bold tracking-[0.3em] text-white uppercase">Lirox</span>
            </Link>
            <p className="text-white/40 text-xs uppercase tracking-widest leading-relaxed mb-10 max-w-xs">
              THE ENGINEERING FOUNDATION FOR SPECIALIZED AI INTELLIGENCE AT SCALE.
            </p>
            <div className="flex space-x-6">
              <Link href="#" className="text-white/30 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </Link>
              <Link href="#" className="text-white/30 hover:text-white transition-colors">
                <Github className="w-4 h-4" />
              </Link>
              <Link href="#" className="text-white/30 hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-[10px] uppercase tracking-[0.4em] mb-10">PLATFORM</h4>
            <ul className="space-y-4">
              <li><Link href="/features" className="text-white/40 hover:text-white transition-colors text-[10px] font-bold uppercase tracking-[0.2em]">CORE FEATURES</Link></li>
              <li><Link href="/blog" className="text-white/40 hover:text-white transition-colors text-[10px] font-bold uppercase tracking-[0.2em]">PLATFORM BLOG</Link></li>
              <li><Link href="/about" className="text-white/40 hover:text-white transition-colors text-[10px] font-bold uppercase tracking-[0.2em]">DOCUMENTATION</Link></li>
              <li><Link href="/features" className="text-white/40 hover:text-white transition-colors text-[10px] font-bold uppercase tracking-[0.2em]">NETWORK STATUS</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-[10px] uppercase tracking-[0.4em] mb-10">ORGANIZATION</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-white/40 hover:text-white transition-colors text-[10px] font-bold uppercase tracking-[0.2em]">OUR MISSION</Link></li>
              <li><Link href="/blog" className="text-white/40 hover:text-white transition-colors text-[10px] font-bold uppercase tracking-[0.2em]">INTELLIGENCE BLOG</Link></li>
              <li><Link href="/contact" className="text-white/40 hover:text-white transition-colors text-[10px] font-bold uppercase tracking-[0.2em]">OFFICE LOCATIONS</Link></li>
              <li><Link href="/contact" className="text-white/40 hover:text-white transition-colors text-[10px] font-bold uppercase tracking-[0.2em]">CONTACT UNIT</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-[10px] uppercase tracking-[0.4em] mb-10">SYSTEM STATUS</h4>
            <div className="p-8 border border-white/10 bg-[#0A0A0A]">
               <div className="flex items-center space-x-4 mb-6">
                  <div className="w-1.5 h-1.5 bg-[#DE6A48] animate-pulse" />
                  <span className="text-white text-[10px] font-bold tracking-[0.2em] uppercase">ALL SYSTEMS ACTIVE</span>
               </div>
               <p className="text-white/30 text-[9px] uppercase tracking-widest leading-relaxed">INSTITUTIONAL UPTIME 99.98% / RELAY NODES VERIFIED</p>
            </div>
          </div>
        </div>

        <div className="pt-16 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-white/20 text-[9px] font-bold uppercase tracking-[0.4em]">
          <p>© {new Date().getFullYear()} LIROX INTELLIGENCE. ALL RIGHTS RESERVED.</p>
          <div className="mt-8 md:mt-0 flex space-x-12">
            <Link href="#" className="hover:text-white transition-colors">PRIVACY PROTOCOL</Link>
            <Link href="#" className="hover:text-white transition-colors">COMPLIANCE</Link>
            <Link href="#" className="hover:text-white transition-colors">DATA SECURITY</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

