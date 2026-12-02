'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAppStore } from '@/stores/appStore';
import { useIndustryStore } from '@/stores/industryStore';
import { useAuthStore } from '@/stores/authStore';
import {
  LayoutDashboard,
  Box,
  Activity,
  Trash2,
  RefreshCw,
  Package,
  DollarSign,
  Leaf,
  ShieldCheck,
  Bot,
  FileText,
  Upload,
  Cpu,
  Settings,
  ChevronLeft,
  ChevronRight,
  Layers,
  LogOut,
} from 'lucide-react';
import Logo from '@/components/ui/Logo';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  section?: string;
  requiredRoles?: string[];
}

const navItems: NavItem[] = [
  { label: 'Overview', href: '/dashboard', icon: <LayoutDashboard size={18} />, section: 'Operations' },
  { label: 'Digital Twin', href: '/dashboard/digital-twin', icon: <Box size={18} />, section: 'Operations' },
  { label: 'Live Monitoring', href: '/dashboard/monitoring', icon: <Activity size={18} />, section: 'Operations' },
  { label: 'Waste Streams', href: '/dashboard/waste-streams', icon: <Trash2 size={18} />, section: 'Process' },
  { label: 'Conversions', href: '/dashboard/conversions', icon: <RefreshCw size={18} />, section: 'Process' },
  { label: 'Products', href: '/dashboard/products', icon: <Package size={18} />, section: 'Process' },
  { label: 'Revenue & Economics', href: '/dashboard/revenue', icon: <DollarSign size={18} />, section: 'Analytics' },
  { label: 'Environmental Impact', href: '/dashboard/environmental', icon: <Leaf size={18} />, section: 'Analytics' },
  { label: 'Compliance', href: '/dashboard/compliance', icon: <ShieldCheck size={18} />, section: 'Analytics' },
  { label: 'AI Companion', href: '/dashboard/ai-companion', icon: <Bot size={18} />, section: 'Tools' },
  { label: 'Reports', href: '/dashboard/reports', icon: <FileText size={18} />, section: 'Tools' },
  { label: 'Data Import', href: '/dashboard/import', icon: <Upload size={18} />, requiredRoles: ['super_admin', 'admin'], section: 'Admin' },
  { label: 'IoT Devices', href: '/dashboard/iot-devices', icon: <Cpu size={18} />, requiredRoles: ['super_admin', 'admin'], section: 'Admin' },
  { label: 'Settings', href: '/dashboard/settings', icon: <Settings size={18} />, section: 'Admin' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { sidebarCollapsed, toggleSidebar } = useAppStore();
  const { industryConfig, selectedIndustry } = useIndustryStore();
  const { role, logout } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    router.replace('/login');
  };

  // Group nav items by section
  const sections: Record<string, NavItem[]> = {};
  navItems.forEach((item) => {
    // Role check
    if (item.requiredRoles && role && !item.requiredRoles.includes(role)) return;
    const section = item.section || 'Other';
    if (!sections[section]) sections[section] = [];
    sections[section].push(item);
  });

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === '/dashboard';
    return pathname?.startsWith(href);
  };

  return (
    <aside className={`sidebar ${sidebarCollapsed ? 'sidebar--collapsed' : ''}`}>
      {/* Brand */}
      <div className="sidebar__brand">
        <div
          style={{
            width: 28,
            height: 28,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--color-accent-primary)',
            color: '#fff',
            borderRadius: 'var(--radius-sm)',
            flexShrink: 0,
          }}
        >
          <Logo size={18} />
        </div>
        {!sidebarCollapsed && (
          <span style={{ fontWeight: 700, fontSize: 'var(--text-lg)', letterSpacing: '-0.01em' }}>
            ValorTwin
          </span>
        )}
      </div>

      {/* Industry indicator */}
      {!sidebarCollapsed && industryConfig && (
        <div
          style={{
            padding: 'var(--space-3) var(--space-4)',
            borderBottom: '1px solid var(--color-border)',
            cursor: 'pointer',
          }}
          onClick={() => router.push('/select-industry')}
          title="Switch industry"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <Layers size={14} style={{ color: industryConfig.accentColor }} />
            <span
              style={{
                fontSize: 'var(--text-xs)',
                fontWeight: 600,
                color: industryConfig.accentColor,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              {industryConfig.shortName}
            </span>
          </div>
          <p
            style={{
              fontSize: 'var(--text-xs)',
              color: 'var(--color-text-tertiary)',
              marginTop: 2,
            }}
          >
            {industryConfig.name}
          </p>
        </div>
      )}

      {/* Navigation */}
      <nav className="sidebar__nav">
        {Object.entries(sections).map(([section, items]) => (
          <div key={section}>
            {!sidebarCollapsed && (
              <div className="sidebar__section-label">{section}</div>
            )}
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`sidebar__link ${isActive(item.href) ? 'sidebar__link--active' : ''}`}
                title={sidebarCollapsed ? item.label : undefined}
              >
                <span className="sidebar__link-icon">{item.icon}</span>
                {!sidebarCollapsed && <span>{item.label}</span>}
              </Link>
            ))}
          </div>
        ))}
      </nav>

      {/* Collapse toggle & Logout */}
      <div className="sidebar__footer" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
        <button
          className="btn btn--danger btn--sm"
          onClick={handleLogout}
          style={{ width: '100%', justifyContent: sidebarCollapsed ? 'center' : 'flex-start' }}
          title={sidebarCollapsed ? 'Log out' : undefined}
        >
          <LogOut size={16} />
          {!sidebarCollapsed && <span style={{ fontSize: 'var(--text-sm)' }}>Log out</span>}
        </button>
        <button
          className="btn btn--ghost btn--sm"
          onClick={toggleSidebar}
          style={{ width: '100%', justifyContent: sidebarCollapsed ? 'center' : 'flex-start' }}
          title={sidebarCollapsed ? 'Expand sidebar' : undefined}
        >
          {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          {!sidebarCollapsed && <span style={{ fontSize: 'var(--text-sm)' }}>Collapse</span>}
        </button>
      </div>
    </aside>
  );
}
