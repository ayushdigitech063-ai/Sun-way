'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  CalendarCheck,
  Clock,
  CheckCircle2,
  Briefcase,
  Users,
  MessageSquare,
  Plus,
  ArrowRight,
} from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import StatusBadge from '@/components/ui/StatusBadge';
import { apiFetch } from '@/lib/api';
import { ApiResponse, Booking, Inquiry } from '@/types';

interface DashboardData {
  stats: {
    totalBookings: number;
    pendingBookings: number;
    completedBookings: number;
    totalServices: number;
    totalCustomers: number;
    newInquiries: number;
  };
  recentBookings: Booking[];
  recentInquiries: Inquiry[];
  statusBreakdown: { _id: string; count: number }[];
  monthlyBookings: { _id: { year: number; month: number }; count: number }[];
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<ApiResponse<DashboardData>>('/bookings/stats', { auth: true })
      .then((res) => setData(res.data))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  const statsCards = data
    ? [
        { label: 'Total Bookings', value: data.stats.totalBookings, icon: CalendarCheck, color: 'text-[#082B50]', bg: 'bg-blue-50' },
        { label: 'Pending Bookings', value: data.stats.pendingBookings, icon: Clock, color: 'text-amber-700', bg: 'bg-amber-50' },
        { label: 'Completed Bookings', value: data.stats.completedBookings, icon: CheckCircle2, color: 'text-emerald-700', bg: 'bg-emerald-50' },
        { label: 'Active Services', value: data.stats.totalServices, icon: Briefcase, color: 'text-[#D99A20]', bg: 'bg-[#F7F0E6]' },
        { label: 'Total Customers', value: data.stats.totalCustomers, icon: Users, color: 'text-indigo-700', bg: 'bg-indigo-50' },
        { label: 'New Inquiries', value: data.stats.newInquiries, icon: MessageSquare, color: 'text-rose-700', bg: 'bg-rose-50' },
      ]
    : [];

  const maxMonthlyCount = data?.monthlyBookings?.length
    ? Math.max(...data.monthlyBookings.map((m) => m.count), 1)
    : 1;

  return (
    <AdminShell title="Dashboard">
      {loading ? (
        <LoadingSpinner label="Loading dashboard statistics..." />
      ) : !data ? (
        <div className="bg-white border border-[#E9E1D5] rounded-xl p-8 text-center text-[#5A687A]">
          Unable to load dashboard statistics. Please verify the backend server is running.
        </div>
      ) : (
        <div className="space-y-8">
          {/* Quick Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#5A687A]">Overview of Sunway Home Service operations</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/admin/services" className="btn-primary text-xs py-2 px-4">
                <Plus className="w-4 h-4" />
                Manage Services
              </Link>
              <Link href="/admin/bookings" className="btn-outline text-xs py-2 px-4">
                View All Bookings
              </Link>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {statsCards.map((card) => (
              <div key={card.label} className="bg-white border border-[#E9E1D5] rounded-xl p-5 shadow-xs">
                <div className="flex items-center justify-between mb-3">
                  <span className={`w-10 h-10 rounded-lg ${card.bg} ${card.color} flex items-center justify-center`}>
                    <card.icon className="w-5 h-5" />
                  </span>
                </div>
                <p className="font-heading text-2xl font-bold text-[#082B50]">{card.value}</p>
                <p className="text-xs font-medium text-[#5A687A] mt-0.5">{card.label}</p>
              </div>
            ))}
          </div>

          {/* Charts & Status Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white border border-[#E9E1D5] rounded-xl p-6">
              <h2 className="text-lg font-bold text-[#082B50] mb-4">Monthly Booking Trend</h2>
              {data.monthlyBookings.length === 0 ? (
                <p className="text-sm text-[#5A687A] py-8 text-center">No booking history yet.</p>
              ) : (
                <div className="flex items-end gap-4 h-48 pt-4">
                  {data.monthlyBookings.map((m) => {
                    const heightPct = Math.round((m.count / maxMonthlyCount) * 100);
                    return (
                      <div key={`${m._id.year}-${m._id.month}`} className="flex-1 flex flex-col items-center gap-2">
                        <span className="text-xs font-semibold text-[#082B50]">{m.count}</span>
                        <div className="w-full bg-[#F7F0E6] rounded-t-md h-32 flex items-end overflow-hidden">
                          <div
                            className="w-full bg-[#082B50] rounded-t-md transition-all"
                            style={{ height: `${Math.max(heightPct, 10)}%` }}
                          />
                        </div>
                        <span className="text-xs text-[#5A687A]">
                          {MONTH_NAMES[m._id.month - 1]}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 bg-white border border-[#E9E1D5] rounded-xl p-6">
              <h2 className="text-lg font-bold text-[#082B50] mb-4">Booking Status Overview</h2>
              {data.statusBreakdown.length === 0 ? (
                <p className="text-sm text-[#5A687A] py-8 text-center">No bookings recorded yet.</p>
              ) : (
                <div className="space-y-3">
                  {data.statusBreakdown.map((item) => (
                    <div key={item._id} className="flex items-center justify-between p-3 rounded-lg bg-[#F8FAFC] border border-[#E9E1D5]">
                      <StatusBadge status={item._id} />
                      <span className="font-bold text-[#082B50] text-sm">{item.count}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Recent Bookings & Inquiries */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            <div className="xl:col-span-7 bg-white border border-[#E9E1D5] rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-[#082B50]">Recent Bookings</h2>
                <Link href="/admin/bookings" className="text-xs font-semibold text-[#D99A20] inline-flex items-center gap-1">
                  View All <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs uppercase text-[#5A687A] border-b border-[#E9E1D5]">
                    <tr>
                      <th className="py-2.5 pr-4">Ref</th>
                      <th className="py-2.5 pr-4">Customer</th>
                      <th className="py-2.5 pr-4">Service</th>
                      <th className="py-2.5 pr-4">Date</th>
                      <th className="py-2.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9E1D5]">
                    {data.recentBookings.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-6 text-center text-[#5A687A]">No recent bookings.</td>
                      </tr>
                    ) : (
                      data.recentBookings.map((b) => (
                        <tr key={b._id}>
                          <td className="py-3 pr-4 font-mono text-xs font-semibold text-[#082B50]">{b.bookingReference}</td>
                          <td className="py-3 pr-4 font-medium">{b.customerName}</td>
                          <td className="py-3 pr-4 text-[#5A687A]">{b.serviceName}</td>
                          <td className="py-3 pr-4 text-[#5A687A]">{new Date(b.preferredDate).toLocaleDateString()}</td>
                          <td className="py-3"><StatusBadge status={b.status} /></td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="xl:col-span-5 bg-white border border-[#E9E1D5] rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-[#082B50]">Recent Inquiries</h2>
                <Link href="/admin/inquiries" className="text-xs font-semibold text-[#D99A20] inline-flex items-center gap-1">
                  View All <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="space-y-3">
                {data.recentInquiries.length === 0 ? (
                  <p className="text-sm text-[#5A687A] text-center py-6">No recent inquiries.</p>
                ) : (
                  data.recentInquiries.map((inq) => (
                    <div key={inq._id} className="p-3.5 rounded-lg border border-[#E9E1D5] flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#082B50] truncate">{inq.name}</p>
                        <p className="text-xs text-[#5A687A] truncate">{inq.subject}</p>
                      </div>
                      <StatusBadge status={inq.status} />
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
