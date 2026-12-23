'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function LiveSystemIndicator({ className = '' }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={`inline-flex items-center gap-2 rounded-full border border-[#2E3740] bg-[#191F24] px-3 py-1 font-mono text-[11px] tracking-widest text-[#5CB896] ${className}`}
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3B9E78] opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3B9E78]" />
      </span>
      <span>SYSTEM ONLINE</span>
    </motion.div>
  );
}
