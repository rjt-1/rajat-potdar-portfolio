'use server';

import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';
import bcrypt from 'bcryptjs';
import { revalidatePath } from 'next/cache';

export async function getSiteSettings() {
  return await prisma.siteSetting.findFirst();
}

export async function updateSiteSettingsAction(formData: FormData) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    const siteTitle = formData.get('siteTitle') as string;
    const siteDescription = formData.get('siteDescription') as string;
    const keywords = formData.get('keywords') as string;
    const primaryAccent = (formData.get('primaryAccent') as string) || 'emerald';
    const allowContactForm = formData.get('allowContactForm') === 'true';

    const existing = await prisma.siteSetting.findFirst();
    if (existing) {
      await prisma.siteSetting.update({
        where: { id: existing.id },
        data: {
          siteTitle,
          siteDescription,
          keywords,
          primaryAccent,
          allowContactForm,
        },
      });
    } else {
      await prisma.siteSetting.create({
        data: {
          siteTitle,
          siteDescription,
          keywords,
          primaryAccent,
          allowContactForm,
        },
      });
    }

    revalidatePath('/');
    revalidatePath('/admin/settings');
    return { success: true };
  } catch (error: any) {
    console.error('Update settings error:', error);
    return { success: false, error: error.message || 'Failed to update site settings' };
  }
}

export async function changeAdminPasswordAction(formData: FormData) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    const currentPassword = formData.get('currentPassword') as string;
    const newPassword = formData.get('newPassword') as string;

    if (!currentPassword || !newPassword) {
      return { success: false, error: 'Both current and new passwords are required.' };
    }

    if (newPassword.length < 8) {
      return { success: false, error: 'New password must be at least 8 characters long.' };
    }

    const admin = await prisma.adminUser.findUnique({
      where: { id: session.adminId },
    });

    if (!admin) return { success: false, error: 'Admin account not found.' };

    const isValid = await bcrypt.compare(currentPassword, admin.passwordHash);
    if (!isValid) {
      return { success: false, error: 'Current password does not match.' };
    }

    const newHash = await bcrypt.hash(newPassword, 12);
    await prisma.adminUser.update({
      where: { id: admin.id },
      data: { passwordHash: newHash },
    });

    return { success: true, message: 'Password updated successfully!' };
  } catch (error: any) {
    console.error('Change password error:', error);
    return { success: false, error: error.message || 'Failed to update password.' };
  }
}
