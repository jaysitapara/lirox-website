'use client';

import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';

const CustomCursor = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [trail, setTrail] = useState<{ id: number; x: number; y: number }[]>([]);
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Primary cursor springs
  const springConfig = { damping: 40, stiffness: 400 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  // Exterior lazy ring springs
  const exteriorXSpring = useSpring(cursorX, { damping: 20, stiffness: 100 });
  const exteriorYSpring = useSpring(cursorY, { damping: 20, stiffness: 100 });

  useEffect(() => {
    setIsMounted(true);
    let id = 0;
    
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      
      // Add particle to trail
      setTrail((prev) => [
        ...prev.slice(-15),
        { id: id++, x: e.clientX, y: e.clientY }
      ]);
    };
    
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('button') || 
        target.closest('a') ||
        target.classList.contains('cursor-pointer')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY]);

  if (!isMounted) return null;

  return (
    <>
      {/* Particle Trail */}
      <div className="fixed inset-0 pointer-events-none z-[99997]">
        {trail.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0.5, scale: 1 }}
            animate={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute w-1 h-1 bg-blue-500/50 rounded-full"
            style={{ left: p.x, top: p.y, x: '-50%', y: '-50%' }}
          />
        ))}
      </div>

      {/* Main Core */}
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[99999] bg-white mix-blend-difference"
        style={{
          translateX: cursorXSpring,
          translateY: cursorYSpring,
          left: -8,
          top: -8,
          scale: isHovered ? 0.5 : 1,
        }}
      />
      
      {/* Magnetic Bloom Rings */}
      <AnimatePresence>
        {isHovered && (
          <>
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: [0, 0.5, 0], 
                  scale: 1 + i * 0.5,
                  rotate: i * 45
                }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  delay: i * 0.2,
                  ease: "easeOut"
                }}
                className="fixed top-0 left-0 w-12 h-12 border border-blue-500/30 rounded-[1rem] pointer-events-none z-[99998]"
                style={{
                  translateX: cursorXSpring,
                  translateY: cursorYSpring,
                  left: -24,
                  top: -24,
                }}
              />
            ))}
            {/* Focal Glow */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed top-0 left-0 w-32 h-32 bg-blue-600/20 blur-3xl rounded-full pointer-events-none z-[99996]"
              style={{
                translateX: cursorXSpring,
                translateY: cursorYSpring,
                left: -64,
                top: -64,
              }}
            />
          </>
        )}
      </AnimatePresence>

      {/* Exterior Ring (Visible always) */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border border-white/20 rounded-full pointer-events-none z-[99998]"
        style={{
          translateX: exteriorXSpring,
          translateY: exteriorYSpring,
          left: -20,
          top: -20,
          scale: isHovered ? 1.5 : 1,
        }}
      />
    </>
  );
};

export default CustomCursor;
