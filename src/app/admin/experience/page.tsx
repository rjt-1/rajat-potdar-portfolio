'use client';

import React, { useState, useEffect } from 'react';
import { getExperiences, createExperienceAction, updateExperienceAction, deleteExperienceAction } from '@/actions/experience';
import { ExperienceData } from '@/types';
import { GraduationCap, Briefcase, Plus, Edit, Trash2, X } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';

export default function AdminExperiencePage() {
  const [experiences, setExperiences] = useState<ExperienceData[]>([]);
  const [editingExp, setEditingExp] = useState<ExperienceData | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const fetchExp = async () => {
    const data = await getExperiences();
    setExperiences(data as any);
  };

  useEffect(() => {
    fetchExp();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this timeline milestone?')) return;
    const res = await deleteExperienceAction(id);
    if (res.success) {
      showToast('Milestone deleted successfully', 'success');
      fetchExp();
    } else {
      showToast(res.error || 'Failed to delete milestone', 'error');
    }
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    let res;
    if (editingExp) {
      res = await updateExperienceAction(editingExp.id, formData);
    } else {
      res = await createExperienceAction(formData);
    }

    setLoading(false);

    if (res.success) {
      showToast(
        editingExp ? 'Milestone updated successfully' : 'Milestone created successfully',
        'success'
      );
      setEditingExp(null);
      setIsCreating(false);
      fetchExp();
    } else {
      showToast(res.error || 'Failed to save milestone', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-400" />
            <span>Manage Education &amp; Experience Timeline</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Update MIT academic milestones, student status, internships, and enterprise trainings.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingExp(null);
            setIsCreating(true);
          }}
          className="px-4 py-2.5 rounded-xl font-semibold text-xs uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white shadow-md flex items-center gap-2 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Milestone</span>
        </button>
      </div>

      {(isCreating || editingExp) && (
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="font-heading text-base font-bold text-white">
              {editingExp ? `Edit: ${editingExp.title}` : 'Add New Milestone'}
            </h2>
            <button
              onClick={() => {
                setEditingExp(null);
                setIsCreating(false);
              }}
              className="p-1 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleFormSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Milestone Type</label>
              <select
                name="type"
                defaultValue={editingExp?.type || 'EDUCATION'}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              >
                <option value="EDUCATION">Education</option>
                <option value="EXPERIENCE">Work / Internship</option>
                <option value="TRAINING">Professional Training</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Title / Degree / Role</label>
              <input
                type="text"
                name="title"
                required
                defaultValue={editingExp?.title || ''}
                placeholder="e.g. B.Tech in Computer Science & Engineering"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Organization / College</label>
              <input
                type="text"
                name="organization"
                required
                defaultValue={editingExp?.organization || ''}
                placeholder="e.g. MIT – Maharashtra Institute of Technology"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Location</label>
              <input
                type="text"
                name="location"
                defaultValue={editingExp?.location || 'Chhatrapati Sambhajinagar'}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Start Date</label>
              <input
                type="text"
                name="startDate"
                required
                defaultValue={editingExp?.startDate || ''}
                placeholder="e.g. 2023 or Jun 2025"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">End Date</label>
              <input
                type="text"
                name="endDate"
                required
                defaultValue={editingExp?.endDate || ''}
                placeholder="e.g. 2027 (Final Year) or Present"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-mono text-slate-300 mb-1">
                Technologies Used (comma-separated)
              </label>
              <input
                type="text"
                name="technologies"
                defaultValue={editingExp?.technologies || ''}
                placeholder="Java 21, Spring Boot, PostgreSQL, Docker"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-mono text-slate-300 mb-1">Description &amp; Highlights</label>
              <textarea
                name="description"
                rows={3}
                required
                defaultValue={editingExp?.description || ''}
                placeholder="Key accomplishments, coursework, or system development tasks..."
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500 resize-y"
              />
            </div>

            <div className="sm:col-span-2 flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  name="current"
                  value="true"
                  defaultChecked={editingExp?.current ?? false}
                  className="rounded bg-slate-900 border-slate-800 text-emerald-500"
                />
                <span>Current Ongoing Milestone</span>
              </label>

              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white"
                >
                  {loading ? 'Saving...' : editingExp ? 'Update Milestone' : 'Add Milestone'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingExp(null);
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

      {/* List of Experiences */}
      <div className="space-y-3">
        {experiences.map((exp) => (
          <div
            key={exp.id}
            className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-center justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-emerald-400">
                  {exp.type}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {exp.startDate} — {exp.endDate}
                </span>
              </div>
              <h3 className="font-bold text-sm text-white mt-1">{exp.title}</h3>
              <p className="text-xs text-slate-400 font-semibold">{exp.organization}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setEditingExp(exp);
                  setIsCreating(false);
                }}
                className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-emerald-400"
                title="Edit"
              >
                <Edit className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(exp.id)}
                className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-rose-400"
                title="Delete"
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
