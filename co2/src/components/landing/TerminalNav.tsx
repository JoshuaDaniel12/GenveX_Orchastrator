'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import LiveSystemIndicator from './LiveSystemIndicator';

const NAV_ITEMS = [
  { label: 'GENVEX', href: '#hero' },
  { label: 'LIVE SYSTEM', href: '#live-system' },
  { label: 'AI ENGINE', href: '#ai-engine' },
  { label: 'DIGITAL TWIN', href: '#digital-twin' },
];

export default function TerminalNav() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 border-b border-[#2E3740] bg-[#12161A]/90 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="GENVEX home">
          <Logo size={28} />
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Terminal navigation">
          {NAV_ITEMS.map((item, idx) => (
            <motion.a
              key={item.label}
              href={item.href}
              onClick={(e) => handleScroll(e, item.href)}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + idx * 0.05, duration: 0.3 }}
              className="font-mono text-xs tracking-widest text-[#8E9BA6] transition-colors hover:text-[#E6ECEF]"
            >
              {item.label}
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LiveSystemIndicator className="hidden sm:inline-flex" />
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#3B9E78] bg-[#3B9E78] px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-white transition-colors hover:bg-[#48B38A]"
          >
            <span>LAUNCH</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
