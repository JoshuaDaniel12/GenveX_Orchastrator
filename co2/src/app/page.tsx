'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import Logo from '@/components/ui/Logo';
import TerminalNav from '@/components/landing/TerminalNav';
import TerminalHero from '@/components/landing/TerminalHero';

const SYSTEM_MODULES = [
  {
    id: 'live-system',
    code: 'SYS-01',
    unit: 'RTDB',
    title: 'LIVE SYSTEM // REAL-TIME TELEMETRY',
    description:
      'Direct ESP32-to-Firebase Realtime Database streaming for CO₂ concentration, relay interlocks, pump state, and emergency stop triggers.',
  },
  {
    id: 'ai-engine',
    code: 'SYS-02',
    unit: 'OPT',
    title: 'AI ENGINE // PATHWAY OPTIMIZATION',
    description:
      'Automated analysis of waste stream composition to surface high-yield conversion pathways, carbon abatement, and revenue potential.',
  },
  {
    id: 'digital-twin',
    code: 'SYS-03',
    unit: '3D-CAD',
    title: 'DIGITAL TWIN // 3D PLANT TOPOLOGY',
    description:
      'Interactive industrial-grade 3D reactor, scrubber, and material flow simulations synchronized with live plant sensor telemetry.',
  },
  {
    id: 'compliance',
    code: 'SYS-04',
    unit: 'AUDIT',
    title: 'AUDIT & ESG // COMPLIANCE LEDGER',
    description:
      'Continuous emission tracking, role-governed hardware approvals, and exportable compliance reports across industrial sectors.',
  },
];

const SECTORS = [
  {
    symbol: 'CO₂',
    tag: 'SECTOR_01',
    name: 'CO₂ Capture & Mineralization',
    detail: 'Flue gas capture, mineral carbonation, synthetic methane, e-methane, and microalgae biomass.',
  },
  {
    symbol: 'Fe',
    tag: 'SECTOR_02',
    name: 'Steel & Iron Valorization',
    detail: 'BOF slag granulation, blast furnace gas recovery, and EAF dust processing.',
  },
  {
    symbol: 'MW',
    tag: 'SECTOR_03',
    name: 'Energy & Thermal Power',
    detail: 'Fly ash geopolymerization, bottom ash aggregate recovery, and waste heat integration.',
  },
  {
    symbol: 'Al',
    tag: 'SECTOR_04',
    name: 'Aluminum Refining',
    detail: 'Bauxite residue (red mud) neutralization, iron recovery, and ceramic/brick feedstock.',
  },
];

export default function HomePage() {
  const router = useRouter();
  const { firebaseUser, isInitialized } = useAuthStore();

  useEffect(() => {
    const unsubscribe = useAuthStore.getState().initialize();
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (isInitialized && firebaseUser) {
      router.replace('/select-industry');
    }
  }, [firebaseUser, isInitialized, router]);

  if (!isInitialized || firebaseUser) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#12161A] font-mono text-xs text-[#8E9BA6]">
        <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#2E3740] border-t-[#3B9E78]" />
        <span>INITIALIZING GENVEX TERMINAL...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#12161A] text-[#E6ECEF]">
      <TerminalNav />

      <main>
        <TerminalHero />

        {/* Platform Architecture */}
        <section id="live-system" className="border-b border-[#2E3740] bg-[#151A1F] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-2xl space-y-2.5">
              <p className="font-mono text-xs tracking-widest text-[#5CB896]">PLATFORM ARCHITECTURE</p>
              <h2 className="text-2xl font-bold tracking-tight text-[#E6ECEF] sm:text-3xl">
                Industrial-grade telemetry, AI, and 3D simulation in one workspace.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {SYSTEM_MODULES.map((mod, idx) => (
                <motion.article
                  key={mod.id}
                  id={mod.id !== 'live-system' ? mod.id : undefined}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.06, duration: 0.4 }}
                  className="rounded-lg border border-[#2E3740] bg-[#191F24] p-7 transition-colors hover:border-[#3B9E78]/70"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className="inline-flex rounded border border-[#2E3740] bg-[#222930] px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-[#5CB896]">
                      {mod.unit}
                    </span>
                    <span className="font-mono text-[11px] tracking-widest text-[#8E9BA6]">
                      {mod.code}
                    </span>
                  </div>
                  <h3 className="mb-2.5 font-mono text-sm font-semibold tracking-wide text-[#E6ECEF]">
                    {mod.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#8E9BA6]">{mod.description}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Industrial Sectors */}
        <section className="border-b border-[#2E3740] bg-[#12161A] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-2.5">
                <p className="font-mono text-xs tracking-widest text-[#5CB896]">SUPPORTED SECTORS</p>
                <h2 className="text-2xl font-bold tracking-tight text-[#E6ECEF] sm:text-3xl">
                  Four heavy-industry conversion pipelines
                </h2>
              </div>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#5CB896] hover:text-[#E6ECEF]"
              >
                <span>CONNECT HARDWARE</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SECTORS.map((sec) => (
                <Link
                  key={sec.tag}
                  href="/login"
                  className="group block rounded-lg border border-[#2E3740] bg-[#191F24] p-6 transition-colors hover:border-[#3B9E78]"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="inline-flex h-10 w-12 items-center justify-center rounded border border-[#2E3740] bg-[#222930] font-mono text-sm font-bold text-[#5CB896]">
                      {sec.symbol}
                    </span>
                    <span className="font-mono text-[10px] tracking-widest text-[#64717C]">
                      {sec.tag}
                    </span>
                  </div>
                  <h3 className="mb-2 text-sm font-semibold text-[#E6ECEF] group-hover:text-[#5CB896]">
                    {sec.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#8E9BA6]">{sec.detail}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-[#151A1F] py-16">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-[#E6ECEF] sm:text-2xl">
                Ready to initialize your plant command center?
              </h2>
              <p className="font-mono text-xs text-[#8E9BA6]">
                Turning Industrial Waste Into Valuable Resources.
              </p>
            </div>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-md bg-[#3B9E78] px-6 py-3 font-mono text-xs font-semibold tracking-wider text-white transition-colors hover:bg-[#48B38A]"
            >
              <span>Launch Dashboard</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#2E3740] bg-[#12161A] py-7">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Logo size={20} />
            <span className="font-mono text-xs text-[#8E9BA6]">
              GENVEX // Industrial Waste Valorization Platform
            </span>
          </div>
          <span className="font-mono text-[11px] tracking-widest text-[#5CB896]">
            WASTE IN · INTELLIGENCE ON · VALUE OUT
          </span>
        </div>
      </footer>
    </div>
  );
}
