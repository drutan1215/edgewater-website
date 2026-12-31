import type { APIRoute } from 'astro';
import { href } from '../lib/url';

/**
 * robots.txt — blocks crawling unless INDEXABLE=true (production domain).
 * Note: on a GitHub Pages *project* URL (user.github.io/repo) crawlers read
 * robots.txt from the domain root, so pages also carry a noindex meta tag.
 */
export const GET: APIRoute = ({ site }) => {
  const indexable = import.meta.env.INDEXABLE === true;
  const origin = new URL(String(site)).origin;
  const body = indexable
    ? `User-agent: *\nAllow: /\n\nSitemap: ${origin}${href('/sitemap-index.xml')}\n`
    : `# Preview build — not for indexing\nUser-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
