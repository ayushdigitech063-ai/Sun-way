'use client';

import { useEffect, useState, FormEvent } from 'react';
import AdminShell from '@/components/admin/AdminShell';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { apiFetch } from '@/lib/api';
import { ApiResponse } from '@/types';

interface WebsitePage {
  _id: string;
  slug: string;
  title: string;
  content: string;
  seoTitle?: string;
  seoDescription?: string;
}

export default function AdminPagesPage() {
  const [pages, setPages] = useState<WebsitePage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<WebsitePage | null>(null);
  const [saving, setSaving] = useState(false);

  const loadPages = async () => {
    setLoading(true);
    try {
      const res = await apiFetch<ApiResponse<WebsitePage[]>>('/pages', { auth: true });
      setPages(res.data);
      if (res.data.length > 0 && !selected) {
        setSelected(res.data[0]);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    try {
      await apiFetch('/pages', {
        method: 'POST',
        auth: true,
        body: JSON.stringify(selected),
      });
      await loadPages();
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell title="Website Pages">
      {loading ? (
        <LoadingSpinner label="Loading pages..." />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 bg-white border border-[#E9E1D5] rounded-xl p-4 space-y-2 h-fit">
            <h2 className="text-sm font-bold uppercase text-[#5A687A] px-2 mb-2">Pages</h2>
            {pages.map((p) => (
              <button
                key={p._id}
                type="button"
                onClick={() => setSelected(p)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium ${
                  selected?._id === p._id ? 'bg-[#082B50] text-white' : 'hover:bg-[#F7F0E6] text-[#263448]'
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>

          {selected && (
            <form onSubmit={handleSave} className="lg:col-span-8 bg-white border border-[#E9E1D5] rounded-xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#082B50]">Edit {selected.title}</h2>
              <div>
                <label className="block text-xs font-semibold text-[#082B50] mb-1">Page Title</label>
                <input
                  value={selected.title}
                  onChange={(e) => setSelected({ ...selected, title: e.target.value })}
                  className="input-sunway"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#082B50] mb-1">Content</label>
                <textarea
                  rows={8}
                  value={selected.content}
                  onChange={(e) => setSelected({ ...selected, content: e.target.value })}
                  className="input-sunway"
                />
              </div>
              <button type="submit" disabled={saving} className="btn-primary text-xs py-2.5 px-6">
                {saving ? 'Saving...' : 'Save Page'}
              </button>
            </form>
          )}
        </div>
      )}
    </AdminShell>
  );
}
