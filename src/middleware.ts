import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Protect /admin routes
  if (pathname.startsWith('/admin')) {
    // Allow public access to /admin/login
    if (pathname === '/admin/login') {
      const sessionCookie = req.cookies.get('rajat_admin_session')?.value;
      if (sessionCookie) {
        // If already logged in, redirect to admin dashboard
        return NextResponse.redirect(new URL('/admin', req.url));
      }
      return NextResponse.next();
    }

    // For all other /admin routes, check for session cookie
    const sessionCookie = req.cookies.get('rajat_admin_session')?.value;
    if (!sessionCookie) {
      const loginUrl = new URL('/admin/login', req.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
