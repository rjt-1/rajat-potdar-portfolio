import { prisma } from '@/lib/prisma';
import { Navbar } from '@/components/public/Navbar';
import { Hero } from '@/components/public/Hero';
import { About } from '@/components/public/About';
import { Skills } from '@/components/public/Skills';
import { ExperienceTimeline } from '@/components/public/ExperienceTimeline';
import { Services } from '@/components/public/Services';
import { Projects } from '@/components/public/Projects';
import { Testimonials } from '@/components/public/Testimonials';
import { Certifications } from '@/components/public/Certifications';
import { BlogSection } from '@/components/public/BlogSection';
import { Contact } from '@/components/public/Contact';
import { Footer } from '@/components/public/Footer';

export const revalidate = 60; // Revalidate every minute

export default async function HomePage() {
  // Fetch all dynamic data in parallel
  const [
    profile,
    skills,
    experiences,
    services,
    projects,
    testimonials,
    certifications,
    blogPosts,
    siteSettings,
  ] = await Promise.all([
    prisma.profile.findFirst(),
    prisma.skill.findMany({ orderBy: { orderIndex: 'asc' } }),
    prisma.experience.findMany({ orderBy: { orderIndex: 'asc' } }),
    prisma.service.findMany({ where: { active: true }, orderBy: { orderIndex: 'asc' } }),
    prisma.project.findMany({ where: { published: true }, orderBy: { orderIndex: 'asc' } }),
    prisma.testimonial.findMany({ where: { approved: true }, orderBy: { orderIndex: 'asc' } }),
    prisma.certification.findMany({ orderBy: { orderIndex: 'asc' } }),
    prisma.blogPost.findMany({ where: { published: true }, orderBy: { createdAt: 'desc' } }),
    prisma.siteSetting.findFirst(),
  ]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar fullName={profile?.fullName} />

      <main className="flex-1">
        <Hero profile={profile} />
        <About profile={profile} />
        <Skills skills={skills} />
        <ExperienceTimeline experiences={experiences} />
        <Services services={services} />
        <Projects projects={projects} />
        <Testimonials testimonials={testimonials} />
        <Certifications certifications={certifications} />
        <BlogSection posts={blogPosts} />
        <Contact profile={profile} />
      </main>

      <Footer profile={profile} />
    </div>
  );
}
