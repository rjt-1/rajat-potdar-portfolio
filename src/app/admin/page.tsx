import React from 'react';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import {
  FolderGit2,
  BookOpen,
  Mail,
  Code2,
  Sparkles,
  ArrowUpRight,
  User,
  Award,
  Layers,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default async function AdminDashboardPage() {
  const [
    projectCount,
    blogCount,
    unreadMessageCount,
    skillCount,
    certCount,
    testimonialCount,
    recentMessages,
    recentProjects,
  ] = await Promise.all([
    prisma.project.count(),
    prisma.blogPost.count(),
    prisma.contactMessage.count({ where: { read: false, archived: false } }),
    prisma.skill.count(),
    prisma.certification.count(),
    prisma.testimonial.count(),
    prisma.contactMessage.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.project.findMany({
      take: 4,
      orderBy: { orderIndex: 'asc' },
    }),
  ]);

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="glass-panel p-8 rounded-3xl border border-slate-800 relative overflow-hidden bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Owner Administration Hub</span>
          </div>
          <h1 className="font-heading text-3xl font-extrabold text-white tracking-tight">
            Welcome back, Rajat Potdar
          </h1>
          <p className="text-sm text-slate-400 mt-2 leading-relaxed">
            Manage your personal portfolio database, showcase projects, technical articles, MIT timeline milestones, and contact inquiries seamlessly.
          </p>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="glass-panel p-6 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-mono text-slate-400">Total Projects</span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <FolderGit2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white">{projectCount}</div>
          <div className="text-xs text-amber-400 mt-2">Active in portfolio</div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-mono text-slate-400">Technical Articles</span>
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white">{blogCount}</div>
          <div className="text-xs text-sky-400 mt-2">Published posts</div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-mono text-slate-400">Unread Inquiries</span>
            <div className="w-8 h-8 rounded-lg bg-rose-500/10 text-rose-400 flex items-center justify-center">
              <Mail className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white">{unreadMessageCount}</div>
          <div className="text-xs text-rose-400 mt-2">Requires attention</div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-mono text-slate-400">Documented Skills</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Code2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white">{skillCount}</div>
          <div className="text-xs text-emerald-400 mt-2">Across 4 categories</div>
        </div>
      </div>

      {/* Quick Action Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Link
          href="/admin/projects"
          className="p-4 rounded-2xl border border-slate-800 bg-slate-900/60 hover:bg-slate-800 hover:border-emerald-500/40 text-center transition-all group"
        >
          <FolderGit2 className="w-5 h-5 text-amber-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
          <span className="text-xs font-bold text-slate-200">Add New Project</span>
        </Link>

        <Link
          href="/admin/blogs"
          className="p-4 rounded-2xl border border-slate-800 bg-slate-900/60 hover:bg-slate-800 hover:border-emerald-500/40 text-center transition-all group"
        >
          <BookOpen className="w-5 h-5 text-sky-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
          <span className="text-xs font-bold text-slate-200">Write Blog Post</span>
        </Link>

        <Link
          href="/admin/profile"
          className="p-4 rounded-2xl border border-slate-800 bg-slate-900/60 hover:bg-slate-800 hover:border-emerald-500/40 text-center transition-all group"
        >
          <User className="w-5 h-5 text-teal-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
          <span className="text-xs font-bold text-slate-200">Update Profile / Bio</span>
        </Link>

        <Link
          href="/admin/messages"
          className="p-4 rounded-2xl border border-slate-800 bg-slate-900/60 hover:bg-slate-800 hover:border-emerald-500/40 text-center transition-all group"
        >
          <Mail className="w-5 h-5 text-rose-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
          <span className="text-xs font-bold text-slate-200">Open Message Inbox</span>
        </Link>
      </div>

      {/* Two Column Section: Recent Messages & Featured Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Inquiries */}
        <div className="lg:col-span-6 glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-lg font-bold text-white flex items-center gap-2">
                <Mail className="w-4 h-4 text-rose-400" />
                <span>Recent Contact Inquiries</span>
              </h2>
              <Link href="/admin/messages" className="text-xs text-emerald-400 hover:underline">
                View All
              </Link>
            </div>

            {recentMessages.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-500">No messages received yet.</div>
            ) : (
              <div className="space-y-3">
                {recentMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-3.5 rounded-xl border ${
                      !msg.read
                        ? 'bg-slate-900/90 border-rose-500/40'
                        : 'bg-slate-900/40 border-slate-800/80'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-bold text-xs text-white">{msg.name}</span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {formatDate(msg.createdAt)}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-emerald-400 mb-1">{msg.subject}</div>
                    <p className="text-xs text-slate-400 line-clamp-2">{msg.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Current Projects Overview */}
        <div className="lg:col-span-6 glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-lg font-bold text-white flex items-center gap-2">
                <FolderGit2 className="w-4 h-4 text-amber-400" />
                <span>Showcase Projects</span>
              </h2>
              <Link href="/admin/projects" className="text-xs text-emerald-400 hover:underline">
                Manage
              </Link>
            </div>

            <div className="space-y-3">
              {recentProjects.map((p) => (
                <div
                  key={p.id}
                  className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/40 flex items-center justify-between"
                >
                  <div>
                    <div className="font-bold text-xs text-white">{p.title}</div>
                    <div className="text-[11px] font-mono text-slate-400">{p.category}</div>
                  </div>

                  <Link
                    href={`/projects/${p.slug}`}
                    target="_blank"
                    className="p-2 text-slate-400 hover:text-emerald-400"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
