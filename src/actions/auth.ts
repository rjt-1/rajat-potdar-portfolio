'use server';

import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import {
  signAdminToken,
  setAdminSessionCookie,
  clearAdminSessionCookie,
  getAdminSession,
  checkLoginRateLimit,
  recordFailedLogin,
  resetLoginAttempts,
} from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function loginAdminAction(formData: FormData) {
  try {
    const email = (formData.get('email') as string)?.trim().toLowerCase();
    const password = formData.get('password') as string;

    if (!email || !password) {
      return { success: false, error: 'Email and password are required.' };
    }

    // Check rate limit
    const rateLimit = checkLoginRateLimit(email);
    if (!rateLimit.allowed) {
      return {
        success: false,
        error: `Too many failed attempts. Account temporarily locked for ${rateLimit.waitSeconds}s.`,
      };
    }

    const admin = await prisma.adminUser.findUnique({
      where: { email },
    });

    if (!admin) {
      recordFailedLogin(email);
      return { success: false, error: 'Invalid credentials.' };
    }

    const passwordMatch = await bcrypt.compare(password, admin.passwordHash);
    if (!passwordMatch) {
      recordFailedLogin(email);
      return { success: false, error: 'Invalid credentials.' };
    }

    resetLoginAttempts(email);

    const token = signAdminToken({
      adminId: admin.id,
      email: admin.email,
      name: admin.name,
    });

    setAdminSessionCookie(token);

    return { success: true };
  } catch (error: any) {
    console.error('Admin login error:', error);
    return { success: false, error: 'An unexpected error occurred during login.' };
  }
}

export async function logoutAdminAction() {
  clearAdminSessionCookie();
  revalidatePath('/admin');
}

export async function checkAdminSessionAction() {
  const session = await getAdminSession();
  return { session };
}
