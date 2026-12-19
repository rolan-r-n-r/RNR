export const ROUTES = {
  HOME: '/',
  ABOUT: '/about/',
  PROJECTS: '/projects/',
  BLOG: '/blog/',
  CERTIFICATIONS: '/certifications/',
  CONTACT: '/contact/',
} as const;

/** Normalize non-root pathnames to a trailing slash for canonical consistency. */
export function normalizeRoutePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}
