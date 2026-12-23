'use client';

import React, { useEffect } from 'react';
import AuthGuard from '@/components/auth/AuthGuard';
import Sidebar from '@/components/layout/Sidebar';
import TopBar from '@/components/layout/TopBar';
import { useAppStore } from '@/stores/appStore';
import { useAuthStore } from '@/stores/authStore';
import { useIoTStore } from '@/stores/iotStore';
import { isFirebaseConfigured } from '@/lib/firebase/config';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { sidebarCollapsed } = useAppStore();
  const { firebaseUser, isInitialized, companyId } = useAuthStore();
  const { startListening, emergencyStop } = useIoTStore();

  // Start IoT listeners only after Firebase Auth initializes with a signed-in user
  useEffect(() => {
    if (isFirebaseConfigured() && isInitialized && firebaseUser) {
      const stopListening = startListening(companyId ?? 'default_company');
      return stopListening;
    }
  }, [startListening, isInitialized, firebaseUser, companyId]);

  return (
    <AuthGuard>
      {/* Emergency stop bar */}
      {emergencyStop && <div className="emergency-overlay" style={{ zIndex: 100 }} />}

      <Sidebar />
      <TopBar />

      <main
        className={`main-content ${
          sidebarCollapsed ? 'main-content--sidebar-collapsed' : ''
        }`}
        style={{
          position: 'relative',
          zIndex: 1,
        }}
      >
        {children}
      </main>
    </AuthGuard>
  );
}

