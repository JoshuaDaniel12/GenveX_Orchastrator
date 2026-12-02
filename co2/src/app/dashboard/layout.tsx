'use client';

import React, { useEffect } from 'react';
import AuthGuard from '@/components/auth/AuthGuard';
import Sidebar from '@/components/layout/Sidebar';
import TopBar from '@/components/layout/TopBar';
import FaultyTerminal from '@/components/ui/FaultyTerminal/FaultyTerminal';
import { useAppStore } from '@/stores/appStore';
import { useAuthStore } from '@/stores/authStore';
import { useIoTStore } from '@/stores/iotStore';
import { isFirebaseConfigured } from '@/lib/firebase/config';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { sidebarCollapsed, demoMode } = useAppStore();
  const { firebaseUser, isInitialized } = useAuthStore();
  const { startListening, emergencyStop } = useIoTStore();

  // Start IoT listeners only after Firebase Auth initializes with a signed-in user
  useEffect(() => {
    if (isFirebaseConfigured() && isInitialized && firebaseUser) {
      const stopListening = startListening();
      return stopListening;
    }
  }, [startListening, isInitialized, firebaseUser]);

  return (
    <AuthGuard>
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
          scale={1.4}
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

      {/* Emergency stop bar */}
      {emergencyStop && <div className="emergency-overlay" style={{ zIndex: 100 }} />}

      {/* Demo mode banner */}
      {demoMode && (
        <div className="demo-banner">
          ⚠ Demo Mode — Simulated data is being displayed
        </div>
      )}

      <Sidebar />
      <TopBar />

      <main
        className={`main-content ${
          sidebarCollapsed ? 'main-content--sidebar-collapsed' : ''
        }`}
        style={{
          position: 'relative',
          zIndex: 1,
          ...(demoMode ? { marginTop: `calc(var(--topbar-height) + 28px)` } : {}),
        }}
      >
        {children}
      </main>
    </AuthGuard>
  );
}

