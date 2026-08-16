import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getBlogPostBySlug } from '@/actions/blogs';
import { prisma } from '@/lib/prisma';
import { Navbar } from '@/components/public/Navbar';
import { Footer } from '@/components/public/Footer';
import { ArrowLeft, Clock, Calendar, Eye, Sparkles, Share2 } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Metadata } from 'next';

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await prisma.blogPost.findUnique({
    where: { slug: params.slug },
  });

  if (!post) return { title: 'Article Not Found' };

  return {
    title: `${post.title} | Rajat Potdar Blog`,
    description: post.summary,
  };
}

export default async function BlogPostDetailPage({ params }: Props) {
  const [post, profile] = await Promise.all([
    getBlogPostBySlug(params.slug),
    prisma.profile.findFirst(),
  ]);

  if (!post) {
    notFound();
  }

  const tagsList = post.tags ? post.tags.split(',').map((t) => t.trim()) : [];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar fullName={profile?.fullName} />

      <main className="flex-1 pt-32 pb-24">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-emerald-500 mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </Link>

          {/* Article Header */}
          <header className="glass-panel p-8 sm:p-12 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 mb-10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                {post.category}
              </span>

              <div className="flex items-center gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(post.createdAt)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readTime}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" />
                  {post.views} views
                </span>
              </div>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-6">
              {post.title}
            </h1>

            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-medium mb-6">
              {post.summary}
            </p>

            {/* Author Byline */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 text-white font-bold text-sm flex items-center justify-center">
                  RP
                </div>
                <div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">
                    {profile?.fullName || 'Rajat Purnanand Potdar'}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Final-Year Student, MIT Chhatrapati Sambhajinagar
                  </div>
                </div>
              </div>

              {/* Tag Pills */}
              <div className="hidden sm:flex items-center gap-1.5">
                {tagsList.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </header>

          {/* Article Markdown Body */}
          <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 leading-relaxed">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {post.content}
            </ReactMarkdown>
          </div>
        </article>
      </main>

      <Footer profile={profile} />
    </div>
  );
}
