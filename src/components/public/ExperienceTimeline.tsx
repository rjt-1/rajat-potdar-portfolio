'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Award, Calendar, MapPin, Sparkles } from 'lucide-react';
import { ExperienceData } from '@/types';

interface ExperienceTimelineProps {
  experiences: ExperienceData[];
}

export const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({ experiences = [] }) => {
  const [filter, setFilter] = useState<'ALL' | 'EDUCATION' | 'EXPERIENCE'>('ALL');

  const filtered =
    filter === 'ALL'
      ? experiences
      : filter === 'EDUCATION'
      ? experiences.filter((e) => e.type === 'EDUCATION')
      : experiences.filter((e) => e.type === 'EXPERIENCE' || e.type === 'TRAINING');

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Academic &amp; Professional Journey</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
            Education &amp; Experience
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
            My engineering timeline at MIT, internship milestones, and continuous technical training.
          </p>
        </div>

        {/* Filter Switcher */}
        <div className="flex items-center justify-center gap-3 mb-14">
          <button
            onClick={() => setFilter('ALL')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              filter === 'ALL'
                ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/25'
                : 'border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300'
            }`}
          >
            All Milestones
          </button>
          <button
            onClick={() => setFilter('EDUCATION')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              filter === 'EDUCATION'
                ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/25'
                : 'border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300'
            }`}
          >
            Education (MIT)
          </button>
          <button
            onClick={() => setFilter('EXPERIENCE')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              filter === 'EXPERIENCE'
                ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/25'
                : 'border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300'
            }`}
          >
            Internships &amp; Training
          </button>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-emerald-500/30 dark:border-emerald-500/20 space-y-12">
          {filtered.map((item, index) => {
            const isEdu = item.type === 'EDUCATION';
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group"
              >
                {/* Glowing Circuit Node */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-slate-900 border-2 border-emerald-500 flex items-center justify-center shadow-glow group-hover:scale-125 transition-transform">
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>

                {/* Timeline Card */}
                <div className="glass-panel p-6 sm:p-7 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 hover:border-emerald-500/40 transition-all hover:shadow-glow">
                  {/* Top Meta info */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                          isEdu
                            ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                            : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                        }`}
                      >
                        {isEdu ? <GraduationCap className="w-3.5 h-3.5" /> : <Briefcase className="w-3.5 h-3.5" />}
                        <span>{item.type}</span>
                      </span>

                      {item.current && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500 text-white font-bold animate-pulse">
                          Current Focus
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>
                        {item.startDate} — {item.endDate}
                      </span>
                    </div>
                  </div>

                  {/* Title & Organization */}
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-1">
                    {item.title}
                  </h3>
                  <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mb-3 flex items-center gap-1.5 flex-wrap">
                    <span>{item.organization}</span>
                    {item.location && (
                      <>
                        <span className="text-slate-400">•</span>
                        <span className="text-slate-500 dark:text-slate-400 text-xs font-normal flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {item.location}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4 whitespace-pre-line">
                    {item.description}
                  </p>

                  {/* Technologies Pill List */}
                  {item.technologies && (
                    <div className="pt-3 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap gap-1.5">
                      {item.technologies.split(',').map((tech, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/50"
                        >
                          {tech.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
