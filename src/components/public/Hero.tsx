'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Code2,
  Cpu,
  Sparkles,
  GraduationCap,
  Copy,
  Check,
  Flame,
  Terminal as TerminalIcon,
} from 'lucide-react';
import { ProfileData } from '@/types';

interface HeroProps {
  profile: ProfileData | null;
}

export const Hero: React.FC<HeroProps> = ({ profile }) => {
  const [copied, setCopied] = useState(false);

  const javaSnippet = `@RestController
@RequestMapping("/api/v1/engineer")
public class RajatPotdarController {

    @Autowired
    private SystemArchitectureService architectureService;

    @GetMapping("/status")
    public ResponseEntity<DeveloperProfile> getProfile() {
        return ResponseEntity.ok(DeveloperProfile.builder()
            .name("Rajat Purnanand Potdar")
            .college("MIT, Chhatrapati Sambhajinagar")
            .status("Final-Year Engineering Student")
            .specialization("Java Backend & Full-Stack")
            .dsaSolved(380)
            .openFor("Full-Time Software Roles & Internships")
            .build());
    }
}`;

  const copyCode = () => {
    navigator.clipboard.writeText(javaSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="hero"
      className="relative min-h-[95vh] pt-32 pb-20 flex items-center justify-center overflow-hidden"
    >
      {/* Background Glowing Ambient Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-emerald-500/15 via-teal-500/10 to-amber-500/10 rounded-full blur-3xl -z-10 pointer-events-none animate-pulse-slow" />
      <div className="absolute top-1/3 -left-32 w-80 h-80 bg-emerald-600/10 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-10 -right-32 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />

      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline & Intro */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Status Pills */}
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold tracking-wide">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>{profile?.availableFor || 'Available for Software Roles'}</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 text-xs font-medium">
                <GraduationCap className="w-3.5 h-3.5 text-amber-500" />
                <span>Final-Year @ MIT Chhatrapati Sambhajinagar</span>
              </div>
            </div>

            {/* Main Greeting & Name */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] mb-5">
              Hi, I&apos;m{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 via-teal-500 to-amber-600 dark:from-emerald-400 dark:via-teal-300 dark:to-amber-400">
                {profile?.fullName || 'Rajat Purnanand Potdar'}
              </span>
            </h1>

            {/* Subtitle / Role */}
            <h2 className="text-xl sm:text-2xl font-medium text-slate-700 dark:text-slate-200 mb-5 flex items-center gap-2 flex-wrap">
              <span>Final-Year Student</span>
              <span className="text-emerald-500">|</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                Java Backend &amp; Full-Stack Developer
              </span>
            </h2>

            {/* Descriptive Pitch */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300/90 leading-relaxed mb-8 max-w-2xl">
              Engineering high-throughput backend services, resilient Spring Boot microservices,
              and seamless full-stack web applications. Grounded in strong computer science fundamentals,
              algorithmic problem-solving with{' '}
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                {profile?.dsaSolved || 380}+ DSA problems solved
              </span>
              , and continuous curiosity for distributed systems.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <a
                href="#projects"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-600/25 hover:shadow-glow transition-all flex items-center justify-center gap-2 group"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <Link
                href="/resume"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-sm border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 text-slate-800 dark:text-slate-100 hover:border-emerald-500/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4 text-emerald-500" />
                <span>View &amp; Download Resume</span>
              </Link>

              <a
                href="#contact"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4 text-slate-400" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links & Quick Badges */}
            <div className="flex items-center gap-4 pt-4 border-t border-slate-200 dark:border-slate-800/80 w-full">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Connect:
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={profile?.githubUrl || 'https://github.com/rajatpotdar'}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:text-emerald-500 hover:border-emerald-500/40 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={profile?.linkedinUrl || 'https://linkedin.com/in/rajatpotdar'}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:text-emerald-500 hover:border-emerald-500/40 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={profile?.leetcodeUrl || 'https://leetcode.com/rajatpotdar'}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode Profile"
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:text-amber-500 hover:border-amber-500/40 transition-colors flex items-center justify-center font-mono font-bold text-xs"
                >
                  <Flame className="w-4 h-4 text-amber-500" />
                </a>
                <a
                  href={`mailto:${profile?.email || 'rajatpotdar.dev@gmail.com'}`}
                  aria-label="Email Rajat"
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:text-emerald-500 hover:border-emerald-500/40 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Code Terminal & Tech Specs */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Terminal Window Frame */}
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 shadow-2xl overflow-hidden backdrop-blur-xl">
              {/* Terminal Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-900/80 border-b border-slate-800/80">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  <span className="ml-2 font-mono text-xs text-slate-400 flex items-center gap-1.5">
                    <TerminalIcon className="w-3.5 h-3.5 text-emerald-400" />
                    <span>RajatPotdarController.java</span>
                  </span>
                </div>

                <button
                  onClick={copyCode}
                  className="flex items-center gap-1 text-xs font-mono text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800/60 hover:bg-slate-800 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Code Snippet Body */}
              <div className="p-5 font-mono text-xs leading-relaxed text-slate-300 overflow-x-auto">
                <div className="text-amber-400">@RestController</div>
                <div className="text-amber-400">@RequestMapping(&quot;/api/v1/engineer&quot;)</div>
                <div className="text-slate-100 font-bold mt-1">
                  <span className="text-emerald-400">public class</span>{' '}
                  <span className="text-teal-300">RajatPotdarController</span> {'{'}
                </div>

                <div className="pl-4 mt-2">
                  <div className="text-amber-400">@Autowired</div>
                  <div className="text-slate-400">
                    <span className="text-emerald-400">private</span> ArchitectureService service;
                  </div>
                </div>

                <div className="pl-4 mt-3">
                  <div className="text-amber-400">@GetMapping(&quot;/status&quot;)</div>
                  <div>
                    <span className="text-emerald-400">public</span> ResponseEntity&lt;Profile&gt;{' '}
                    <span className="text-teal-300">getProfile</span>() {'{'}
                  </div>

                  <div className="pl-4 text-slate-400 my-1">
                    <span className="text-emerald-400">return</span> ResponseEntity.ok(Profile.builder()
                  </div>
                  <div className="pl-8 text-slate-300">
                    .name(<span className="text-amber-300">&quot;Rajat Purnanand Potdar&quot;</span>)
                  </div>
                  <div className="pl-8 text-slate-300">
                    .college(<span className="text-amber-300">&quot;MIT Chhatrapati Sambhajinagar&quot;</span>)
                  </div>
                  <div className="pl-8 text-slate-300">
                    .specialization(<span className="text-amber-300">&quot;Java Backend &amp; Full-Stack&quot;</span>)
                  </div>
                  <div className="pl-8 text-slate-300">
                    .dsaSolved(<span className="text-teal-400">380</span>)
                  </div>
                  <div className="pl-8 text-slate-300">
                    .openFor(<span className="text-emerald-300">&quot;Full-Time SDE Roles&quot;</span>)
                  </div>
                  <div className="pl-8 text-slate-400">.build());</div>
                  <div>{'}'}</div>
                </div>

                <div className="text-slate-100 mt-2">{'}'}</div>
              </div>

              {/* Terminal Footer Status Bar */}
              <div className="px-4 py-2 bg-slate-900 border-t border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-emerald-400">
                    <Sparkles className="w-3 h-3" /> Java 21 LTS
                  </span>
                  <span>Spring Boot 3.3</span>
                </div>
                <span className="text-slate-500">BUILD SUCCESS</span>
              </div>
            </div>

            {/* Floating Tech Badges around Terminal */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 -left-6 px-3.5 py-2 rounded-xl bg-slate-900/90 border border-emerald-500/40 shadow-xl backdrop-blur-md flex items-center gap-2 text-xs font-semibold text-white"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Spring Boot &amp; Microservices</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -top-6 -right-4 px-3.5 py-2 rounded-xl bg-slate-900/90 border border-amber-500/40 shadow-xl backdrop-blur-md flex items-center gap-2 text-xs font-semibold text-white"
            >
              <Code2 className="w-4 h-4 text-amber-400" />
              <span>380+ DSA Problems</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
