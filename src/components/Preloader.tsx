'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PRELOAD_STEPS = [
  'INITIALIZING NEURAL CORE',
  'SYNCING GLOBAL NODES',
  'ESTABLISHING ENCRYPTED RELAY',
  'D-LINK / VERIFIED',
  'PROPAGATION / COMPLETE',
  'FOUNDRY / ONLINE'
];

const Preloader = () => {
  const [randomStep, setRandomStep] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Pick a random step on mount
    const randomIndex = Math.floor(Math.random() * PRELOAD_STEPS.length);
    setRandomStep(PRELOAD_STEPS[randomIndex]);

    // Duration for the preloader to stay visible
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } 
          }}
          className="fixed inset-0 z-[99999] bg-black flex flex-col items-center justify-center selection:bg-[#DE6A48] overflow-hidden"
        >
          {/* Scanline & Grid Overlays */}
          <div className="absolute inset-0 scanline opacity-30 pointer-events-none" />
          <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
          
          <div className="relative z-10 w-full max-w-sm px-12">
            <div className="flex flex-col items-start space-y-12">
               <motion.div 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 className="flex flex-col space-y-4"
               >
                 <span className="text-[10px] tracking-[0.5em] uppercase font-black text-[#DE6A48]">
                    [ BOOT PROTOCOL / LIROX ]
                 </span>
                 <div className="h-[2px] w-48 bg-white/10 relative overflow-hidden">
                    <motion.div 
                      className="absolute inset-0 bg-white"
                      initial={{ left: "-100%" }}
                      animate={{ left: "100%" }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                    />
                 </div>
               </motion.div>

               <div className="space-y-4 h-24">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex items-center space-x-6 text-white"
                  >
                    <span className="text-[14px] font-black tracking-[0.5em] uppercase border-l-2 border-[#DE6A48] pl-6 py-1">
                       {randomStep}
                    </span>
                  </motion.div>
                  
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.1 }}
                    transition={{ delay: 0.4 }}
                    className="text-[8px] font-bold text-white tracking-[0.4em] leading-relaxed uppercase"
                  >
                    D-CORE NODE ACCESS: GRANTED <br />
                    B-LINK RELAY STATUS: OPERATIONAL <br />
                    ENCRYPTION LAYER: ACTIVE [AES-256]
                  </motion.div>
               </div>
            </div>
          </div>

          {/* Decorative Corner Brackets */}
          <div className="absolute top-20 left-20 w-16 h-16 border-t border-l border-white/10" />
          <div className="absolute top-20 right-20 w-16 h-16 border-t border-r border-white/10" />
          <div className="absolute bottom-20 left-20 w-16 h-16 border-b border-l border-white/10" />
          <div className="absolute bottom-20 right-20 w-16 h-16 border-b border-r border-white/10" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;

