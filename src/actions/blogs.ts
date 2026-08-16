'use server';

import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';
import { slugify } from '@/lib/utils';
import { revalidatePath } from 'next/cache';

export async function getBlogPosts(options?: { publishedOnly?: boolean; category?: string; search?: string }) {
  const where: any = {};
  if (options?.publishedOnly) where.published = true;
  if (options?.category && options.category !== 'All') where.category = options.category;
  if (options?.search) {
    where.OR = [
      { title: { contains: options.search } },
      { summary: { contains: options.search } },
      { tags: { contains: options.search } },
    ];
  }

  return await prisma.blogPost.findMany({
    where,
    orderBy: { createdAt: 'desc' },
  });
}

export async function getBlogPostBySlug(slug: string) {
  const post = await prisma.blogPost.findUnique({
    where: { slug },
  });

  if (post && post.published) {
    // Increment view count asynchronously
    await prisma.blogPost.update({
      where: { id: post.id },
      data: { views: { increment: 1 } },
    }).catch(() => {});
  }

  return post;
}

export async function createBlogPostAction(formData: FormData) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    const title = formData.get('title') as string;
    const rawSlug = formData.get('slug') as string;
    const slug = rawSlug ? slugify(rawSlug) : slugify(title);
    const summary = formData.get('summary') as string;
    const content = formData.get('content') as string;
    const category = formData.get('category') as string;
    const tags = formData.get('tags') as string;
    const readTime = (formData.get('readTime') as string) || '5 min read';
    const coverImage = formData.get('coverImage') as string;
    const published = formData.get('published') === 'true';

    const post = await prisma.blogPost.create({
      data: {
        title,
        slug,
        summary,
        content,
        category,
        tags,
        readTime,
        coverImage,
        published,
      },
    });

    revalidatePath('/');
    revalidatePath('/blog');
    revalidatePath('/admin/blogs');
    return { success: true, post };
  } catch (error: any) {
    console.error('Create blog post error:', error);
    return { success: false, error: error.message || 'Failed to create blog post' };
  }
}

export async function updateBlogPostAction(id: string, formData: FormData) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    const title = formData.get('title') as string;
    const rawSlug = formData.get('slug') as string;
    const slug = rawSlug ? slugify(rawSlug) : slugify(title);
    const summary = formData.get('summary') as string;
    const content = formData.get('content') as string;
    const category = formData.get('category') as string;
    const tags = formData.get('tags') as string;
    const readTime = (formData.get('readTime') as string) || '5 min read';
    const coverImage = formData.get('coverImage') as string;
    const published = formData.get('published') === 'true';

    const post = await prisma.blogPost.update({
      where: { id },
      data: {
        title,
        slug,
        summary,
        content,
        category,
        tags,
        readTime,
        coverImage,
        published,
      },
    });

    revalidatePath('/');
    revalidatePath('/blog');
    revalidatePath(`/blog/${slug}`);
    revalidatePath('/admin/blogs');
    return { success: true, post };
  } catch (error: any) {
    console.error('Update blog post error:', error);
    return { success: false, error: error.message || 'Failed to update blog post' };
  }
}

export async function deleteBlogPostAction(id: string) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    await prisma.blogPost.delete({ where: { id } });

    revalidatePath('/');
    revalidatePath('/blog');
    revalidatePath('/admin/blogs');
    return { success: true };
  } catch (error: any) {
    console.error('Delete blog post error:', error);
    return { success: false, error: error.message || 'Failed to delete blog post' };
  }
}
