'use client';

import React, { useEffect, useRef } from 'react';
import { useInView, motion, useSpring, useTransform } from 'framer-motion';

interface CounterProps {
  value: number;
  direction?: 'up' | 'down';
  suffix?: string;
  decimals?: number;
}

const Counter = ({ value, direction = 'up', suffix = '', decimals = 0 }: CounterProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const motionValue = useSpring(direction === 'up' ? 0 : value, {
    damping: 30,
    stiffness: 100,
  });

  const rounded = useTransform(motionValue, (latest) => {
    if (decimals > 0) {
      return latest.toFixed(decimals);
    }
    if (latest >= 1000000) {
      return (latest / 1000000).toFixed(1) + 'M';
    }
    return Math.round(latest).toLocaleString();
  });

  useEffect(() => {
    if (isInView) {
      motionValue.set(direction === 'up' ? value : 0);
    }
  }, [motionValue, isInView, value, direction]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
};

export default Counter;
