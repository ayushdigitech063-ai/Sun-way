'use client';

import { useEffect, useState, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { apiFetch, clearAdminToken } from '@/lib/api';
import { AdminUser, ApiResponse } from '@/types';

interface AdminShellProps {
  title: string;
  children: ReactNode;
}

export default function AdminShell({ title, children }: AdminShellProps) {
  const router = useRouter();
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let mounted = true;
    const verify = async () => {
      try {
        const res = await apiFetch<ApiResponse<AdminUser>>('/auth/profile', { auth: true });
        if (mounted) {
          setAdmin(res.data);
          setCheckingAuth(false);
        }
      } catch {
        clearAdminToken();
        if (mounted) {
          router.replace('/admin/login');
        }
      }
    };
    verify();
    return () => {
      mounted = false;
    };
  }, [router]);

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F0E6]">
        <LoadingSpinner label="Verifying admin session..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] overflow-x-hidden">
      <AdminSidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed(!collapsed)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader
          title={title}
          admin={admin}
          onOpenMobileMenu={() => setMobileOpen(true)}
        />
        <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-full overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
