'use client';

import React, { useState, useEffect } from 'react';
import { getSiteSettings, updateSiteSettingsAction, changeAdminPasswordAction } from '@/actions/settings';
import { Settings, Shield, Save, Lock, Sparkles, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<any>(null);
  const [loadingSettings, setLoadingSettings] = useState(false);
  const [loadingPassword, setLoadingPassword] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    getSiteSettings().then((data) => {
      if (data) setSettings(data);
    });
  }, []);

  const handleSettingsSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoadingSettings(true);

    const formData = new FormData(e.currentTarget);
    const res = await updateSiteSettingsAction(formData);

    setLoadingSettings(false);

    if (res.success) {
      showToast('Site settings updated successfully', 'success');
    } else {
      showToast(res.error || 'Failed to update settings', 'error');
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoadingPassword(true);

    const formData = new FormData(e.currentTarget);
    const res = await changeAdminPasswordAction(formData);

    setLoadingPassword(false);

    if (res.success) {
      showToast('Admin password changed successfully', 'success');
      (e.target as HTMLFormElement).reset();
    } else {
      showToast(res.error || 'Failed to change password', 'error');
    }
  };

  if (!settings) {
    return <div className="p-8 text-center text-xs text-slate-400">Loading settings...</div>;
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white flex items-center gap-2">
          <Settings className="w-5 h-5 text-slate-400" />
          <span>Site Settings &amp; Security</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Configure portfolio metadata, SEO descriptors, and update your owner master password.
        </p>
      </div>

      {/* SEO & Site Configuration */}
      <form
        onSubmit={handleSettingsSubmit}
        className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-5"
      >
        <h2 className="font-heading text-lg font-bold text-white flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span>General &amp; SEO Configuration</span>
        </h2>

        <div>
          <label className="block text-xs font-mono text-slate-300 mb-1">Site Title Tag</label>
          <input
            type="text"
            name="siteTitle"
            required
            defaultValue={settings.siteTitle}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-300 mb-1">Meta Description (SEO)</label>
          <textarea
            name="siteDescription"
            rows={3}
            required
            defaultValue={settings.siteDescription}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500 resize-y"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-300 mb-1">
            Meta Keywords (comma-separated)
          </label>
          <input
            type="text"
            name="keywords"
            defaultValue={settings.keywords}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex items-center gap-3 pt-2">
          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              name="allowContactForm"
              value="true"
              defaultChecked={settings.allowContactForm ?? true}
              className="rounded bg-slate-900 border-slate-800 text-emerald-500"
            />
            <span>Enable Public Contact Form</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={loadingSettings}
          className="px-6 py-2.5 rounded-xl font-semibold text-xs uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white shadow-md transition-all flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>{loadingSettings ? 'Saving...' : 'Save Site Settings'}</span>
        </button>
      </form>

      {/* Admin Password Change */}
      <form
        onSubmit={handlePasswordSubmit}
        className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-5"
      >
        <h2 className="font-heading text-lg font-bold text-white flex items-center gap-2">
          <Lock className="w-4 h-4 text-rose-400" />
          <span>Change Owner Password</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono text-slate-300 mb-1">Current Password</label>
            <input
              type="password"
              name="currentPassword"
              required
              placeholder="••••••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-300 mb-1">
              New Password (min 8 characters)
            </label>
            <input
              type="password"
              name="newPassword"
              required
              minLength={8}
              placeholder="••••••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loadingPassword}
          className="px-6 py-2.5 rounded-xl font-semibold text-xs uppercase tracking-wider bg-rose-600 hover:bg-rose-500 text-white shadow-md transition-all flex items-center gap-2"
        >
          <Shield className="w-4 h-4" />
          <span>{loadingPassword ? 'Updating Password...' : 'Update Password'}</span>
        </button>
      </form>
    </div>
  );
}
