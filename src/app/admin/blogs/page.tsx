'use client';

import React, { useState, useEffect } from 'react';
import { getBlogPosts, createBlogPostAction, updateBlogPostAction, deleteBlogPostAction } from '@/actions/blogs';
import { BlogPostData } from '@/types';
import { BookOpen, Plus, Edit, Trash2, X, Eye, Sparkles } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';
import { formatDate } from '@/lib/utils';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function AdminBlogsPage() {
  const [posts, setPosts] = useState<BlogPostData[]>([]);
  const [editingPost, setEditingPost] = useState<BlogPostData | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [loading, setLoading] = useState(false);
  const [markdownPreview, setMarkdownPreview] = useState(false);
  const [currentContent, setCurrentContent] = useState('');
  const { showToast } = useToast();

  const fetchPosts = async () => {
    const data = await getBlogPosts();
    setPosts(data as any);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this article?')) return;
    const res = await deleteBlogPostAction(id);
    if (res.success) {
      showToast('Article deleted', 'success');
      fetchPosts();
    } else {
      showToast(res.error || 'Failed to delete article', 'error');
    }
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    let res;
    if (editingPost) {
      res = await updateBlogPostAction(editingPost.id, formData);
    } else {
      res = await createBlogPostAction(formData);
    }

    setLoading(false);

    if (res.success) {
      showToast(
        editingPost ? 'Article updated' : 'Article published successfully',
        'success'
      );
      setEditingPost(null);
      setIsCreating(false);
      fetchPosts();
    } else {
      showToast(res.error || 'Failed to save article', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-sky-400" />
            <span>Manage Technical Articles</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Write, edit, and publish technical guides on Java 21, Spring Boot 3, and Systems Design.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingPost(null);
            setCurrentContent('# New Article Title\n\nWrite your markdown content here...');
            setIsCreating(true);
          }}
          className="px-4 py-2.5 rounded-xl font-semibold text-xs uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white shadow-md flex items-center gap-2 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Write Article</span>
        </button>
      </div>

      {/* Blog Editor Modal/Panel */}
      {(isCreating || editingPost) && (
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="font-heading text-lg font-bold text-white">
              {editingPost ? `Edit: ${editingPost.title}` : 'Draft New Technical Article'}
            </h2>
            <button
              onClick={() => {
                setEditingPost(null);
                setIsCreating(false);
              }}
              className="p-1 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">Article Title</label>
                <input
                  type="text"
                  name="title"
                  required
                  defaultValue={editingPost?.title || ''}
                  placeholder="e.g. Mastering Spring Boot 3 Performance & Virtual Threads"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">URL Slug</label>
                <input
                  type="text"
                  name="slug"
                  defaultValue={editingPost?.slug || ''}
                  placeholder="e.g. mastering-spring-boot-3-performance"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">Category</label>
                <select
                  name="category"
                  defaultValue={editingPost?.category || 'Java & Spring'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                >
                  <option value="Java & Spring">Java &amp; Spring</option>
                  <option value="System Design">System Design</option>
                  <option value="Career & Learning">Career &amp; Learning</option>
                  <option value="Databases">Databases &amp; Caching</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">Read Time</label>
                <input
                  type="text"
                  name="readTime"
                  defaultValue={editingPost?.readTime || '6 min read'}
                  placeholder="e.g. 7 min read"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Tags (comma-separated)</label>
              <input
                type="text"
                name="tags"
                required
                defaultValue={editingPost?.tags || ''}
                placeholder="Java 21, Spring Boot, Virtual Threads, HikariCP, PostgreSQL"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Summary / Lead Paragraph</label>
              <textarea
                name="summary"
                rows={2}
                required
                defaultValue={editingPost?.summary || ''}
                placeholder="Brief summary explaining what readers will learn..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Content & Markdown Editor */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-mono text-slate-300">
                  Article Body (Full Markdown &amp; Code blocks supported)
                </label>
                <button
                  type="button"
                  onClick={() => setMarkdownPreview(!markdownPreview)}
                  className="text-xs text-emerald-400 hover:underline flex items-center gap-1 font-mono"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{markdownPreview ? 'Back to Editor' : 'Toggle Live Markdown Preview'}</span>
                </button>
              </div>

              {markdownPreview ? (
                <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-xs prose dark:prose-invert max-w-none min-h-[250px]">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {currentContent}
                  </ReactMarkdown>
                </div>
              ) : (
                <textarea
                  name="content"
                  rows={12}
                  required
                  defaultValue={editingPost?.content || currentContent}
                  onChange={(e) => setCurrentContent(e.target.value)}
                  placeholder="### Section 1&#10;&#10;Explain the concepts here..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono leading-relaxed focus:outline-none focus:border-emerald-500 resize-y"
                />
              )}
            </div>

            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  name="published"
                  value="true"
                  defaultChecked={editingPost?.published ?? true}
                  className="rounded bg-slate-900 border-slate-800 text-emerald-500"
                />
                <span>Published (Immediately Live)</span>
              </label>

              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2.5 rounded-xl font-semibold text-xs uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white shadow-md cursor-pointer"
                >
                  {loading ? 'Saving...' : editingPost ? 'Update Article' : 'Publish Article'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingPost(null);
                    setIsCreating(false);
                  }}
                  className="px-4 py-2.5 rounded-xl text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Articles Table */}
      <div className="glass-panel rounded-3xl border border-slate-800 overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-900/80 border-b border-slate-800 text-slate-400 uppercase font-mono text-[11px]">
            <tr>
              <th className="px-6 py-4">Title &amp; Category</th>
              <th className="px-6 py-4">Read Time / Views</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {posts.map((post) => (
              <tr key={post.id} className="hover:bg-slate-900/40 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-bold text-white text-sm">{post.title}</div>
                  <span className="text-slate-400 font-mono text-[11px]">{post.category}</span>
                </td>

                <td className="px-6 py-4 text-slate-400 font-mono text-xs">
                  {post.readTime} • {post.views} views
                </td>

                <td className="px-6 py-4 text-slate-400 font-mono text-xs">
                  {formatDate(post.createdAt)}
                </td>

                <td className="px-6 py-4">
                  {post.published ? (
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
                        setEditingPost(post);
                        setCurrentContent(post.content);
                        setIsCreating(false);
                      }}
                      className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-emerald-400"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(post.id)}
                      className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-rose-400"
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
  );
}
