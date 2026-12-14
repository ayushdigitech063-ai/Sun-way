'use client';

import { useEffect, useState, ChangeEvent } from 'react';
import Image from 'next/image';
import { Upload, Trash2, Copy, Check } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { apiFetch } from '@/lib/api';
import { ApiResponse, MediaItem } from '@/types';

export default function AdminMediaPage() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const loadMedia = async () => {
    setLoading(true);
    try {
      const res = await apiFetch<ApiResponse<MediaItem[]>>('/media', { auth: true });
      setMedia(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMedia();
  }, []);

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('title', file.name);
      await apiFetch('/media/upload', {
        method: 'POST',
        auth: true,
        body: formData,
      });
      await loadMedia();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this image from Cloudinary and Media Library?')) return;
    await apiFetch(`/media/${id}`, { method: 'DELETE', auth: true });
    loadMedia();
  };

  const copyUrl = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <AdminShell title="Media Library">
      <div className="space-y-6">
        <div className="bg-white border border-[#E9E1D5] rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-[#082B50]">Cloudinary Media Library</h2>
            <p className="text-xs text-[#5A687A]">Upload JPEG, PNG, or WebP images (max 5MB).</p>
          </div>
          <label className="btn-primary text-xs py-2.5 px-5 cursor-pointer">
            <Upload className="w-4 h-4" />
            {uploading ? 'Uploading...' : 'Upload Image'}
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleUpload} className="hidden" disabled={uploading} />
          </label>
        </div>

        {error && (
          <div className="p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm">{error}</div>
        )}

        {loading ? (
          <LoadingSpinner label="Loading media..." />
        ) : media.length === 0 ? (
          <div className="bg-white border border-[#E9E1D5] rounded-xl p-10 text-center text-[#5A687A] text-sm">
            No uploaded images yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {media.map((item) => (
              <div key={item._id} className="bg-white border border-[#E9E1D5] rounded-xl overflow-hidden shadow-xs">
                <div className="relative h-44 bg-[#F7F0E6]">
                  <Image src={item.url} alt={item.title} fill sizes="300px" className="object-cover" />
                </div>
                <div className="p-3 flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-[#082B50] truncate">{item.title}</p>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => copyUrl(item._id, item.url)}
                      className="p-1.5 text-[#082B50] hover:bg-[#F7F0E6] rounded-md"
                      title="Copy URL"
                    >
                      {copiedId === item._id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item._id)}
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-md"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
