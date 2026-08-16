'use server';

import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function getCertifications() {
  return await prisma.certification.findMany({
    orderBy: { orderIndex: 'asc' },
  });
}

export async function createCertificationAction(formData: FormData) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    const title = formData.get('title') as string;
    const issuer = formData.get('issuer') as string;
    const issueDate = formData.get('issueDate') as string;
    const credentialUrl = formData.get('credentialUrl') as string;
    const imageUrl = formData.get('imageUrl') as string;
    const category = (formData.get('category') as string) || 'Certification';
    const orderIndex = parseInt((formData.get('orderIndex') as string) || '0', 10);

    const cert = await prisma.certification.create({
      data: {
        title,
        issuer,
        issueDate,
        credentialUrl,
        imageUrl,
        category,
        orderIndex,
      },
    });

    revalidatePath('/');
    revalidatePath('/admin/certifications');
    return { success: true, certification: cert };
  } catch (error: any) {
    console.error('Create certification error:', error);
    return { success: false, error: error.message || 'Failed to create certification' };
  }
}

export async function updateCertificationAction(id: string, formData: FormData) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    const title = formData.get('title') as string;
    const issuer = formData.get('issuer') as string;
    const issueDate = formData.get('issueDate') as string;
    const credentialUrl = formData.get('credentialUrl') as string;
    const imageUrl = formData.get('imageUrl') as string;
    const category = (formData.get('category') as string) || 'Certification';
    const orderIndex = parseInt((formData.get('orderIndex') as string) || '0', 10);

    const cert = await prisma.certification.update({
      where: { id },
      data: {
        title,
        issuer,
        issueDate,
        credentialUrl,
        imageUrl,
        category,
        orderIndex,
      },
    });

    revalidatePath('/');
    revalidatePath('/admin/certifications');
    return { success: true, certification: cert };
  } catch (error: any) {
    console.error('Update certification error:', error);
    return { success: false, error: error.message || 'Failed to update certification' };
  }
}

export async function deleteCertificationAction(id: string) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    await prisma.certification.delete({ where: { id } });

    revalidatePath('/');
    revalidatePath('/admin/certifications');
    return { success: true };
  } catch (error: any) {
    console.error('Delete certification error:', error);
    return { success: false, error: error.message || 'Failed to delete certification' };
  }
}
