'use server';

import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';
import { slugify } from '@/lib/utils';
import { revalidatePath } from 'next/cache';

export async function getProjects(options?: { publishedOnly?: boolean; featuredOnly?: boolean; category?: string }) {
  const where: any = {};
  if (options?.publishedOnly) where.published = true;
  if (options?.featuredOnly) where.featured = true;
  if (options?.category && options.category !== 'All') where.category = options.category;

  return await prisma.project.findMany({
    where,
    orderBy: { orderIndex: 'asc' },
  });
}

export async function getProjectBySlug(slug: string) {
  return await prisma.project.findUnique({
    where: { slug },
  });
}

export async function createProjectAction(formData: FormData) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    const title = formData.get('title') as string;
    const rawSlug = formData.get('slug') as string;
    const slug = rawSlug ? slugify(rawSlug) : slugify(title);
    const tagline = formData.get('tagline') as string;
    const description = formData.get('description') as string;
    const architecture = formData.get('architecture') as string;
    const category = formData.get('category') as string;
    const imageUrl = (formData.get('imageUrl') as string) || '/assets/projects/default.jpg';
    const techStack = formData.get('techStack') as string;
    const githubUrl = formData.get('githubUrl') as string;
    const liveUrl = formData.get('liveUrl') as string;
    const metrics = formData.get('metrics') as string;
    const featured = formData.get('featured') === 'true';
    const published = formData.get('published') !== 'false';
    const orderIndex = parseInt((formData.get('orderIndex') as string) || '0', 10);

    const project = await prisma.project.create({
      data: {
        title,
        slug,
        tagline,
        description,
        architecture,
        category,
        imageUrl,
        techStack,
        githubUrl,
        liveUrl,
        metrics,
        featured,
        published,
        orderIndex,
      },
    });

    revalidatePath('/');
    revalidatePath('/projects');
    revalidatePath('/admin/projects');
    revalidatePath('/admin');

    return { success: true, project };
  } catch (error: any) {
    console.error('Create project error:', error);
    return { success: false, error: error.message || 'Failed to create project' };
  }
}

export async function updateProjectAction(id: string, formData: FormData) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    const title = formData.get('title') as string;
    const rawSlug = formData.get('slug') as string;
    const slug = rawSlug ? slugify(rawSlug) : slugify(title);
    const tagline = formData.get('tagline') as string;
    const description = formData.get('description') as string;
    const architecture = formData.get('architecture') as string;
    const category = formData.get('category') as string;
    const imageUrl = formData.get('imageUrl') as string;
    const techStack = formData.get('techStack') as string;
    const githubUrl = formData.get('githubUrl') as string;
    const liveUrl = formData.get('liveUrl') as string;
    const metrics = formData.get('metrics') as string;
    const featured = formData.get('featured') === 'true';
    const published = formData.get('published') !== 'false';
    const orderIndex = parseInt((formData.get('orderIndex') as string) || '0', 10);

    const project = await prisma.project.update({
      where: { id },
      data: {
        title,
        slug,
        tagline,
        description,
        architecture,
        category,
        imageUrl,
        techStack,
        githubUrl,
        liveUrl,
        metrics,
        featured,
        published,
        orderIndex,
      },
    });

    revalidatePath('/');
    revalidatePath(`/projects/${slug}`);
    revalidatePath('/admin/projects');
    revalidatePath('/admin');

    return { success: true, project };
  } catch (error: any) {
    console.error('Update project error:', error);
    return { success: false, error: error.message || 'Failed to update project' };
  }
}

export async function deleteProjectAction(id: string) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    await prisma.project.delete({ where: { id } });

    revalidatePath('/');
    revalidatePath('/projects');
    revalidatePath('/admin/projects');
    revalidatePath('/admin');

    return { success: true };
  } catch (error: any) {
    console.error('Delete project error:', error);
    return { success: false, error: error.message || 'Failed to delete project' };
  }
}
