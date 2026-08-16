'use client';

import React from 'react';
import Link from 'next/link';
import { Terminal, ArrowUp, Github, Linkedin, Mail, Heart, Shield } from 'lucide-react';
import { ProfileData } from '@/types';

interface FooterProps {
  profile: ProfileData | null;
}

export const Footer: React.FC<FooterProps> = ({ profile }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white/50 dark:bg-slate-950/80 backdrop-blur-md pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-200 dark:border-slate-800/80">
          {/* Brand Col */}
          <div className="md:col-span-5 flex flex-col items-start">
            <Link href="#hero" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
                <Terminal className="w-4 h-4" />
              </div>
              <span className="font-heading font-extrabold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-300">
                {profile?.fullName || 'Rajat Purnanand Potdar'}
              </span>
            </Link>

            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed mb-6">
              Final-Year Engineering Student at MIT (Maharashtra Institute of Technology, Chhatrapati Sambhajinagar).
              Specialized in high-performance Java backend architecture, Spring Boot microservices, and modern web applications.
            </p>

            <div className="flex items-center gap-3">
              <a
                href={profile?.githubUrl || 'https://github.com/rajatpotdar'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-emerald-500 hover:border-emerald-500/40 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profile?.linkedinUrl || 'https://linkedin.com/in/rajatpotdar'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-emerald-500 hover:border-emerald-500/40 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profile?.email || 'rajatpotdar.dev@gmail.com'}`}
                aria-label="Email"
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-emerald-500 hover:border-emerald-500/40 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a href="#about" className="hover:text-emerald-500 transition-colors">
                  About Rajat
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-emerald-500 transition-colors">
                  Skills &amp; Technologies
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-emerald-500 transition-colors">
                  MIT &amp; Career Timeline
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-emerald-500 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-emerald-500 transition-colors">
                  Featured Projects
                </a>
              </li>
              <li>
                <a href="#blog" className="hover:text-emerald-500 transition-colors">
                  Technical Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Resources & Portal */}
          <div className="md:col-span-4">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Resources &amp; Portals
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400 mb-6">
              <li>
                <Link href="/resume" className="hover:text-emerald-500 transition-colors">
                  Interactive Resume &amp; PDF
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-emerald-500 transition-colors">
                  All Technical Articles
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-emerald-500 transition-colors flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Admin Owner Portal</span>
                </Link>
              </li>
            </ul>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-emerald-500/40 hover:text-emerald-500 transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div>
            © {new Date().getFullYear()} Rajat Purnanand Potdar. All rights reserved. MIT, Chhatrapati Sambhajinagar.
          </div>
          <div className="flex items-center gap-1">
            <span>Built with Next.js, TypeScript, Tailwind CSS &amp; Prisma</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
