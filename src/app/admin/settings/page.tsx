'use client';

import { useEffect, useState, FormEvent } from 'react';
import AdminShell from '@/components/admin/AdminShell';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { apiFetch } from '@/lib/api';
import { ApiResponse, SiteSettings } from '@/types';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Partial<SiteSettings>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    apiFetch<ApiResponse<SiteSettings>>('/settings', { auth: true })
      .then((res) => setSettings(res.data || {}))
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
        body: JSON.stringify(settings),
      });
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell title="General Settings">
      {loading ? (
        <LoadingSpinner label="Loading settings..." />
      ) : (
        <form onSubmit={handleSave} className="max-w-3xl bg-white border border-[#E9E1D5] rounded-xl p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#082B50] mb-1">Website Name</label>
              <input
                value={settings.websiteName || ''}
                onChange={(e) => setSettings({ ...settings, websiteName: e.target.value })}
                className="input-sunway"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#082B50] mb-1">Phone Number</label>
              <input
                value={settings.phone || ''}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                className="input-sunway"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#082B50] mb-1">Email</label>
              <input
                value={settings.email || ''}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                className="input-sunway"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#082B50] mb-1">WhatsApp Number</label>
              <input
                value={settings.whatsappNumber || ''}
                onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                className="input-sunway"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#082B50] mb-1">Business Address</label>
            <input
              value={settings.address || ''}
              onChange={(e) => setSettings({ ...settings, address: e.target.value })}
              className="input-sunway"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#082B50] mb-1">Business Hours</label>
            <input
              value={settings.businessHours || ''}
              onChange={(e) => setSettings({ ...settings, businessHours: e.target.value })}
              className="input-sunway"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#082B50] mb-1">Footer Description</label>
            <textarea
              rows={3}
              value={settings.footerDescription || ''}
              onChange={(e) => setSettings({ ...settings, footerDescription: e.target.value })}
              className="input-sunway"
            />
          </div>

          {saved && <p className="text-xs font-semibold text-emerald-600">Settings saved successfully.</p>}

          <button type="submit" disabled={saving} className="btn-primary text-xs py-2.5 px-6">
            {saving ? 'Saving...' : 'Save General Settings'}
          </button>
        </form>
      )}
    </AdminShell>
  );
}
