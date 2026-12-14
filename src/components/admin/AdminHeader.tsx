'use client';

import Link from 'next/link';
import { Menu, Bell, ChevronRight, ExternalLink } from 'lucide-react';
import { AdminUser } from '@/types';

interface AdminHeaderProps {
  title: string;
  admin: AdminUser | null;
  onOpenMobileMenu: () => void;
}

export default function AdminHeader({ title, admin, onOpenMobileMenu }: AdminHeaderProps) {
  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#E9E1D5] px-4 md:px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-lg text-[#082B50] hover:bg-[#F7F0E6]"
          aria-label="Open sidebar menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="min-w-0">
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#5A687A]">
            <Link href="/admin/dashboard" className="hover:text-[#082B50]">Admin</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#082B50] font-medium truncate">{title}</span>
          </div>
          <h1 className="text-lg md:text-xl font-bold text-[#082B50] truncate">{title}</h1>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <Link
          href="/"
          target="_blank"
          className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#082B50] hover:text-[#D99A20] px-3 py-1.5 rounded-lg border border-[#E9E1D5]"
        >
          <span>View Site</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>

        <Link
          href="/admin/bookings"
          className="p-2 rounded-lg text-[#5A687A] hover:bg-[#F7F0E6] hover:text-[#082B50]"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
        </Link>

        <Link href="/admin/profile" className="flex items-center gap-2.5 pl-2 border-l border-[#E9E1D5]">
          <div className="w-8 h-8 rounded-full bg-[#082B50] text-white flex items-center justify-center text-xs font-bold">
            {admin?.name ? admin.name.charAt(0).toUpperCase() : 'A'}
          </div>
          <div className="hidden md:block text-left">
            <p className="text-xs font-semibold text-[#082B50] leading-tight">{admin?.name || 'Admin'}</p>
            <p className="text-[11px] text-[#5A687A] capitalize">{admin?.role || 'admin'}</p>
          </div>
        </Link>
      </div>
    </header>
  );
}
