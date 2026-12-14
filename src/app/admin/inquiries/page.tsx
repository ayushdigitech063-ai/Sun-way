'use client';

import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { apiFetch } from '@/lib/api';
import { ApiResponse, Inquiry } from '@/types';

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);

  const loadInquiries = async () => {
    setLoading(true);
    try {
      const res = await apiFetch<ApiResponse<Inquiry[]>>('/inquiries', { auth: true });
      setInquiries(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInquiries();
  }, []);

  const updateStatus = async (id: string, status: Inquiry['status']) => {
    await apiFetch(`/inquiries/${id}`, {
      method: 'PUT',
      auth: true,
      body: JSON.stringify({ status }),
    });
    loadInquiries();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this inquiry?')) return;
    await apiFetch(`/inquiries/${id}`, { method: 'DELETE', auth: true });
    loadInquiries();
  };

  return (
    <AdminShell title="Inquiries">
      <div className="bg-white border border-[#E9E1D5] rounded-xl overflow-hidden">
        {loading ? (
          <LoadingSpinner label="Loading inquiries..." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F7F0E6] text-xs uppercase text-[#082B50] border-b border-[#E9E1D5]">
                <tr>
                  <th className="py-3.5 px-4">Contact</th>
                  <th className="py-3.5 px-4">Subject &amp; Message</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9E1D5]">
                {inquiries.length === 0 ? (
                  <tr><td colSpan={4} className="py-8 text-center text-[#5A687A]">No inquiries found.</td></tr>
                ) : (
                  inquiries.map((inq) => (
                    <tr key={inq._id}>
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-[#082B50]">{inq.name}</p>
                        <p className="text-xs text-[#5A687A]">{inq.email} | {inq.phone}</p>
                      </td>
                      <td className="py-3.5 px-4 max-w-md">
                        <p className="font-medium text-[#263448]">{inq.subject}</p>
                        <p className="text-xs text-[#5A687A] line-clamp-2">{inq.message}</p>
                      </td>
                      <td className="py-3.5 px-4">
                        <select
                          value={inq.status}
                          onChange={(e) => updateStatus(inq._id, e.target.value as Inquiry['status'])}
                          className="text-xs font-semibold border border-[#E9E1D5] rounded-md px-2 py-1 bg-white"
                        >
                          <option value="New">New</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Resolved">Resolved</option>
                        </select>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button type="button" onClick={() => handleDelete(inq._id)} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-md">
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
    </AdminShell>
  );
}
