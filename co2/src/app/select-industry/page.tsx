'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { useIndustryStore } from '@/stores/industryStore';
import { getAllIndustries } from '@/data/industries';
import { IndustryKey } from '@/types/industry';
import { ArrowRight, LogOut } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import styles from './industry-selection.module.css';

const industrySymbols: Record<string, string> = {
  co2: 'CO₂',
  steel_iron: 'Fe',
  energy_thermal: 'MW',
  aluminum: 'Al',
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
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header} style={{ position: 'relative', zIndex: 2 }}>
        <div className={styles.headerBrand}>
          <Logo size={26} />
        </div>
        <div className={styles.headerRight}>
          <span className={styles.headerUser}>
            {profile?.displayName || firebaseUser.email}
          </span>
          <button type="button" className="btn btn--ghost btn--sm" onClick={handleLogout}>
            <LogOut size={14} />
            Sign Out
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className={styles.main} style={{ position: 'relative', zIndex: 2 }}>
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
              type="button"
              className={styles.industryCard}
              onClick={() => handleSelectIndustry(industry.key)}
              style={{
                '--card-accent': industry.accentColor,
                '--card-accent-dim': industry.accentColorDim,
              } as React.CSSProperties}
            >
              <div className={styles.cardHeader}>
                <div className={styles.cardIcon} style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 15 }}>
                  {industrySymbols[industry.key] || 'IND'}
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
