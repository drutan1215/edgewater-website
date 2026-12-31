/** Prefix internal paths with the configured base path (GitHub Pages project URL support). */
const BASE = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

export function href(path: string): string {
  if (!path) return BASE || '/';
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (clean === '/') return BASE ? `${BASE}/` : '/';
  return `${BASE}${clean}`;
}

/** Absolute URL for canonical / OG tags. */
export function absolute(path: string, site: URL | string | undefined): string {
  const origin = new URL(String(site ?? 'http://localhost')).origin;
  return origin + href(path);
}

/** Strip base path from a pathname for "current page" comparisons. */
export function stripBase(pathname: string): string {
  let p = pathname;
  if (BASE && p.startsWith(BASE)) p = p.slice(BASE.length);
  p = p.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/+$/, '');
  return p || '/';
}
