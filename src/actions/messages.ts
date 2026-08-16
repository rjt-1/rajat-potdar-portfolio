'use server';

import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function getContactMessages(filter?: 'all' | 'unread' | 'archived') {
  const session = await getAdminSession();
  if (!session) return [];

  const where: any = {};
  if (filter === 'unread') {
    where.read = false;
    where.archived = false;
  } else if (filter === 'archived') {
    where.archived = true;
  } else {
    where.archived = false;
  }

  return await prisma.contactMessage.findMany({
    where,
    orderBy: { createdAt: 'desc' },
  });
}

export async function markMessageReadAction(id: string, read: boolean) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    await prisma.contactMessage.update({
      where: { id },
      data: { read },
    });

    revalidatePath('/admin/messages');
    revalidatePath('/admin');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function archiveMessageAction(id: string, archived: boolean) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    await prisma.contactMessage.update({
      where: { id },
      data: { archived },
    });

    revalidatePath('/admin/messages');
    revalidatePath('/admin');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function deleteMessageAction(id: string) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    await prisma.contactMessage.delete({ where: { id } });

    revalidatePath('/admin/messages');
    revalidatePath('/admin');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
