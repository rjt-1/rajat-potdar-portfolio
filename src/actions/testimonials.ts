'use server';

import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function getTestimonials(approvedOnly = true) {
  return await prisma.testimonial.findMany({
    where: approvedOnly ? { approved: true } : {},
    orderBy: { orderIndex: 'asc' },
  });
}

export async function createTestimonialAction(formData: FormData) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    const name = formData.get('name') as string;
    const role = formData.get('role') as string;
    const organization = formData.get('organization') as string;
    const content = formData.get('content') as string;
    const avatarUrl = formData.get('avatarUrl') as string;
    const rating = parseInt((formData.get('rating') as string) || '5', 10);
    const approved = formData.get('approved') !== 'false';
    const orderIndex = parseInt((formData.get('orderIndex') as string) || '0', 10);

    const testimonial = await prisma.testimonial.create({
      data: {
        name,
        role,
        organization,
        content,
        avatarUrl,
        rating,
        approved,
        orderIndex,
      },
    });

    revalidatePath('/');
    revalidatePath('/admin/testimonials');
    return { success: true, testimonial };
  } catch (error: any) {
    console.error('Create testimonial error:', error);
    return { success: false, error: error.message || 'Failed to create testimonial' };
  }
}

export async function updateTestimonialAction(id: string, formData: FormData) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    const name = formData.get('name') as string;
    const role = formData.get('role') as string;
    const organization = formData.get('organization') as string;
    const content = formData.get('content') as string;
    const avatarUrl = formData.get('avatarUrl') as string;
    const rating = parseInt((formData.get('rating') as string) || '5', 10);
    const approved = formData.get('approved') !== 'false';
    const orderIndex = parseInt((formData.get('orderIndex') as string) || '0', 10);

    const testimonial = await prisma.testimonial.update({
      where: { id },
      data: {
        name,
        role,
        organization,
        content,
        avatarUrl,
        rating,
        approved,
        orderIndex,
      },
    });

    revalidatePath('/');
    revalidatePath('/admin/testimonials');
    return { success: true, testimonial };
  } catch (error: any) {
    console.error('Update testimonial error:', error);
    return { success: false, error: error.message || 'Failed to update testimonial' };
  }
}

export async function deleteTestimonialAction(id: string) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    await prisma.testimonial.delete({ where: { id } });

    revalidatePath('/');
    revalidatePath('/admin/testimonials');
    return { success: true };
  } catch (error: any) {
    console.error('Delete testimonial error:', error);
    return { success: false, error: error.message || 'Failed to delete testimonial' };
  }
}
