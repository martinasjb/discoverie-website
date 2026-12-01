import type { ComingSoonKey } from '../config/site';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an internal path with the deploy base (e.g. /discoverie-website). */
export function withBase(path = '/'): string {
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${p}` || '/';
}

export const comingSoon = (feature: ComingSoonKey) => withBase(`/coming-soon/?feature=${feature}`);

/** Strip the base from a pathname — handy for "active" nav state. */
export function stripBase(pathname: string): string {
  return BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) || '/' : pathname;
}
