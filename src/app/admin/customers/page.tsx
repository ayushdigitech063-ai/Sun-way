'use client';

import { useEffect, useState, useCallback } from 'react';
import { Search } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { apiFetch } from '@/lib/api';
import { ApiResponse, Customer } from '@/types';

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const loadCustomers = useCallback(async () => {
    setLoading(true);
    try {
      const params = search ? `?search=${encodeURIComponent(search)}` : '';
      const res = await apiFetch<ApiResponse<Customer[]>>(`/customers${params}`, { auth: true });
      setCustomers(res.data);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    loadCustomers();
  }, [loadCustomers]);

  return (
    <AdminShell title="Customers">
      <div className="space-y-6">
        <div className="bg-white border border-[#E9E1D5] rounded-xl p-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#5A687A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customers by name, email, or phone..."
              className="input-sunway pl-10"
            />
          </div>
        </div>

        <div className="bg-white border border-[#E9E1D5] rounded-xl overflow-hidden">
          {loading ? (
            <LoadingSpinner label="Loading customers..." />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#F7F0E6] text-xs uppercase text-[#082B50] border-b border-[#E9E1D5]">
                  <tr>
                    <th className="py-3.5 px-4">Name</th>
                    <th className="py-3.5 px-4">Email</th>
                    <th className="py-3.5 px-4">Phone</th>
                    <th className="py-3.5 px-4">City</th>
                    <th className="py-3.5 px-4">Total Bookings</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9E1D5]">
                  {customers.length === 0 ? (
                    <tr><td colSpan={5} className="py-8 text-center text-[#5A687A]">No customers found.</td></tr>
                  ) : (
                    customers.map((c) => (
                      <tr key={c._id}>
                        <td className="py-3.5 px-4 font-semibold text-[#082B50]">{c.name}</td>
                        <td className="py-3.5 px-4 text-[#263448]">{c.email}</td>
                        <td className="py-3.5 px-4 text-[#5A687A]">{c.phone}</td>
                        <td className="py-3.5 px-4 text-[#5A687A]">{c.city || '-'}</td>
                        <td className="py-3.5 px-4 font-bold text-[#082B50]">{c.totalBookings}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
