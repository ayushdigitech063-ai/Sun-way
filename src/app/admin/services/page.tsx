'use client';

import { useEffect, useState, FormEvent } from 'react';
import { Plus, Edit2, Trash2, X, CheckCircle2, XCircle } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { apiFetch } from '@/lib/api';
import { ApiResponse, Service } from '@/types';

const EMPTY_FORM = {
  title: '',
  slug: '',
  shortDescription: '',
  detailedDescription: '',
  priceRange: '',
  duration: '',
  imageUrl: '',
  displayOrder: 0,
  isActive: true,
  isFeatured: false,
};

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadServices = async () => {
    setLoading(true);
    try {
      const res = await apiFetch<ApiResponse<Service[]>>('/services', { auth: true });
      setServices(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (svc: Service) => {
    setEditingId(svc._id);
    setForm({
      title: svc.title,
      slug: svc.slug,
      shortDescription: svc.shortDescription,
      detailedDescription: svc.detailedDescription,
      priceRange: svc.priceRange || '',
      duration: svc.duration || '',
      imageUrl: svc.image?.url || '',
      displayOrder: svc.displayOrder || 0,
      isActive: svc.isActive,
      isFeatured: svc.isFeatured,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: form.title,
        slug: form.slug || form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        shortDescription: form.shortDescription,
        detailedDescription: form.detailedDescription,
        priceRange: form.priceRange,
        duration: form.duration,
        image: { url: form.imageUrl, publicId: '' },
        displayOrder: Number(form.displayOrder),
        isActive: form.isActive,
        isFeatured: form.isFeatured,
      };

      if (editingId) {
        await apiFetch(`/services/${editingId}`, {
          method: 'PUT',
          auth: true,
          body: JSON.stringify(payload),
        });
      } else {
        await apiFetch('/services', {
          method: 'POST',
          auth: true,
          body: JSON.stringify(payload),
        });
      }
      setModalOpen(false);
      loadServices();
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (svc: Service) => {
    await apiFetch(`/services/${svc._id}`, {
      method: 'PUT',
      auth: true,
      body: JSON.stringify({ isActive: !svc.isActive }),
    });
    loadServices();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this service?')) return;
    await apiFetch(`/services/${id}`, { method: 'DELETE', auth: true });
    loadServices();
  };

  return (
    <AdminShell title="Services">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <p className="text-sm text-[#5A687A]">Manage your public home service offerings</p>
          <button type="button" onClick={openCreate} className="btn-primary text-xs py-2.5 px-4">
            <Plus className="w-4 h-4" />
            Add Service
          </button>
        </div>

        <div className="bg-white border border-[#E9E1D5] rounded-xl overflow-hidden">
          {loading ? (
            <LoadingSpinner label="Loading services..." />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#F7F0E6] text-xs uppercase text-[#082B50] border-b border-[#E9E1D5]">
                  <tr>
                    <th className="py-3.5 px-4">Order</th>
                    <th className="py-3.5 px-4">Service</th>
                    <th className="py-3.5 px-4">Price</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9E1D5]">
                  {services.map((svc) => (
                    <tr key={svc._id} className="hover:bg-[#F8FAFC]">
                      <td className="py-3.5 px-4 font-semibold text-[#5A687A]">{svc.displayOrder}</td>
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-[#082B50]">{svc.title}</p>
                        <p className="text-xs text-[#5A687A]">/{svc.slug}</p>
                      </td>
                      <td className="py-3.5 px-4 text-[#263448]">{svc.priceRange || '-'}</td>
                      <td className="py-3.5 px-4">
                        <button
                          type="button"
                          onClick={() => toggleActive(svc)}
                          className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
                            svc.isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {svc.isActive ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                          {svc.isActive ? 'Active' : 'Inactive'}
                        </button>
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-2">
                        <button type="button" onClick={() => openEdit(svc)} className="p-1.5 text-[#082B50] hover:bg-[#F7F0E6] rounded-md">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button type="button" onClick={() => handleDelete(svc._id)} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-md">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <form onSubmit={handleSubmit} className="bg-white rounded-xl max-w-xl w-full p-6 space-y-4 shadow-xl my-8">
            <div className="flex items-center justify-between border-b border-[#E9E1D5] pb-3">
              <h2 className="text-lg font-bold text-[#082B50]">{editingId ? 'Edit Service' : 'Add Service'}</h2>
              <button type="button" onClick={() => setModalOpen(false)}><X className="w-5 h-5 text-[#5A687A]" /></button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#082B50] mb-1">Title *</label>
                <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-sunway" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#082B50] mb-1">Slug *</label>
                <input required value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="input-sunway" placeholder="home-cleaning" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#082B50] mb-1">Price Range</label>
                <input value={form.priceRange} onChange={(e) => setForm({ ...form, priceRange: e.target.value })} className="input-sunway" placeholder="$79 - $199" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#082B50] mb-1">Duration</label>
                <input value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} className="input-sunway" placeholder="2 - 4 Hours" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#082B50] mb-1">Image URL</label>
              <input value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} className="input-sunway" placeholder="https://res.cloudinary.com/..." />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#082B50] mb-1">Short Description *</label>
              <textarea required rows={2} value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} className="input-sunway" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#082B50] mb-1">Detailed Description *</label>
              <textarea required rows={3} value={form.detailedDescription} onChange={(e) => setForm({ ...form, detailedDescription: e.target.value })} className="input-sunway" />
            </div>

            <div className="flex items-center gap-6">
              <label className="inline-flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} />
                Active
              </label>
              <label className="inline-flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} />
                Featured
              </label>
              <div className="flex items-center gap-2 text-sm">
                <span>Order:</span>
                <input type="number" value={form.displayOrder} onChange={(e) => setForm({ ...form, displayOrder: Number(e.target.value) })} className="input-sunway w-20 py-1" />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="btn-outline text-xs py-2 px-4">Cancel</button>
              <button type="submit" disabled={saving} className="btn-primary text-xs py-2 px-4">
                {saving ? 'Saving...' : 'Save Service'}
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminShell>
  );
}
