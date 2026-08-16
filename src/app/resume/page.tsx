import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Navbar } from '@/components/public/Navbar';
import { Footer } from '@/components/public/Footer';
import { Download, ArrowLeft, Mail, Phone, MapPin, Github, Linkedin, Printer } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Resume | Rajat Purnanand Potdar',
  description: 'Official Curriculum Vitae and Professional Resume of Rajat Purnanand Potdar.',
};

export default async function ResumePage() {
  const [profile, skills, experiences, projects, certs] = await Promise.all([
    prisma.profile.findFirst(),
    prisma.skill.findMany({ orderBy: { orderIndex: 'asc' } }),
    prisma.experience.findMany({ orderBy: { orderIndex: 'asc' } }),
    prisma.project.findMany({ where: { published: true }, orderBy: { orderIndex: 'asc' } }),
    prisma.certification.findMany({ orderBy: { orderIndex: 'asc' } }),
  ]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar fullName={profile?.fullName} />

      <main className="flex-1 pt-32 pb-24 print:pt-0 print:pb-0">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Action Bar (Hidden on print) */}
          <div className="flex items-center justify-between mb-8 print:hidden">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-emerald-500 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </Link>

            <div className="flex items-center gap-3">
              <a
                href={profile?.resumeUrl || '/resume.pdf'}
                download
                className="px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-2 shadow-sm transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Printable Resume Sheet */}
          <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 print:border-none print:shadow-none print:p-0 print:bg-white print:text-black">
            {/* Header */}
            <div className="border-b border-slate-200 dark:border-slate-800 print:border-slate-300 pb-8 mb-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white print:text-black tracking-tight mb-1">
                  {profile?.fullName || 'Rajat Purnanand Potdar'}
                </h1>
                <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 print:text-slate-800">
                  {profile?.tagline || 'Final-Year Student | Java Backend & Full-Stack Developer'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 print:text-slate-600 mt-1">
                  {profile?.college || 'MIT – Maharashtra Institute of Technology, Chhatrapati Sambhajinagar'}
                </p>
              </div>

              <div className="flex flex-col sm:items-end gap-1.5 text-xs text-slate-600 dark:text-slate-300 print:text-black">
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-emerald-500" />
                  {profile?.email || 'rajatpotdar.dev@gmail.com'}
                </span>
                {profile?.phone && (
                  <span className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-emerald-500" />
                    {profile.phone}
                  </span>
                )}
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                  {profile?.location || 'Chhatrapati Sambhajinagar, Maharashtra'}
                </span>
                <div className="flex items-center gap-3 mt-1">
                  {profile?.githubUrl && (
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-500 hover:underline"
                    >
                      github.com/rajatpotdar
                    </a>
                  )}
                  {profile?.linkedinUrl && (
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-500 hover:underline"
                    >
                      linkedin.com/in/rajatpotdar
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="mb-8">
              <h2 className="font-heading text-base font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 print:text-black mb-2">
                Professional Summary
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 print:text-black leading-relaxed">
                {profile?.bio}
              </p>
            </div>

            {/* Education */}
            <div className="mb-8">
              <h2 className="font-heading text-base font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 print:text-black mb-3">
                Education
              </h2>
              <div className="space-y-4">
                {experiences
                  .filter((e) => e.type === 'EDUCATION')
                  .map((edu) => (
                    <div key={edu.id}>
                      <div className="flex justify-between items-baseline">
                        <h3 className="font-bold text-sm text-slate-900 dark:text-white print:text-black">
                          {edu.title}
                        </h3>
                        <span className="text-xs font-mono text-slate-500 print:text-slate-700">
                          {edu.startDate} — {edu.endDate}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 print:text-slate-800">
                        {edu.organization} {edu.location ? `• ${edu.location}` : ''}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 print:text-black mt-1">
                        {edu.description}
                      </p>
                    </div>
                  ))}
              </div>
            </div>

            {/* Experience & Internships */}
            <div className="mb-8">
              <h2 className="font-heading text-base font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 print:text-black mb-3">
                Experience &amp; Internships
              </h2>
              <div className="space-y-4">
                {experiences
                  .filter((e) => e.type !== 'EDUCATION')
                  .map((exp) => (
                    <div key={exp.id}>
                      <div className="flex justify-between items-baseline">
                        <h3 className="font-bold text-sm text-slate-900 dark:text-white print:text-black">
                          {exp.title}
                        </h3>
                        <span className="text-xs font-mono text-slate-500 print:text-slate-700">
                          {exp.startDate} — {exp.endDate}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 print:text-slate-800">
                        {exp.organization} {exp.location ? `• ${exp.location}` : ''}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 print:text-black mt-1">
                        {exp.description}
                      </p>
                    </div>
                  ))}
              </div>
            </div>

            {/* Technical Skills */}
            <div className="mb-8">
              <h2 className="font-heading text-base font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 print:text-black mb-3">
                Technical Skills
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white print:text-black">Backend: </span>
                  <span className="text-slate-600 dark:text-slate-300 print:text-black">
                    Java (Core &amp; Advanced), Spring Boot 3, Spring Security, Hibernate JPA, Microservices, REST APIs, Kafka, Redis
                  </span>
                </div>
                <div>
                  <span className="font-bold text-slate-900 dark:text-white print:text-black">Databases &amp; Cloud: </span>
                  <span className="text-slate-600 dark:text-slate-300 print:text-black">
                    PostgreSQL, MySQL, Docker, Maven, Gradle, Git/GitHub, Linux
                  </span>
                </div>
                <div>
                  <span className="font-bold text-slate-900 dark:text-white print:text-black">Frontend: </span>
                  <span className="text-slate-600 dark:text-slate-300 print:text-black">
                    React.js, Next.js, JavaScript (ES6+), TypeScript, Tailwind CSS, HTML5/CSS3
                  </span>
                </div>
                <div>
                  <span className="font-bold text-slate-900 dark:text-white print:text-black">Core CS: </span>
                  <span className="text-slate-600 dark:text-slate-300 print:text-black">
                    Data Structures &amp; Algorithms (380+ Solved), OOP, DBMS, OS, Computer Networks
                  </span>
                </div>
              </div>
            </div>

            {/* Key Projects */}
            <div className="mb-8">
              <h2 className="font-heading text-base font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 print:text-black mb-3">
                Featured Projects
              </h2>
              <div className="space-y-3">
                {projects.slice(0, 4).map((p) => (
                  <div key={p.id}>
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white print:text-black">
                        {p.title}
                      </h3>
                      <span className="text-[11px] font-mono text-slate-500">
                        {p.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 print:text-black mt-0.5">
                      {p.tagline}
                    </p>
                    <p className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 print:text-slate-700 mt-0.5">
                      Tech: {p.techStack}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h2 className="font-heading text-base font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 print:text-black mb-3">
                Certifications &amp; Honors
              </h2>
              <ul className="list-disc list-inside space-y-1 text-xs text-slate-600 dark:text-slate-300 print:text-black">
                {certs.map((c) => (
                  <li key={c.id}>
                    <span className="font-semibold text-slate-900 dark:text-white print:text-black">{c.title}</span> — {c.issuer} ({c.issueDate})
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>

      <Footer profile={profile} />
    </div>
  );
}
