'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '/' },
    { name: 'WHY LIROX', href: '/about' },
    { name: 'FEATURES', href: '/features' },
    { name: 'BLOG', href: '/blog' },
    { name: 'CONTACT', href: '/contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled 
          ? 'bg-black/95 backdrop-blur-sm border-b border-white/10 py-5' 
          : 'bg-transparent py-10'
      )}
    >
      <div className="max-w-[1700px] mx-auto px-6 md:px-16 flex items-center justify-between">
        {/* Left: Brand */}
        <Link href="/" className="flex items-center space-x-4 group shrink-0">
          <div className="w-10 h-10 bg-white flex items-center justify-center shrink-0">
            <span className="text-black font-black text-2xl leading-none">L</span>
          </div>
          <span className="text-2xl font-bold tracking-[0.4em] text-white uppercase">Lirox</span>
        </Link>

        {/* Center: Desktop Nav */}
        <div className="hidden md:flex items-center space-x-16">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-white transition-all duration-300 font-bold text-[11px] tracking-[0.3em] uppercase hover:text-[#DE6A48] py-2 px-1"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right: Actions */}
        <div className="hidden md:flex items-center space-x-12 shrink-0">
          <Link 
            href="/login" 
            className="text-white transition-all duration-300 font-bold text-[11px] tracking-[0.3em] uppercase hover:text-[#DE6A48]"
          >
            LOGIN
          </Link>
          <Link href="/signup" className="btn-primary !py-3.5 !px-10 text-[11px] tracking-[0.3em]">
            SIGN UP
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden fixed inset-0 top-[72px] bg-black z-40"
          >
            <div className="flex flex-col p-10 space-y-8 items-center justify-center h-full">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-2xl font-bold text-white tracking-[0.2em] uppercase"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col space-y-6 pt-10 w-full max-w-xs">
                <Link
                  href="/login"
                  className="text-center text-white font-bold tracking-[0.2em] uppercase"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  LOGIN
                </Link>
                <Link
                  href="/signup"
                  className="btn-primary text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  SIGN UP
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

