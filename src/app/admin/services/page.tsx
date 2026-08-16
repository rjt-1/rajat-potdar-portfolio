'use client';

import React, { useState, useEffect } from 'react';
import { getServices, createServiceAction, updateServiceAction, deleteServiceAction } from '@/actions/services';
import { ServiceData } from '@/types';
import { Layers, Plus, Edit, Trash2, X } from 'lucide-react';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { useToast } from '@/components/ui/Toast';

export default function AdminServicesPage() {
  const [services, setServices] = useState<ServiceData[]>([]);
  const [editingService, setEditingService] = useState<ServiceData | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const fetchServices = async () => {
    const data = await getServices(false);
    setServices(data as any);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this service?')) return;
    const res = await deleteServiceAction(id);
    if (res.success) {
      showToast('Service deleted', 'success');
      fetchServices();
    } else {
      showToast(res.error || 'Failed to delete service', 'error');
    }
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    let res;
    if (editingService) {
      res = await updateServiceAction(editingService.id, formData);
    } else {
      res = await createServiceAction(formData);
    }

    setLoading(false);

    if (res.success) {
      showToast(
        editingService ? 'Service updated' : 'Service created',
        'success'
      );
      setEditingService(null);
      setIsCreating(false);
      fetchServices();
    } else {
      showToast(res.error || 'Failed to save service', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-emerald-400" />
            <span>Manage Services &amp; Offerings</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Configure backend architecture, API engineering, full-stack, and database services.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingService(null);
            setIsCreating(true);
          }}
          className="px-4 py-2.5 rounded-xl font-semibold text-xs uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white shadow-md flex items-center gap-2 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Service</span>
        </button>
      </div>

      {(isCreating || editingService) && (
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="font-heading text-base font-bold text-white">
              {editingService ? `Edit: ${editingService.title}` : 'Add New Service'}
            </h2>
            <button
              onClick={() => {
                setEditingService(null);
                setIsCreating(false);
              }}
              className="p-1 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleFormSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Service Title</label>
              <input
                type="text"
                name="title"
                required
                defaultValue={editingService?.title || ''}
                placeholder="e.g. Java Backend Architecture"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Tagline</label>
              <input
                type="text"
                name="tagline"
                required
                defaultValue={editingService?.tagline || ''}
                placeholder="e.g. High-performance, fault-tolerant backend services"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Icon Key</label>
              <input
                type="text"
                name="iconName"
                defaultValue={editingService?.iconName || 'Server'}
                placeholder="e.g. Server, Code, Globe, Database, Wrench, Box"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex items-center pt-6">
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  name="active"
                  value="true"
                  defaultChecked={editingService?.active ?? true}
                  className="rounded bg-slate-900 border-slate-800 text-emerald-500"
                />
                <span>Active on Public Website</span>
              </label>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-mono text-slate-300 mb-1">Description</label>
              <textarea
                name="description"
                rows={3}
                required
                defaultValue={editingService?.description || ''}
                placeholder="Describe this service offering in detail..."
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-mono text-slate-300 mb-1">
                Features (One per line)
              </label>
              <textarea
                name="features"
                rows={4}
                required
                defaultValue={editingService?.features || ''}
                placeholder="Feature Bullet 1&#10;Feature Bullet 2&#10;Feature Bullet 3"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="sm:col-span-2 flex items-center justify-end gap-2 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white"
              >
                {loading ? 'Saving...' : editingService ? 'Update Service' : 'Add Service'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditingService(null);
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

      {/* Services List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((s) => (
          <div
            key={s.id}
            className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col justify-between gap-3"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-slate-900 text-emerald-400 flex items-center justify-center">
                    <DynamicIcon name={s.iconName} className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-sm text-white">{s.title}</h3>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => {
                      setEditingService(s);
                      setIsCreating(false);
                    }}
                    className="p-1.5 text-slate-400 hover:text-emerald-400"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(s.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-400"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-400 line-clamp-2">{s.description}</p>
            </div>

            <div className="text-[10px] font-mono text-emerald-400">
              {s.active ? '● Active' : '○ Inactive'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
