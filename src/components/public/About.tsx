'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Layers,
  Code,
  Flame,
  CheckCircle2,
  MapPin,
  Sparkles,
  BookOpen,
  Server,
  Zap,
} from 'lucide-react';
import { ProfileData } from '@/types';

interface AboutProps {
  profile: ProfileData | null;
}

export const About: React.FC<AboutProps> = ({ profile }) => {
  const highlights = [
    {
      icon: GraduationCap,
      title: 'MIT Engineering Student',
      description: 'Final-year Computer Science & Engineering candidate at Maharashtra Institute of Technology, Chhatrapati Sambhajinagar.',
    },
    {
      icon: Server,
      title: 'Java Backend Specialist',
      description: 'Extensive hands-on experience in Spring Boot 3, Hibernate JPA, REST microservices, and database tuning.',
    },
    {
      icon: Flame,
      title: 'Algorithmic Problem Solver',
      description: '380+ Data Structures & Algorithms challenges solved across LeetCode, HackerRank, and competitive platforms.',
    },
    {
      icon: Zap,
      title: 'Clean Architecture Focus',
      description: 'Passionate about SOLID principles, ACID compliance, resilient circuit breakers, and containerized deployments.',
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About Rajat Potdar</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
            Engineering High-Impact Systems with{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-300">
              Java &amp; Modern Web Tech
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-3xl">
            A look into my academic foundation at MIT, technical philosophy, and dedication to building scalable software.
          </p>
        </div>

        {/* Main Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Narrative Bio & Highlights */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="glass-panel p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 relative">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400 mb-3">
                <MapPin className="w-4 h-4" />
                <span>{profile?.location || 'Chhatrapati Sambhajinagar, Maharashtra, India'}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Final-Year Engineer Preparing for Enterprise Impact
              </h3>

              <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>
                  I am currently in my final year of Bachelor of Technology in Computer Science &amp;
                  Engineering at{' '}
                  <span className="font-semibold text-slate-900 dark:text-white">
                    MIT (Maharashtra Institute of Technology, Chhatrapati Sambhajinagar)
                  </span>
                  . My engineering journey has been driven by a fascination with the mechanics of large-scale
                  backend architectures and distributed systems.
                </p>
                <p>
                  While many begin with frontend design, my passion gravitated toward the robust ecosystem of{' '}
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    Java, Spring Boot, and relational databases
                  </span>
                  . I love solving concurrency challenges, eliminating JPA N+1 query bottlenecks, and crafting
                  resilient REST microservices that deliver lightning-fast response times.
                </p>
                <p>
                  Beyond backend internals, I build end-to-end full-stack applications with React, Next.js,
                  and Tailwind CSS to deliver seamless user experiences from database row to client UI.
                </p>
              </div>

              {/* Key Bullet Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
                    Core Java &amp; Advanced Multithreading
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
                    Spring Boot 3 &amp; Spring Cloud Microservices
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
                    PostgreSQL / MySQL &amp; Redis Caching
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
                    Dockerized Full-Stack Web Development
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Metric Counter Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Stat Card 1 */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 hover:border-emerald-500/40 transition-all hover:shadow-glow group">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Flame className="w-6 h-6" />
              </div>
              <div className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
                {profile?.dsaSolved || 380}+
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
                DSA Problems Solved
              </div>
              <div className="text-xs text-emerald-600 dark:text-emerald-400 mt-2 font-mono">
                LeetCode &amp; HackerRank Gold
              </div>
            </div>

            {/* Stat Card 2 */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 hover:border-amber-500/40 transition-all hover:shadow-glow-amber group">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Layers className="w-6 h-6" />
              </div>
              <div className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
                {profile?.projectsDone || 18}+
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
                Full-Stack &amp; API Projects
              </div>
              <div className="text-xs text-amber-600 dark:text-amber-400 mt-2 font-mono">
                Production-grade repos
              </div>
            </div>

            {/* Stat Card 3 */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 hover:border-teal-500/40 transition-all hover:shadow-glow group">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                MIT 2027
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
                Final-Year B.Tech CSE
              </div>
              <div className="text-xs text-teal-600 dark:text-teal-400 mt-2 font-mono">
                Chhatrapati Sambhajinagar
              </div>
            </div>

            {/* Stat Card 4 */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 hover:border-cyan-500/40 transition-all hover:shadow-glow-cyan group">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6" />
              </div>
              <div className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                100%
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
                Commitment to Quality
              </div>
              <div className="text-xs text-cyan-600 dark:text-cyan-400 mt-2 font-mono">
                Ready for SDE Roles
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="glass-panel p-6 rounded-2xl border border-slate-200/70 dark:border-slate-800/70 hover:border-emerald-500/30 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-emerald-500 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base mb-1.5">{item.title}</h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
