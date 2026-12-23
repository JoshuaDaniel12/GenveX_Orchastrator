'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import LiveSystemIndicator from './LiveSystemIndicator';
import TypingTerminal from './TypingTerminal';
import ParticleField from './ParticleField';

export default function TerminalHero() {
  const scrollToPlatform = () => {
    document.getElementById('live-system')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="hero" className="relative overflow-hidden border-b border-[#2E3740] bg-[#12161A] py-16 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(46,55,64,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(46,55,64,0.35) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column */}
        <div className="space-y-7 lg:col-span-6">
          <LiveSystemIndicator />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="space-y-3"
          >
            <h1 className="text-4xl font-bold tracking-tight text-[#E6ECEF] sm:text-5xl lg:text-6xl">
              <span className="block">Waste In.</span>
              <span className="block text-[#5CB896]">Intelligence On.</span>
              <span className="block text-[#8E9BA6]">Value Out.</span>
            </h1>
            <p className="max-w-xl font-mono text-sm text-[#8E9BA6] sm:text-base">
              Turning Industrial Waste Into Valuable Resources.
            </p>
          </motion.div>

          <TypingTerminal />

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="flex flex-wrap items-center gap-4 pt-1"
          >
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-md bg-[#3B9E78] px-6 py-3 font-mono text-xs font-semibold tracking-wider text-white transition-colors hover:bg-[#48B38A]"
            >
              <span>Launch Dashboard</span>
              <ArrowRight size={15} />
            </Link>

            <button
              type="button"
              onClick={scrollToPlatform}
              className="inline-flex items-center gap-2 rounded-md border border-[#2E3740] bg-[#191F24] px-6 py-3 font-mono text-xs font-semibold tracking-wider text-[#E6ECEF] transition-colors hover:border-[#3B9E78] hover:text-[#5CB896]"
            >
              <span>Explore Platform</span>
              <ChevronDown size={15} />
            </button>
          </motion.div>
        </div>

        {/* Right Column: 3D Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="lg:col-span-6"
        >
          <ParticleField />
        </motion.div>
      </div>
    </section>
  );
}
