'use client';

import { useEffect, useState, FormEvent } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import StatusBadge from '@/components/ui/StatusBadge';
import { apiFetch } from '@/lib/api';
import { ApiResponse, Category } from '@/types';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');

  const loadCategories = async () => {
    setLoading(true);
    try {
      const res = await apiFetch<ApiResponse<Category[]>>('/categories', { auth: true });
      setCategories(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    await apiFetch('/categories', {
      method: 'POST',
      auth: true,
      body: JSON.stringify({
        name,
        slug: slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        description,
      }),
    });
    setName('');
    setSlug('');
    setDescription('');
    loadCategories();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this category?')) return;
    await apiFetch(`/categories/${id}`, { method: 'DELETE', auth: true });
    loadCategories();
  };

  return (
    <AdminShell title="Categories">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form onSubmit={handleCreate} className="lg:col-span-4 bg-white border border-[#E9E1D5] rounded-xl p-6 space-y-4 h-fit">
          <h2 className="text-lg font-bold text-[#082B50]">Add Category</h2>
          <div>
            <label className="block text-xs font-semibold text-[#082B50] mb-1">Name *</label>
            <input required value={name} onChange={(e) => setName(e.target.value)} className="input-sunway" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#082B50] mb-1">Slug *</label>
            <input required value={slug} onChange={(e) => setSlug(e.target.value)} className="input-sunway" placeholder="cleaning-hygiene" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#082B50] mb-1">Description</label>
            <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} className="input-sunway" />
          </div>
          <button type="submit" className="btn-primary w-full text-xs py-2.5">
            <Plus className="w-4 h-4" /> Create Category
          </button>
        </form>

        <div className="lg:col-span-8 bg-white border border-[#E9E1D5] rounded-xl overflow-hidden">
          {loading ? (
            <LoadingSpinner label="Loading categories..." />
          ) : (
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F7F0E6] text-xs uppercase text-[#082B50] border-b border-[#E9E1D5]">
                <tr>
                  <th className="py-3.5 px-4">Name</th>
                  <th className="py-3.5 px-4">Slug</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9E1D5]">
                {categories.map((cat) => (
                  <tr key={cat._id}>
                    <td className="py-3.5 px-4 font-semibold text-[#082B50]">{cat.name}</td>
                    <td className="py-3.5 px-4 text-[#5A687A]">{cat.slug}</td>
                    <td className="py-3.5 px-4"><StatusBadge status={cat.isActive ? 'Active' : 'Inactive'} /></td>
                    <td className="py-3.5 px-4 text-right">
                      <button type="button" onClick={() => handleDelete(cat._id)} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-md">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
