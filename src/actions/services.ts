'use server';

import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function getServices(activeOnly = true) {
  return await prisma.service.findMany({
    where: activeOnly ? { active: true } : {},
    orderBy: { orderIndex: 'asc' },
  });
}

export async function createServiceAction(formData: FormData) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    const title = formData.get('title') as string;
    const tagline = formData.get('tagline') as string;
    const description = formData.get('description') as string;
    const iconName = (formData.get('iconName') as string) || 'Server';
    const features = formData.get('features') as string;
    const active = formData.get('active') !== 'false';
    const orderIndex = parseInt((formData.get('orderIndex') as string) || '0', 10);

    const service = await prisma.service.create({
      data: {
        title,
        tagline,
        description,
        iconName,
        features,
        active,
        orderIndex,
      },
    });

    revalidatePath('/');
    revalidatePath('/admin/services');
    return { success: true, service };
  } catch (error: any) {
    console.error('Create service error:', error);
    return { success: false, error: error.message || 'Failed to create service' };
  }
}

export async function updateServiceAction(id: string, formData: FormData) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    const title = formData.get('title') as string;
    const tagline = formData.get('tagline') as string;
    const description = formData.get('description') as string;
    const iconName = (formData.get('iconName') as string) || 'Server';
    const features = formData.get('features') as string;
    const active = formData.get('active') !== 'false';
    const orderIndex = parseInt((formData.get('orderIndex') as string) || '0', 10);

    const service = await prisma.service.update({
      where: { id },
      data: {
        title,
        tagline,
        description,
        iconName,
        features,
        active,
        orderIndex,
      },
    });

    revalidatePath('/');
    revalidatePath('/admin/services');
    return { success: true, service };
  } catch (error: any) {
    console.error('Update service error:', error);
    return { success: false, error: error.message || 'Failed to update service' };
  }
}

export async function deleteServiceAction(id: string) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    await prisma.service.delete({ where: { id } });

    revalidatePath('/');
    revalidatePath('/admin/services');
    return { success: true };
  } catch (error: any) {
    console.error('Delete service error:', error);
    return { success: false, error: error.message || 'Failed to delete service' };
  }
}
