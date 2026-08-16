'use client';

import React, { useState, useEffect } from 'react';
import { getTestimonials, createTestimonialAction, updateTestimonialAction, deleteTestimonialAction } from '@/actions/testimonials';
import { TestimonialData } from '@/types';
import { Star, Plus, Edit, Trash2, X } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<TestimonialData[]>([]);
  const [editingTestimonial, setEditingTestimonial] = useState<TestimonialData | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const fetchTestimonials = async () => {
    const data = await getTestimonials(false);
    setTestimonials(data as any);
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this testimonial?')) return;
    const res = await deleteTestimonialAction(id);
    if (res.success) {
      showToast('Deleted successfully', 'success');
      fetchTestimonials();
    } else {
      showToast(res.error || 'Failed to delete', 'error');
    }
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    let res;
    if (editingTestimonial) {
      res = await updateTestimonialAction(editingTestimonial.id, formData);
    } else {
      res = await createTestimonialAction(formData);
    }

    setLoading(false);

    if (res.success) {
      showToast(
        editingTestimonial ? 'Testimonial updated' : 'Testimonial added',
        'success'
      );
      setEditingTestimonial(null);
      setIsCreating(false);
      fetchTestimonials();
    } else {
      showToast(res.error || 'Failed to save', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-400" />
            <span>Manage Testimonials &amp; Endorsements</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Review and showcase feedback from university professors, mentors, and project peers.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingTestimonial(null);
            setIsCreating(true);
          }}
          className="px-4 py-2.5 rounded-xl font-semibold text-xs uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white shadow-md flex items-center gap-2 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Endorsement</span>
        </button>
      </div>

      {(isCreating || editingTestimonial) && (
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="font-heading text-base font-bold text-white">
              {editingTestimonial ? `Edit: ${editingTestimonial.name}` : 'Add New Testimonial'}
            </h2>
            <button
              onClick={() => {
                setEditingTestimonial(null);
                setIsCreating(false);
              }}
              className="p-1 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleFormSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Author Name</label>
              <input
                type="text"
                name="name"
                required
                defaultValue={editingTestimonial?.name || ''}
                placeholder="e.g. Dr. S. K. Kulkarni"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Role / Designation</label>
              <input
                type="text"
                name="role"
                required
                defaultValue={editingTestimonial?.role || ''}
                placeholder="e.g. Head of Department (CSE) / Senior Tech Lead"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Organization / College</label>
              <input
                type="text"
                name="organization"
                required
                defaultValue={editingTestimonial?.organization || ''}
                placeholder="e.g. MIT – Maharashtra Institute of Technology"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Rating (1 to 5 Stars)</label>
              <input
                type="number"
                name="rating"
                min={1}
                max={5}
                required
                defaultValue={editingTestimonial?.rating ?? 5}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-mono text-slate-300 mb-1">Endorsement Content</label>
              <textarea
                name="content"
                rows={3}
                required
                defaultValue={editingTestimonial?.content || ''}
                placeholder="What they shared about Rajat's engineering strengths..."
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="sm:col-span-2 flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  name="approved"
                  value="true"
                  defaultChecked={editingTestimonial?.approved ?? true}
                  className="rounded bg-slate-900 border-slate-800 text-emerald-500"
                />
                <span>Approved (Visible on Website)</span>
              </label>

              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white"
                >
                  {loading ? 'Saving...' : editingTestimonial ? 'Update' : 'Add'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingTestimonial(null);
                    setIsCreating(false);
                  }}
                  className="px-3 py-2 rounded-xl text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col justify-between gap-3"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => {
                      setEditingTestimonial(t);
                      setIsCreating(false);
                    }}
                    className="p-1.5 text-slate-400 hover:text-emerald-400"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(t.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-400"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-300 italic mb-3">&ldquo;{t.content}&rdquo;</p>
            </div>

            <div className="pt-2 border-t border-slate-800">
              <h4 className="font-bold text-xs text-white">{t.name}</h4>
              <p className="text-[10px] text-slate-400">
                {t.role} • {t.organization}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
