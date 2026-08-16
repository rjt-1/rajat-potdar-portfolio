import { notFound } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { Navbar } from '@/components/public/Navbar';
import { Footer } from '@/components/public/Footer';
import {
  ArrowLeft,
  Github,
  ExternalLink,
  Zap,
  Layers,
  CheckCircle2,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { formatDate } from '@/lib/utils';
import type { Metadata } from 'next';

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await prisma.project.findUnique({
    where: { slug: params.slug },
  });

  if (!project) return { title: 'Project Not Found' };

  return {
    title: `${project.title} | Case Study`,
    description: project.tagline || project.description.slice(0, 160),
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const [project, profile] = await Promise.all([
    prisma.project.findUnique({
      where: { slug: params.slug },
    }),
    prisma.profile.findFirst(),
  ]);

  if (!project) {
    notFound();
  }

  const techList = project.techStack ? project.techStack.split(',').map((t) => t.trim()) : [];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar fullName={profile?.fullName} />

      <main className="flex-1 pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Navigation */}
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-emerald-500 mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </Link>

          {/* Header Banner */}
          <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 mb-10">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                {project.category}
              </span>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                Published on {formatDate(project.createdAt)}
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
              {project.title}
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 font-medium mb-8">
              {project.tagline}
            </p>

            {project.metrics && (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-sm font-semibold mb-8">
                <Zap className="w-4 h-4" />
                <span>Impact Metric: {project.metrics}</span>
              </div>
            )}

            {/* Action Links */}
            <div className="flex flex-wrap gap-4 pt-6 border-t border-slate-200 dark:border-slate-800">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl font-semibold text-xs uppercase tracking-wider bg-slate-900 text-white hover:bg-slate-800 border border-slate-700 flex items-center gap-2 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>View Source Repository</span>
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl font-semibold text-xs uppercase tracking-wider bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-md shadow-emerald-600/20 flex items-center gap-2 transition-all"
                >
                  <span>Launch Live System</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Tech Stack Details */}
          <div className="glass-panel p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 mb-10">
            <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-500" />
              <span>Technology Stack &amp; Tools</span>
            </h2>

            <div className="flex flex-wrap gap-2">
              {techList.map((tech, i) => (
                <span
                  key={i}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Project Narrative Overview */}
          <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 mb-10 prose dark:prose-invert max-w-none">
            <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Project Overview &amp; Problem Statement
            </h2>
            <div className="text-slate-600 dark:text-slate-300 leading-relaxed space-y-4 whitespace-pre-line text-base">
              {project.description}
            </div>

            {/* Architecture breakdown if present */}
            {project.architecture && (
              <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800">
                <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-3">
                  System Architecture &amp; Engineering Decisions
                </h3>
                <div className="text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line text-sm sm:text-base">
                  {project.architecture}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer profile={profile} />
    </div>
  );
}
