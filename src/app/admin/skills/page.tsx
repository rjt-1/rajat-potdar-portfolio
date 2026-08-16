'use client';

import React, { useState, useEffect } from 'react';
import { getSkills, createSkillAction, updateSkillAction, deleteSkillAction } from '@/actions/skills';
import { SkillData } from '@/types';
import { Code2, Plus, Edit, Trash2, Sparkles, X } from 'lucide-react';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { useToast } from '@/components/ui/Toast';

export default function AdminSkillsPage() {
  const [skills, setSkills] = useState<SkillData[]>([]);
  const [editingSkill, setEditingSkill] = useState<SkillData | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const fetchSkills = async () => {
    const data = await getSkills();
    setSkills(data as any);
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this skill?')) return;
    const res = await deleteSkillAction(id);
    if (res.success) {
      showToast('Skill deleted successfully', 'success');
      fetchSkills();
    } else {
      showToast(res.error || 'Failed to delete skill', 'error');
    }
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    let res;
    if (editingSkill) {
      res = await updateSkillAction(editingSkill.id, formData);
    } else {
      res = await createSkillAction(formData);
    }

    setLoading(false);

    if (res.success) {
      showToast(
        editingSkill ? 'Skill updated successfully' : 'Skill created successfully',
        'success'
      );
      setEditingSkill(null);
      setIsCreating(false);
      fetchSkills();
    } else {
      showToast(res.error || 'Failed to save skill', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white flex items-center gap-2">
            <Code2 className="w-5 h-5 text-cyan-400" />
            <span>Manage Skills &amp; Tools</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Organize competencies across Backend, Frontend, Database/Cloud, and Core CS.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingSkill(null);
            setIsCreating(true);
          }}
          className="px-4 py-2.5 rounded-xl font-semibold text-xs uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white shadow-md flex items-center gap-2 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Skill</span>
        </button>
      </div>

      {(isCreating || editingSkill) && (
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="font-heading text-base font-bold text-white">
              {editingSkill ? `Edit: ${editingSkill.name}` : 'Add New Skill'}
            </h2>
            <button
              onClick={() => {
                setEditingSkill(null);
                setIsCreating(false);
              }}
              className="p-1 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleFormSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Skill Name</label>
              <input
                type="text"
                name="name"
                required
                defaultValue={editingSkill?.name || ''}
                placeholder="e.g. Java (Core & Advanced)"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Category</label>
              <select
                name="category"
                defaultValue={editingSkill?.category || 'Backend'}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              >
                <option value="Backend">Backend</option>
                <option value="Database & Cloud">Database &amp; Cloud</option>
                <option value="Frontend">Frontend</option>
                <option value="Core CS & DSA">Core CS &amp; DSA</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">
                Proficiency Percentage (1-100)
              </label>
              <input
                type="number"
                name="proficiency"
                min={1}
                max={100}
                required
                defaultValue={editingSkill?.proficiency ?? 85}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">
                Lucide Icon Identifier (Optional)
              </label>
              <input
                type="text"
                name="iconName"
                defaultValue={editingSkill?.iconName || 'Code'}
                placeholder="e.g. Server, Database, Layers, Box, Cpu"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="sm:col-span-2 flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  name="featured"
                  value="true"
                  defaultChecked={editingSkill?.featured ?? true}
                  className="rounded bg-slate-900 border-slate-800 text-emerald-500"
                />
                <span>Featured Skill</span>
              </label>

              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white"
                >
                  {loading ? 'Saving...' : editingSkill ? 'Update Skill' : 'Add Skill'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingSkill(null);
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

      {/* Grid of skills */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="glass-panel p-4 rounded-2xl border border-slate-800 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-slate-900 text-emerald-400 flex items-center justify-center shrink-0">
                <DynamicIcon name={skill.iconName} className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-xs text-white">{skill.name}</h3>
                <span className="text-[10px] font-mono text-slate-400">
                  {skill.category} • {skill.proficiency}%
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => {
                  setEditingSkill(skill);
                  setIsCreating(false);
                }}
                className="p-1.5 text-slate-400 hover:text-emerald-400"
                title="Edit"
              >
                <Edit className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleDelete(skill.id)}
                className="p-1.5 text-slate-400 hover:text-rose-400"
                title="Delete"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
