'use server';

import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function getSkills() {
  return await prisma.skill.findMany({
    orderBy: { orderIndex: 'asc' },
  });
}

export async function createSkillAction(formData: FormData) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    const name = formData.get('name') as string;
    const category = formData.get('category') as string;
    const proficiency = parseInt((formData.get('proficiency') as string) || '80', 10);
    const iconName = formData.get('iconName') as string;
    const featured = formData.get('featured') === 'true';
    const orderIndex = parseInt((formData.get('orderIndex') as string) || '0', 10);

    const skill = await prisma.skill.create({
      data: {
        name,
        category,
        proficiency,
        iconName,
        featured,
        orderIndex,
      },
    });

    revalidatePath('/');
    revalidatePath('/admin/skills');
    return { success: true, skill };
  } catch (error: any) {
    console.error('Create skill error:', error);
    return { success: false, error: error.message || 'Failed to create skill' };
  }
}

export async function updateSkillAction(id: string, formData: FormData) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    const name = formData.get('name') as string;
    const category = formData.get('category') as string;
    const proficiency = parseInt((formData.get('proficiency') as string) || '80', 10);
    const iconName = formData.get('iconName') as string;
    const featured = formData.get('featured') === 'true';
    const orderIndex = parseInt((formData.get('orderIndex') as string) || '0', 10);

    const skill = await prisma.skill.update({
      where: { id },
      data: {
        name,
        category,
        proficiency,
        iconName,
        featured,
        orderIndex,
      },
    });

    revalidatePath('/');
    revalidatePath('/admin/skills');
    return { success: true, skill };
  } catch (error: any) {
    console.error('Update skill error:', error);
    return { success: false, error: error.message || 'Failed to update skill' };
  }
}

export async function deleteSkillAction(id: string) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    await prisma.skill.delete({ where: { id } });

    revalidatePath('/');
    revalidatePath('/admin/skills');
    return { success: true };
  } catch (error: any) {
    console.error('Delete skill error:', error);
    return { success: false, error: error.message || 'Failed to delete skill' };
  }
}
