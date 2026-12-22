import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const adminRoutes = [
  '/admin/dashboard',
  '/admin/dashboard/projects',
  '/admin/dashboard/projects/new',
  '/admin/dashboard/tech-stack',
  '/admin/dashboard/experience',
];

const adminRoutePrefix = '/admin/dashboard/projects/';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAdminRoute =
    adminRoutes.includes(pathname) ||
    pathname.startsWith(adminRoutePrefix) ||
    pathname.startsWith('/admin/dashboard/projects/');

  const isLoginRoute = pathname === '/admin/login';

  // Check for auth cookie
  const accessToken = request.cookies.get('accessToken')?.value;

  if (isAdminRoute && !accessToken) {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }

  if (isLoginRoute && accessToken) {
    return NextResponse.redirect(new URL('/admin/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
