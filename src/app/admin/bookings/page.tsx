'use client';

import { useEffect, useState, useCallback } from 'react';
import { Search, Eye, Trash2, X } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import StatusBadge from '@/components/ui/StatusBadge';
import { apiFetch } from '@/lib/api';
import { ApiResponse, Booking, BookingStatus } from '@/types';

const STATUS_OPTIONS: BookingStatus[] = ['Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'];

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selected, setSelected] = useState<Booking | null>(null);
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const loadBookings = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (statusFilter !== 'All') params.set('status', statusFilter);
      const res = await apiFetch<ApiResponse<Booking[]>>(`/bookings?${params.toString()}`, { auth: true });
      setBookings(res.data);
    } catch {
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const handleStatusUpdate = async (id: string, status: BookingStatus, adminNotes?: string) => {
    setSaving(true);
    try {
      await apiFetch(`/bookings/${id}`, {
        method: 'PUT',
        auth: true,
        body: JSON.stringify({ status, adminNotes }),
      });
      await loadBookings();
      if (selected && selected._id === id) {
        setSelected({ ...selected, status, adminNotes: adminNotes ?? selected.adminNotes });
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this booking permanently?')) return;
    await apiFetch(`/bookings/${id}`, { method: 'DELETE', auth: true });
    setSelected(null);
    loadBookings();
  };

  return (
    <AdminShell title="Bookings">
      <div className="space-y-6">
        {/* Filters */}
        <div className="bg-white border border-[#E9E1D5] rounded-xl p-4 flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#5A687A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by customer, email, or booking ref..."
              className="input-sunway pl-10"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-sunway sm:w-48"
          >
            <option value="All">All Statuses</option>
            {STATUS_OPTIONS.map((st) => (
              <option key={st} value={st}>{st}</option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="bg-white border border-[#E9E1D5] rounded-xl overflow-hidden">
          {loading ? (
            <LoadingSpinner label="Loading bookings..." />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#F7F0E6] text-xs uppercase text-[#082B50] border-b border-[#E9E1D5]">
                  <tr>
                    <th className="py-3.5 px-4">Reference</th>
                    <th className="py-3.5 px-4">Customer</th>
                    <th className="py-3.5 px-4">Service</th>
                    <th className="py-3.5 px-4">Date &amp; Time</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9E1D5]">
                  {bookings.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-10 text-center text-[#5A687A]">No bookings found.</td>
                    </tr>
                  ) : (
                    bookings.map((b) => (
                      <tr key={b._id} className="hover:bg-[#F8FAFC]">
                        <td className="py-3.5 px-4 font-mono text-xs font-bold text-[#082B50]">{b.bookingReference}</td>
                        <td className="py-3.5 px-4">
                          <p className="font-semibold text-[#082B50]">{b.customerName}</p>
                          <p className="text-xs text-[#5A687A]">{b.mobileNumber}</p>
                        </td>
                        <td className="py-3.5 px-4 text-[#263448]">{b.serviceName}</td>
                        <td className="py-3.5 px-4 text-xs text-[#5A687A]">
                          {new Date(b.preferredDate).toLocaleDateString()} <br />
                          {b.preferredTime}
                        </td>
                        <td className="py-3.5 px-4">
                          <select
                            value={b.status}
                            disabled={saving}
                            onChange={(e) => handleStatusUpdate(b._id, e.target.value as BookingStatus)}
                            className="text-xs font-semibold border border-[#E9E1D5] rounded-md px-2 py-1 bg-white"
                          >
                            {STATUS_OPTIONS.map((st) => (
                              <option key={st} value={st}>{st}</option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3.5 px-4 text-right space-x-2">
                          <button
                            type="button"
                            onClick={() => {
                              setSelected(b);
                              setNotes(b.adminNotes || '');
                            }}
                            className="p-1.5 rounded-md text-[#082B50] hover:bg-[#F7F0E6]"
                            aria-label="View booking details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(b._id)}
                            className="p-1.5 rounded-md text-rose-600 hover:bg-rose-50"
                            aria-label="Delete booking"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E9E1D5] pb-3">
              <h2 className="text-lg font-bold text-[#082B50]">Booking {selected.bookingReference}</h2>
              <button type="button" onClick={() => setSelected(null)} className="p-1 text-[#5A687A]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-sm space-y-2">
              <p><span className="font-semibold">Customer:</span> {selected.customerName}</p>
              <p><span className="font-semibold">Phone:</span> {selected.mobileNumber}</p>
              <p><span className="font-semibold">Email:</span> {selected.emailAddress}</p>
              <p><span className="font-semibold">Address:</span> {selected.fullAddress}, {selected.city}</p>
              <p><span className="font-semibold">Service:</span> {selected.serviceName}</p>
              <p><span className="font-semibold">Schedule:</span> {new Date(selected.preferredDate).toLocaleDateString()} ({selected.preferredTime})</p>
              <p><span className="font-semibold">Instructions:</span> {selected.additionalInstructions || 'None'}</p>
              <div className="pt-1"><StatusBadge status={selected.status} /></div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#082B50] mb-1">Admin Notes</label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="input-sunway text-sm"
                placeholder="Internal notes..."
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setSelected(null)} className="btn-outline text-xs py-2 px-4">
                Close
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => handleStatusUpdate(selected._id, selected.status, notes)}
                className="btn-primary text-xs py-2 px-4"
              >
                Save Notes
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
