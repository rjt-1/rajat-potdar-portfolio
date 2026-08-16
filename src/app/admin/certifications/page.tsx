'use client';

import React, { useState, useEffect } from 'react';
import { getCertifications, createCertificationAction, updateCertificationAction, deleteCertificationAction } from '@/actions/certifications';
import { CertificationData } from '@/types';
import { Award, Plus, Edit, Trash2, X, ExternalLink } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';

export default function AdminCertificationsPage() {
  const [certs, setCerts] = useState<CertificationData[]>([]);
  const [editingCert, setEditingCert] = useState<CertificationData | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const fetchCerts = async () => {
    const data = await getCertifications();
    setCerts(data as any);
  };

  useEffect(() => {
    fetchCerts();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this certification / award?')) return;
    const res = await deleteCertificationAction(id);
    if (res.success) {
      showToast('Deleted successfully', 'success');
      fetchCerts();
    } else {
      showToast(res.error || 'Failed to delete', 'error');
    }
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    let res;
    if (editingCert) {
      res = await updateCertificationAction(editingCert.id, formData);
    } else {
      res = await createCertificationAction(formData);
    }

    setLoading(false);

    if (res.success) {
      showToast(
        editingCert ? 'Certification updated' : 'Certification added',
        'success'
      );
      setEditingCert(null);
      setIsCreating(false);
      fetchCerts();
    } else {
      showToast(res.error || 'Failed to save', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <span>Manage Certifications &amp; Achievements</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Oracle certifications, Spring awards, HackerRank badges, and hackathon wins.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingCert(null);
            setIsCreating(true);
          }}
          className="px-4 py-2.5 rounded-xl font-semibold text-xs uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white shadow-md flex items-center gap-2 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Credential</span>
        </button>
      </div>

      {(isCreating || editingCert) && (
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="font-heading text-base font-bold text-white">
              {editingCert ? `Edit: ${editingCert.title}` : 'Add New Credential'}
            </h2>
            <button
              onClick={() => {
                setEditingCert(null);
                setIsCreating(false);
              }}
              className="p-1 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleFormSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Title</label>
              <input
                type="text"
                name="title"
                required
                defaultValue={editingCert?.title || ''}
                placeholder="e.g. Oracle Certified Associate: Java SE Programmer"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Issuing Body</label>
              <input
                type="text"
                name="issuer"
                required
                defaultValue={editingCert?.issuer || ''}
                placeholder="e.g. Oracle, VMware Spring, HackerRank"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Issue Date</label>
              <input
                type="text"
                name="issueDate"
                required
                defaultValue={editingCert?.issueDate || '2025'}
                placeholder="e.g. 2025"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Category</label>
              <select
                name="category"
                defaultValue={editingCert?.category || 'Certification'}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              >
                <option value="Certification">Certification</option>
                <option value="Award">Award</option>
                <option value="Hackathon">Hackathon</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-mono text-slate-300 mb-1">Verification URL</label>
              <input
                type="url"
                name="credentialUrl"
                defaultValue={editingCert?.credentialUrl || ''}
                placeholder="https://..."
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="sm:col-span-2 flex items-center justify-end gap-2 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white"
              >
                {loading ? 'Saving...' : editingCert ? 'Update' : 'Add'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditingCert(null);
                  setIsCreating(false);
                }}
                className="px-3 py-2 rounded-xl text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Grid of Certs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {certs.map((c) => (
          <div
            key={c.id}
            className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-center justify-between gap-4"
          >
            <div>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-amber-400">
                {c.category}
              </span>
              <h3 className="font-bold text-sm text-white mt-1">{c.title}</h3>
              <p className="text-xs text-slate-400">
                {c.issuer} • {c.issueDate}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {c.credentialUrl && (
                <a
                  href={c.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 text-slate-400 hover:text-emerald-400"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <button
                onClick={() => {
                  setEditingCert(c);
                  setIsCreating(false);
                }}
                className="p-1.5 text-slate-400 hover:text-emerald-400"
              >
                <Edit className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(c.id)}
                className="p-1.5 text-slate-400 hover:text-rose-400"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
