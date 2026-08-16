import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { prisma } from './prisma';

const JWT_SECRET = process.env.JWT_SECRET || (process.env.NODE_ENV === 'production' ? '' : 'dev-secret-only-not-for-prod-rajat-2025');

if (process.env.NODE_ENV === 'production' && !process.env.JWT_SECRET) {
  console.error('FATAL: JWT_SECRET environment variable is missing in production!');
}

export const SESSION_COOKIE_NAME = 'rajat_admin_session';

export interface AdminSessionPayload {
  adminId: string;
  email: string;
  name: string;
}

export function signAdminToken(payload: AdminSessionPayload): string {
  const secret = process.env.JWT_SECRET || JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not configured.');
  }
  return jwt.sign(payload, secret, { expiresIn: '7d' });
}

export function verifyAdminToken(token: string): AdminSessionPayload | null {
  try {
    const secret = process.env.JWT_SECRET || JWT_SECRET;
    if (!secret) return null;
    return jwt.verify(token, secret) as AdminSessionPayload;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  const cookieStore = cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  const payload = verifyAdminToken(token);
  if (!payload) return null;

  try {
    const admin = await prisma.adminUser.findUnique({
      where: { id: payload.adminId },
      select: { id: true, email: true, name: true },
    });

    if (!admin) return null;
    return {
      adminId: admin.id,
      email: admin.email,
      name: admin.name,
    };
  } catch (err) {
    console.error('Session retrieval error:', err);
    return null;
  }
}

export function setAdminSessionCookie(token: string) {
  const cookieStore = cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  });
}

export function clearAdminSessionCookie() {
  const cookieStore = cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

// In-Memory Rate Limiting for Login Protection
interface RateLimitRecord {
  attempts: number;
  lockedUntil: number;
}

const loginRateLimits = new Map<string, RateLimitRecord>();

export function checkLoginRateLimit(identifier: string): { allowed: boolean; waitSeconds?: number } {
  const now = Date.now();
  const record = loginRateLimits.get(identifier);

  if (!record) return { allowed: true };

  if (record.lockedUntil > now) {
    const waitSeconds = Math.ceil((record.lockedUntil - now) / 1000);
    return { allowed: false, waitSeconds };
  }

  // If lockout expired, reset
  if (record.lockedUntil > 0 && record.lockedUntil <= now) {
    loginRateLimits.delete(identifier);
  }

  return { allowed: true };
}

export function recordFailedLogin(identifier: string) {
  const now = Date.now();
  const record = loginRateLimits.get(identifier) || { attempts: 0, lockedUntil: 0 };
  record.attempts += 1;

  if (record.attempts >= 5) {
    record.lockedUntil = now + 15 * 60 * 1000; // 15 minute lockout
  }

  loginRateLimits.set(identifier, record);
}

export function resetLoginAttempts(identifier: string) {
  loginRateLimits.delete(identifier);
}
