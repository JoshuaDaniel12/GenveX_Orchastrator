'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { useIndustryStore } from '@/stores/industryStore';
import { getAllIndustries } from '@/data/industries';
import { IndustryKey } from '@/types/industry';
import {
  Wind,
  Anvil,
  Flame,
  Gem,
  ArrowRight,
  LogOut,
} from 'lucide-react';
import Logo from '@/components/ui/Logo';
import FaultyTerminal from '@/components/ui/FaultyTerminal/FaultyTerminal';
import styles from './industry-selection.module.css';

const industryIcons: Record<string, React.ReactNode> = {
  Wind: <Wind size={28} />,
  Anvil: <Anvil size={28} />,
  Flame: <Flame size={28} />,
  Gem: <Gem size={28} />,
};

export default function SelectIndustryPage() {
  const router = useRouter();
  const { firebaseUser, isInitialized, initialize, logout, profile } = useAuthStore();
  const { setIndustry } = useIndustryStore();
  const industries = getAllIndustries();

  useEffect(() => {
    const unsubscribe = initialize();
    return unsubscribe;
  }, [initialize]);

  useEffect(() => {
    if (isInitialized && !firebaseUser) {
      router.replace('/login');
    }
  }, [isInitialized, firebaseUser, router]);

  const handleSelectIndustry = (key: IndustryKey) => {
    setIndustry(key);
    router.push('/dashboard');
  };

  const handleLogout = async () => {
    await logout();
    router.replace('/login');
  };

  if (!isInitialized || !firebaseUser) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
      </div>
    );
  }

  return (
    <div className={styles.page} style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background FaultyTerminal Effect */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 0,
          pointerEvents: 'none',
          opacity: 0.18,
          overflow: 'hidden',
        }}
      >
        <FaultyTerminal
          scale={1.5}
          gridMul={[2, 1]}
          digitSize={1.2}
          timeScale={0.6}
          pause={false}
          scanlineIntensity={0.5}
          glitchAmount={0.7}
          flickerAmount={0.5}
          noiseAmp={0.6}
          chromaticAberration={0.4}
          dither={0}
          curvature={0.1}
          tint="#1edf06"
          mouseReact={true}
          mouseStrength={0.3}
          pageLoadAnimation={false}
          brightness={0.8}
        />
      </div>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerBrand}>
          <div className={styles.headerIcon}>
            <Logo size={20} />
          </div>
          <span className={styles.headerName}>ValorTwin</span>
        </div>
        <div className={styles.headerRight}>
          <span className={styles.headerUser}>
            {profile?.displayName || firebaseUser.email}
          </span>
          <button className="btn btn--ghost btn--sm" onClick={handleLogout}>
            <LogOut size={14} />
            Sign Out
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className={styles.main}>
        <div className={styles.intro}>
          <h1 className={styles.title}>Select Your Industry</h1>
          <p className={styles.subtitle}>
            Choose your industrial sector to access its dedicated digital twin,
            waste streams, conversion processes, and operational dashboard.
          </p>
        </div>

        <div className={styles.grid}>
          {industries.map((industry) => (
            <button
              key={industry.key}
              className={styles.industryCard}
              onClick={() => handleSelectIndustry(industry.key)}
              style={{
                '--card-accent': industry.accentColor,
                '--card-accent-dim': industry.accentColorDim,
              } as React.CSSProperties}
            >
              <div className={styles.cardHeader}>
                <div className={styles.cardIcon}>
                  {industryIcons[industry.icon] || <Wind size={28} />}
                </div>
                <div className={styles.cardBadge}>
                  {industry.wasteStreams.length} waste stream{industry.wasteStreams.length > 1 ? 's' : ''}
                </div>
              </div>

              <h2 className={styles.cardTitle}>{industry.name}</h2>
              <p className={styles.cardDescription}>{industry.description}</p>

              <div className={styles.cardDetails}>
                <div className={styles.cardSection}>
                  <span className={styles.cardSectionLabel}>Waste Monitored</span>
                  <div className={styles.tagList}>
                    {industry.wasteStreams.map((w) => (
                      <span key={w.id} className={styles.tag}>
                        {w.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={styles.cardSection}>
                  <span className={styles.cardSectionLabel}>Valuable Outputs</span>
                  <div className={styles.tagList}>
                    {industry.valuableProducts.slice(0, 3).map((p) => (
                      <span key={p.id} className={styles.tag}>
                        {p.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className={styles.cardFooter}>
                <span className={styles.enterLabel}>Enter Digital Twin</span>
                <ArrowRight size={16} />
              </div>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
