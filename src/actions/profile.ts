'use server';

import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function getProfile() {
  return await prisma.profile.findFirst();
}

export async function updateProfileAction(formData: FormData) {
  try {
    const session = await getAdminSession();
    if (!session) return { success: false, error: 'Unauthorized' };

    const existing = await prisma.profile.findFirst();
    if (!existing) return { success: false, error: 'Profile not found' };

    const fullName = (formData.get('fullName') as string) || existing.fullName;
    const tagline = (formData.get('tagline') as string) || existing.tagline;
    const bio = (formData.get('bio') as string) || existing.bio;
    const college = (formData.get('college') as string) || existing.college;
    const location = (formData.get('location') as string) || existing.location;
    const email = (formData.get('email') as string) || existing.email;
    const phone = (formData.get('phone') as string) || existing.phone;
    const availableFor = (formData.get('availableFor') as string) || existing.availableFor;
    const resumeUrl = (formData.get('resumeUrl') as string) || existing.resumeUrl;
    const avatarUrl = (formData.get('avatarUrl') as string) || existing.avatarUrl;
    const githubUrl = (formData.get('githubUrl') as string) || existing.githubUrl;
    const linkedinUrl = (formData.get('linkedinUrl') as string) || existing.linkedinUrl;
    const twitterUrl = (formData.get('twitterUrl') as string) || existing.twitterUrl;
    const leetcodeUrl = (formData.get('leetcodeUrl') as string) || existing.leetcodeUrl;
    const yearsOfExp = (formData.get('yearsOfExp') as string) || existing.yearsOfExp;
    const projectsDone = parseInt((formData.get('projectsDone') as string) || `${existing.projectsDone}`, 10);
    const dsaSolved = parseInt((formData.get('dsaSolved') as string) || `${existing.dsaSolved}`, 10);

    const updated = await prisma.profile.update({
      where: { id: existing.id },
      data: {
        fullName,
        tagline,
        bio,
        college,
        location,
        email,
        phone,
        availableFor,
        resumeUrl,
        avatarUrl,
        githubUrl,
        linkedinUrl,
        twitterUrl,
        leetcodeUrl,
        yearsOfExp,
        projectsDone,
        dsaSolved,
      },
    });

    revalidatePath('/');
    revalidatePath('/about');
    revalidatePath('/admin/profile');
    revalidatePath('/admin');

    return { success: true, profile: updated };
  } catch (error: any) {
    console.error('Update profile error:', error);
    return { success: false, error: error.message || 'Failed to update profile' };
  }
}
