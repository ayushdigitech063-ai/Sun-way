'use client';

import { useEffect, useState, FormEvent } from 'react';
import AdminShell from '@/components/admin/AdminShell';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { apiFetch } from '@/lib/api';
import { ApiResponse, SiteSettings } from '@/types';

export default function AdminSeoPage() {
  const [seo, setSeo] = useState({ siteTitle: '', metaDescription: '', keywords: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    apiFetch<ApiResponse<SiteSettings>>('/settings', { auth: true })
      .then((res) => {
        if (res.data?.seo) setSeo(res.data.seo);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      await apiFetch('/settings', {
        method: 'PUT',
        auth: true,
        body: JSON.stringify({ seo }),
      });
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell title="SEO Settings">
      {loading ? (
        <LoadingSpinner label="Loading SEO settings..." />
      ) : (
        <form onSubmit={handleSave} className="max-w-2xl bg-white border border-[#E9E1D5] rounded-xl p-6 space-y-5">
          <div>
            <label className="block text-xs font-semibold text-[#082B50] mb-1">Default Site Title</label>
            <input
              value={seo.siteTitle}
              onChange={(e) => setSeo({ ...seo, siteTitle: e.target.value })}
              className="input-sunway"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#082B50] mb-1">Meta Description</label>
            <textarea
              rows={3}
              value={seo.metaDescription}
              onChange={(e) => setSeo({ ...seo, metaDescription: e.target.value })}
              className="input-sunway"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#082B50] mb-1">Keywords (comma separated)</label>
            <input
              value={seo.keywords}
              onChange={(e) => setSeo({ ...seo, keywords: e.target.value })}
              className="input-sunway"
            />
          </div>
          {saved && <p className="text-xs font-semibold text-emerald-600">SEO settings updated.</p>}
          <button type="submit" disabled={saving} className="btn-primary text-xs py-2.5 px-6">
            {saving ? 'Saving...' : 'Save SEO Settings'}
          </button>
        </form>
      )}
    </AdminShell>
  );
}
