'use client';

import React, { useState, useEffect } from 'react';
import { getProfile, updateProfileAction } from '@/actions/profile';
import { User, Sparkles, Save, CheckCircle2, AlertCircle } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';

export default function AdminProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    getProfile().then((data) => {
      if (data) setProfile(data);
    });
  }, []);

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const res = await updateProfileAction(formData);

    setLoading(false);

    if (res.success) {
      setProfile(res.profile);
      showToast('Profile updated successfully!', 'success');
    } else {
      showToast(res.error || 'Failed to update profile', 'error');
    }
  };

  if (!profile) {
    return (
      <div className="p-8 text-center text-xs text-slate-400">Loading profile data...</div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white flex items-center gap-2">
            <User className="w-5 h-5 text-teal-400" />
            <span>Profile &amp; Biography Settings</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Update Rajat&apos;s personal bio, tagline, college details, and social links.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="glass-panel p-8 rounded-3xl border border-slate-800 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-mono font-semibold uppercase text-slate-300 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              name="fullName"
              defaultValue={profile.fullName}
              required
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-semibold uppercase text-slate-300 mb-1.5">
              Tagline / Subtitle
            </label>
            <input
              type="text"
              name="tagline"
              defaultValue={profile.tagline}
              required
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-semibold uppercase text-slate-300 mb-1.5">
              College / University
            </label>
            <input
              type="text"
              name="college"
              defaultValue={profile.college}
              required
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-semibold uppercase text-slate-300 mb-1.5">
              Location
            </label>
            <input
              type="text"
              name="location"
              defaultValue={profile.location}
              required
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-semibold uppercase text-slate-300 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              defaultValue={profile.email}
              required
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-semibold uppercase text-slate-300 mb-1.5">
              Phone / Contact
            </label>
            <input
              type="text"
              name="phone"
              defaultValue={profile.phone || ''}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-semibold uppercase text-slate-300 mb-1.5">
              Availability Status Pill
            </label>
            <input
              type="text"
              name="availableFor"
              defaultValue={profile.availableFor}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-semibold uppercase text-slate-300 mb-1.5">
              Resume File Link (PDF)
            </label>
            <input
              type="text"
              name="resumeUrl"
              defaultValue={profile.resumeUrl || '/resume.pdf'}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-semibold uppercase text-slate-300 mb-1.5">
              DSA Solved Count
            </label>
            <input
              type="number"
              name="dsaSolved"
              defaultValue={profile.dsaSolved}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-semibold uppercase text-slate-300 mb-1.5">
              Projects Completed Count
            </label>
            <input
              type="number"
              name="projectsDone"
              defaultValue={profile.projectsDone}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono font-semibold uppercase text-slate-300 mb-1.5">
            About Bio Description
          </label>
          <textarea
            name="bio"
            rows={5}
            defaultValue={profile.bio}
            required
            className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs leading-relaxed focus:outline-none focus:border-emerald-500 resize-y"
          />
        </div>

        {/* Social Links */}
        <div className="pt-4 border-t border-slate-800 space-y-4">
          <h3 className="text-xs font-mono uppercase font-bold text-slate-400">
            Social &amp; Coding Profiles
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">GitHub URL</label>
              <input
                type="url"
                name="githubUrl"
                defaultValue={profile.githubUrl || ''}
                className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">LinkedIn URL</label>
              <input
                type="url"
                name="linkedinUrl"
                defaultValue={profile.linkedinUrl || ''}
                className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">LeetCode URL</label>
              <input
                type="url"
                name="leetcodeUrl"
                defaultValue={profile.leetcodeUrl || ''}
                className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">Twitter / X URL</label>
              <input
                type="url"
                name="twitterUrl"
                defaultValue={profile.twitterUrl || ''}
                className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 rounded-xl font-semibold text-xs uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white shadow-md transition-all flex items-center gap-2 disabled:opacity-60 cursor-pointer"
        >
          {loading ? (
            <span>Saving Changes...</span>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Save Profile Changes</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
