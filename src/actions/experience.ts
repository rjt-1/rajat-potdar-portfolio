'use server';

import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function getExperiences() {
  return await prisma.experience.findMany({
    orderBy: { orderIndex: 'asc' },
  });
}

export async function createExperienceAction(formData: FormData) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    const type = (formData.get('type') as string) || 'EXPERIENCE';
    const title = formData.get('title') as string;
    const organization = formData.get('organization') as string;
    const location = formData.get('location') as string;
    const startDate = formData.get('startDate') as string;
    const endDate = formData.get('endDate') as string;
    const current = formData.get('current') === 'true';
    const description = formData.get('description') as string;
    const technologies = formData.get('technologies') as string;
    const orderIndex = parseInt((formData.get('orderIndex') as string) || '0', 10);

    const exp = await prisma.experience.create({
      data: {
        type,
        title,
        organization,
        location,
        startDate,
        endDate,
        current,
        description,
        technologies,
        orderIndex,
      },
    });

    revalidatePath('/');
    revalidatePath('/admin/experience');
    return { success: true, experience: exp };
  } catch (error: any) {
    console.error('Create experience error:', error);
    return { success: false, error: error.message || 'Failed to create experience milestone' };
  }
}

export async function updateExperienceAction(id: string, formData: FormData) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    const type = (formData.get('type') as string) || 'EXPERIENCE';
    const title = formData.get('title') as string;
    const organization = formData.get('organization') as string;
    const location = formData.get('location') as string;
    const startDate = formData.get('startDate') as string;
    const endDate = formData.get('endDate') as string;
    const current = formData.get('current') === 'true';
    const description = formData.get('description') as string;
    const technologies = formData.get('technologies') as string;
    const orderIndex = parseInt((formData.get('orderIndex') as string) || '0', 10);

    const exp = await prisma.experience.update({
      where: { id },
      data: {
        type,
        title,
        organization,
        location,
        startDate,
        endDate,
        current,
        description,
        technologies,
        orderIndex,
      },
    });

    revalidatePath('/');
    revalidatePath('/admin/experience');
    return { success: true, experience: exp };
  } catch (error: any) {
    console.error('Update experience error:', error);
    return { success: false, error: error.message || 'Failed to update experience milestone' };
  }
}

export async function deleteExperienceAction(id: string) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    await prisma.experience.delete({ where: { id } });

    revalidatePath('/');
    revalidatePath('/admin/experience');
    return { success: true };
  } catch (error: any) {
    console.error('Delete experience error:', error);
    return { success: false, error: error.message || 'Failed to delete experience milestone' };
  }
}
