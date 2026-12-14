'use client';

import { useEffect, useState, FormEvent } from 'react';
import AdminShell from '@/components/admin/AdminShell';
import { apiFetch } from '@/lib/api';
import { AdminUser, ApiResponse } from '@/types';

export default function AdminProfilePage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    apiFetch<ApiResponse<AdminUser>>('/auth/profile', { auth: true }).then((res) => {
      setName(res.data.name);
      setEmail(res.data.email);
    });
  }, []);

  const handleProfileUpdate = async (e: FormEvent) => {
    e.preventDefault();
    setMessage('');
    await apiFetch('/auth/profile', {
      method: 'PUT',
      auth: true,
      body: JSON.stringify({ name, email }),
    });
    setMessage('Profile updated successfully.');
  };

  const handlePasswordChange = async (e: FormEvent) => {
    e.preventDefault();
    setMessage('');
    await apiFetch('/auth/change-password', {
      method: 'PUT',
      auth: true,
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    setCurrentPassword('');
    setNewPassword('');
    setMessage('Password changed successfully.');
  };

  return (
    <AdminShell title="Profile">
      <div className="max-w-2xl space-y-6">
        {message && (
          <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm">
            {message}
          </div>
        )}

        <form onSubmit={handleProfileUpdate} className="bg-white border border-[#E9E1D5] rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#082B50]">Account Details</h2>
          <div>
            <label className="block text-xs font-semibold text-[#082B50] mb-1">Full Name</label>
            <input required value={name} onChange={(e) => setName(e.target.value)} className="input-sunway" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#082B50] mb-1">Email</label>
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-sunway" />
          </div>
          <button type="submit" className="btn-primary text-xs py-2.5 px-6">Update Profile</button>
        </form>

        <form onSubmit={handlePasswordChange} className="bg-white border border-[#E9E1D5] rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#082B50]">Change Password</h2>
          <div>
            <label className="block text-xs font-semibold text-[#082B50] mb-1">Current Password</label>
            <input required type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="input-sunway" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#082B50] mb-1">New Password</label>
            <input required minLength={6} type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="input-sunway" />
          </div>
          <button type="submit" className="btn-secondary text-xs py-2.5 px-6">Change Password</button>
        </form>
      </div>
    </AdminShell>
  );
}
