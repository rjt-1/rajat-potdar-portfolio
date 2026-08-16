import { prisma } from './src/lib/prisma';

async function test() {
  const profile = await prisma.profile.findFirst();
  const projects = await prisma.project.count();
  const skills = await prisma.skill.count();
  const blogPosts = await prisma.blogPost.count();
  const messages = await prisma.contactMessage.count();
  const admin = await prisma.adminUser.findFirst();

  console.log('--- DATABASE HEALTH CHECK ---');
  console.log('Profile Name:', profile?.fullName);
  console.log('College:', profile?.college);
  console.log('Specialization:', profile?.tagline);
  console.log('Showcase Projects in DB:', projects);
  console.log('Skills in DB:', skills);
  console.log('Blog Posts in DB:', blogPosts);
  console.log('Contact Messages in DB:', messages);
  console.log('Admin Email:', admin?.email);
  console.log('--- ALL SYSTEMS OPERATIONAL ---');
}

test()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
