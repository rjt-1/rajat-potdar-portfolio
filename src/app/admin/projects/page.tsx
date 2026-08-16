'use client';

import React, { useState, useEffect } from 'react';
import { getProjects, createProjectAction, updateProjectAction, deleteProjectAction } from '@/actions/projects';
import { ProjectData } from '@/types';
import { FolderGit2, Plus, Edit, Trash2, ExternalLink, Github, Star, Check, X, Sparkles } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectData | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const { showToast } = useToast();

  const fetchProjects = async () => {
    const data = await getProjects();
    setProjects(data as any);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    const res = await deleteProjectAction(id);
    if (res.success) {
      showToast('Project deleted successfully', 'success');
      fetchProjects();
    } else {
      showToast(res.error || 'Failed to delete project', 'error');
    }
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    let res;
    if (editingProject) {
      res = await updateProjectAction(editingProject.id, formData);
    } else {
      res = await createProjectAction(formData);
    }

    setLoading(false);

    if (res.success) {
      showToast(
        editingProject ? 'Project updated successfully' : 'Project created successfully',
        'success'
      );
      setEditingProject(null);
      setIsCreating(false);
      fetchProjects();
    } else {
      showToast(res.error || 'Failed to save project', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white flex items-center gap-2">
            <FolderGit2 className="w-5 h-5 text-amber-400" />
            <span>Manage Projects</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Add, update, feature, or archive your showcase backend and full-stack projects.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingProject(null);
            setIsCreating(true);
          }}
          className="px-4 py-2.5 rounded-xl font-semibold text-xs uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white shadow-md flex items-center gap-2 transition-colors cursor-pointer w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </button>
      </div>

      {/* Editor Modal / Form */}
      {(isCreating || editingProject) && (
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h2 className="font-heading text-lg font-bold text-white">
              {editingProject ? `Edit: ${editingProject.title}` : 'Create New Project'}
            </h2>
            <button
              onClick={() => {
                setEditingProject(null);
                setIsCreating(false);
              }}
              className="p-1.5 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleFormSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">Project Title</label>
                <input
                  type="text"
                  name="title"
                  required
                  defaultValue={editingProject?.title || ''}
                  placeholder="e.g. NexusCommerce Microservices"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">Slug (URL)</label>
                <input
                  type="text"
                  name="slug"
                  defaultValue={editingProject?.slug || ''}
                  placeholder="e.g. nexuscommerce-microservices"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">Category</label>
                <select
                  name="category"
                  defaultValue={editingProject?.category || 'Microservices'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                >
                  <option value="Microservices">Microservices</option>
                  <option value="Backend Systems">Backend Systems</option>
                  <option value="Full-Stack Web">Full-Stack Web</option>
                  <option value="Open Source">Open Source</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">Impact Metric</label>
                <input
                  type="text"
                  name="metrics"
                  defaultValue={editingProject?.metrics || ''}
                  placeholder="e.g. 3,500 Req/Sec, 99.9% Uptime"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">GitHub URL</label>
                <input
                  type="url"
                  name="githubUrl"
                  defaultValue={editingProject?.githubUrl || ''}
                  placeholder="https://github.com/rajatpotdar/..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">Live Demo URL</label>
                <input
                  type="url"
                  name="liveUrl"
                  defaultValue={editingProject?.liveUrl || ''}
                  placeholder="https://..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Tagline (One Liner)</label>
              <input
                type="text"
                name="tagline"
                required
                defaultValue={editingProject?.tagline || ''}
                placeholder="High-throughput distributed backend built with Spring Boot 3 & Kafka"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">
                Tech Stack (comma-separated)
              </label>
              <input
                type="text"
                name="techStack"
                required
                defaultValue={editingProject?.techStack || ''}
                placeholder="Java 21, Spring Boot 3, PostgreSQL, Kafka, Redis, Docker, Next.js"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Description</label>
              <textarea
                name="description"
                rows={4}
                required
                defaultValue={editingProject?.description || ''}
                placeholder="Detailed breakdown of what the project does, key challenges solved..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs leading-relaxed focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">
                Architecture &amp; Engineering Decisions (Optional)
              </label>
              <textarea
                name="architecture"
                rows={3}
                defaultValue={editingProject?.architecture || ''}
                placeholder="Explain the microservices topology, database indexing, concurrency strategies..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs leading-relaxed focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex items-center gap-6 pt-2">
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  name="featured"
                  value="true"
                  defaultChecked={editingProject?.featured ?? true}
                  className="rounded bg-slate-900 border-slate-800 text-emerald-500 focus:ring-0"
                />
                <span>Featured on Homepage</span>
              </label>

              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  name="published"
                  value="true"
                  defaultChecked={editingProject?.published ?? true}
                  className="rounded bg-slate-900 border-slate-800 text-emerald-500 focus:ring-0"
                />
                <span>Published (Publicly Visible)</span>
              </label>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2.5 rounded-xl font-semibold text-xs uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white transition-colors cursor-pointer"
              >
                {loading ? 'Saving...' : editingProject ? 'Update Project' : 'Create Project'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditingProject(null);
                  setIsCreating(false);
                }}
                className="px-4 py-2.5 rounded-xl font-semibold text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Projects List Table */}
      <div className="glass-panel rounded-3xl border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/80 border-b border-slate-800 text-slate-400 uppercase font-mono text-[11px]">
              <tr>
                <th className="px-6 py-4">Title &amp; Category</th>
                <th className="px-6 py-4">Tech Stack</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {projects.map((project) => (
                <tr key={project.id} className="hover:bg-slate-900/40 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-white text-sm">{project.title}</div>
                    <div className="text-slate-400 font-mono text-[11px] flex items-center gap-2 mt-0.5">
                      <span>{project.category}</span>
                      {project.featured && (
                        <span className="text-amber-400 font-semibold flex items-center gap-0.5">
                          <Star className="w-3 h-3 fill-current" />
                          Featured
                        </span>
                      )}
                    </div>
                  </td>

                  <td className="px-6 py-4 text-slate-300 max-w-xs truncate">
                    {project.techStack}
                  </td>

                  <td className="px-6 py-4">
                    {project.published ? (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        Published
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-800 text-slate-400">
                        Draft
                      </span>
                    )}
                  </td>

                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => {
                          setEditingProject(project);
                          setIsCreating(false);
                        }}
                        className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-emerald-400 hover:bg-slate-700 transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleDelete(project.id)}
                        className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-rose-400 hover:bg-slate-700 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
