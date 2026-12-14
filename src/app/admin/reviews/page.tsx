'use client';

import { useEffect, useState, FormEvent } from 'react';
import { Plus, Trash2, Star, CheckCircle2, XCircle } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { apiFetch } from '@/lib/api';
import { ApiResponse, Review } from '@/types';

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [customerName, setCustomerName] = useState('');
  const [rating, setRating] = useState(5);
  const [serviceName, setServiceName] = useState('');
  const [description, setDescription] = useState('');

  const loadReviews = async () => {
    setLoading(true);
    try {
      const res = await apiFetch<ApiResponse<Review[]>>('/reviews', { auth: true });
      setReviews(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    await apiFetch('/reviews', {
      method: 'POST',
      auth: true,
      body: JSON.stringify({ customerName, rating: Number(rating), serviceName, description }),
    });
    setCustomerName('');
    setRating(5);
    setServiceName('');
    setDescription('');
    loadReviews();
  };

  const toggleApprove = async (rev: Review) => {
    await apiFetch(`/reviews/${rev._id}`, {
      method: 'PUT',
      auth: true,
      body: JSON.stringify({ isApproved: !rev.isApproved }),
    });
    loadReviews();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this review?')) return;
    await apiFetch(`/reviews/${id}`, { method: 'DELETE', auth: true });
    loadReviews();
  };

  return (
    <AdminShell title="Reviews">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form onSubmit={handleCreate} className="lg:col-span-4 bg-white border border-[#E9E1D5] rounded-xl p-6 space-y-4 h-fit">
          <h2 className="text-lg font-bold text-[#082B50]">Add Review</h2>
          <div>
            <label className="block text-xs font-semibold text-[#082B50] mb-1">Customer Name *</label>
            <input required value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="input-sunway" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#082B50] mb-1">Service Name</label>
            <input value={serviceName} onChange={(e) => setServiceName(e.target.value)} className="input-sunway" placeholder="Home Cleaning" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#082B50] mb-1">Rating (1-5)</label>
            <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="input-sunway">
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>{r} Stars</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#082B50] mb-1">Review *</label>
            <textarea required rows={3} value={description} onChange={(e) => setDescription(e.target.value)} className="input-sunway" />
          </div>
          <button type="submit" className="btn-primary w-full text-xs py-2.5">
            <Plus className="w-4 h-4" /> Add Review
          </button>
        </form>

        <div className="lg:col-span-8 space-y-4">
          {loading ? (
            <LoadingSpinner label="Loading reviews..." />
          ) : (
            reviews.map((rev) => (
              <div key={rev._id} className="bg-white border border-[#E9E1D5] rounded-xl p-5 flex flex-col sm:flex-row justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#082B50]">{rev.customerName}</span>
                    {rev.serviceName && <span className="text-xs text-[#5A687A]">({rev.serviceName})</span>}
                  </div>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 text-[#D99A20] fill-[#D99A20]" />
                    ))}
                  </div>
                  <p className="text-sm text-[#263448]">{rev.description}</p>
                </div>
                <div className="flex sm:flex-col items-end justify-between gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleApprove(rev)}
                    className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
                      rev.isApproved ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {rev.isApproved ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                    {rev.isApproved ? 'Approved' : 'Hidden'}
                  </button>
                  <button type="button" onClick={() => handleDelete(rev._id)} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-md">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </AdminShell>
  );
}
