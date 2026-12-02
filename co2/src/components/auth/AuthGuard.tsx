'use client';

import React, { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { useIndustryStore } from '@/stores/industryStore';
import { UserRole } from '@/types/user';

interface AuthGuardProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

export default function AuthGuard({ children, allowedRoles }: AuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { firebaseUser, role, isInitialized, initialize } = useAuthStore();
  const { selectedIndustry } = useIndustryStore();

  useEffect(() => {
    const unsubscribe = initialize();
    return unsubscribe;
  }, [initialize]);

  useEffect(() => {
    if (!isInitialized) return;

    // Not authenticated
    if (!firebaseUser) {
      router.replace('/login');
      return;
    }

    // No industry selected (and we're in dashboard)
    if (!selectedIndustry && pathname?.startsWith('/dashboard')) {
      router.replace('/select-industry');
      return;
    }

    // Role check
    if (allowedRoles && role && !allowedRoles.includes(role)) {
      router.replace('/dashboard');
      return;
    }
  }, [isInitialized, firebaseUser, selectedIndustry, role, allowedRoles, pathname, router]);

  // Loading
  if (!isInitialized) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          background: 'var(--color-bg-primary)',
        }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            border: '2px solid var(--color-border)',
            borderTopColor: 'var(--color-accent-primary)',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
          }}
        />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  // Not authorized
  if (!firebaseUser) return null;
  if (allowedRoles && role && !allowedRoles.includes(role)) return null;

  return <>{children}</>;
}
