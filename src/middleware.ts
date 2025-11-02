import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const ADMIN_PASSWORD_COOKIE = 'linguahub-admin-auth';

export function middleware(request: NextRequest) {
  const adminCookie = request.cookies.get(ADMIN_PASSWORD_COOKIE);
  const { pathname } = request.nextUrl;

  const isAuthPage = pathname.startsWith('/admin/login');
  const isAdminPage = pathname.startsWith('/admin');

  // If user is on an admin page (but not login page) and is not authenticated, redirect to login
  if (isAdminPage && !isAuthPage) {
    // Temporarily disabled authentication check for debugging
    // if (!adminCookie || adminCookie.value !== process.env.ADMIN_SECRET_KEY) {
    //   const loginUrl = request.nextUrl.clone();
    //   loginUrl.pathname = '/admin/login';
    //   return NextResponse.redirect(loginUrl);
    // }
  }

  // If user is on the login page and is already authenticated, redirect to admin dashboard
  if (isAuthPage) {
    if (adminCookie && adminCookie.value === process.env.ADMIN_SECRET_KEY) {
      const adminUrl = request.nextUrl.clone();
      adminUrl.pathname = '/admin';
      return NextResponse.redirect(adminUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/admin/login'],
};
