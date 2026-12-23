'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const TERMINAL_LINES = [
  '$ genvex initialize',
  '> Scanning industrial waste streams...',
  '> Analyzing waste composition...',
  '> AI identifying conversion pathways...',
  '> Digital Twin simulation ready.',
  '> Resource recovery opportunities detected.',
];

export default function TypingTerminal() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (lineIndex >= TERMINAL_LINES.length) return;

    const currentLine = TERMINAL_LINES[lineIndex];
    if (charIndex < currentLine.length) {
      const timeout = setTimeout(() => {
        setCharIndex((c) => c + 1);
      }, lineIndex === 0 ? 35 : 20);
      return () => clearTimeout(timeout);
    }

    const linePause = setTimeout(() => {
      setLineIndex((l) => l + 1);
      setCharIndex(0);
    }, 300);

    return () => clearTimeout(linePause);
  }, [lineIndex, charIndex]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25, duration: 0.45 }}
      className="overflow-hidden rounded-lg border border-[#2E3740] bg-[#191F24] shadow-lg"
    >
      {/* Terminal header */}
      <div className="flex items-center justify-between border-b border-[#2E3740] bg-[#222930] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#3A4550]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3A4550]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3B9E78]" />
        </div>
        <span className="font-mono text-[10px] tracking-widest text-[#8E9BA6]">
          GENVEX-OS // TELEMETRY SHELL
        </span>
      </div>

      {/* Terminal body */}
      <div className="min-h-[172px] space-y-2 p-5 font-mono text-xs leading-relaxed sm:text-[13px]">
        {TERMINAL_LINES.map((line, idx) => {
          if (idx > lineIndex) return null;
          const text = idx === lineIndex ? line.slice(0, charIndex) : line;
          const isCommand = line.startsWith('$');
          const isFinal = idx === TERMINAL_LINES.length - 1 && idx < lineIndex;

          return (
            <div
              key={line}
              className={
                isCommand
                  ? 'font-semibold text-[#E6ECEF]'
                  : isFinal
                  ? 'font-medium text-[#5CB896]'
                  : 'text-[#8E9BA6]'
              }
            >
              {text}
              {idx === lineIndex && (
                <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-[#5CB896] align-middle" />
              )}
            </div>
          );
        })}
        {lineIndex >= TERMINAL_LINES.length && (
          <div className="pt-1 text-[#5CB896]">
            <span>$ _</span>
            <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-[#5CB896] align-middle" />
          </div>
        )}
      </div>
    </motion.div>
  );
}
