import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Navbar } from '@/components/public/Navbar';
import { Footer } from '@/components/public/Footer';
import { Sparkles, Clock, Eye, ArrowUpRight, Search } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Technical Blog | Rajat Purnanand Potdar',
  description: 'Technical articles on Java 21, Spring Boot 3, Microservices, Concurrency, and System Design.',
};

export default async function BlogArchivePage({
  searchParams,
}: {
  searchParams?: { q?: string; category?: string };
}) {
  const query = searchParams?.q || '';
  const category = searchParams?.category || 'All';

  const where: any = { published: true };
  if (category !== 'All') {
    where.category = category;
  }
  if (query) {
    where.OR = [
      { title: { contains: query } },
      { summary: { contains: query } },
      { tags: { contains: query } },
    ];
  }

  const [posts, profile] = await Promise.all([
    prisma.blogPost.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.profile.findFirst(),
  ]);

  const categories = ['All', 'Java & Spring', 'System Design', 'Career & Learning'];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar fullName={profile?.fullName} />

      <main className="flex-1 pt-32 pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold tracking-wider uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Articles &amp; Tutorials</span>
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
              Technical Blog &amp; Engineering Notes
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
              In-depth articles covering Java ecosystem performance, Spring Boot architecture patterns, and algorithmic problem solving.
            </p>
          </div>

          {/* Search and Categories Bar */}
          <div className="glass-panel p-4 sm:p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 mb-12 flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Category Pills */}
            <div className="flex items-center flex-wrap gap-2 w-full md:w-auto">
              {categories.map((cat) => (
                <Link
                  key={cat}
                  href={`/blog?category=${cat}${query ? `&q=${query}` : ''}`}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                    category === cat
                      ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/25'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {cat}
                </Link>
              ))}
            </div>

            {/* Search Input */}
            <form method="GET" action="/blog" className="relative w-full md:w-72">
              <input
                type="text"
                name="q"
                defaultValue={query}
                placeholder="Search articles..."
                className="w-full pl-9 pr-4 py-2 rounded-xl text-xs bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </form>
          </div>

          {/* Posts Grid */}
          {posts.length === 0 ? (
            <div className="text-center py-16 glass-panel rounded-3xl border border-slate-200 dark:border-slate-800">
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                No articles found matching your search criteria.
              </p>
              <Link href="/blog" className="text-xs font-semibold text-emerald-500 mt-2 inline-block">
                Clear Filters
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="glass-panel rounded-3xl border border-slate-200/80 dark:border-slate-800/80 hover:border-emerald-500/50 transition-all hover:shadow-glow flex flex-col justify-between overflow-hidden group"
                >
                  <div className="p-7">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        {post.category}
                      </span>

                      <div className="flex items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {post.readTime}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5" />
                          {post.views}
                        </span>
                      </div>
                    </div>

                    <Link href={`/blog/${post.slug}`}>
                      <h2 className="font-heading text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-500 transition-colors line-clamp-2 mb-3">
                        {post.title}
                      </h2>
                    </Link>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3 mb-6">
                      {post.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-200 dark:border-slate-800">
                      {post.tags.split(',').slice(0, 3).map((tag, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                        >
                          #{tag.trim()}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="px-7 py-4 bg-slate-50/50 dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {formatDate(post.createdAt)}
                    </span>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                    >
                      <span>Read Article</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer profile={profile} />
    </div>
  );
}
