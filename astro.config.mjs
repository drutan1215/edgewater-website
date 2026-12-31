// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeBaseLinks from './scripts/rehype-base-links.mjs';
import { legacySlugs } from './src/config/legacy-redirects.mjs';

/**
 * Deployment target is controlled by environment variables so the same code
 * can deploy to the GitHub Pages preview URL or to the production domain.
 *
 *   SITE_URL   https://drutan1215.github.io        (preview, default)
 *              https://www.edgewaterexcavating.com (production)
 *   BASE_PATH  /edgewater-website                   (preview, default)
 *              /                                    (production / custom domain)
 *   INDEXABLE  "true" only on the production domain. Anything else adds
 *              noindex so the preview never competes with the live site.
 */
const SITE_URL = process.env.SITE_URL || 'https://drutan1215.github.io';
const BASE_PATH = process.env.BASE_PATH || '/edgewater-website';
const INDEXABLE = process.env.INDEXABLE === 'true';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  // Emit /services/patios.html so URLs keep the current site's
  // no-trailing-slash structure (/services/patios) on GitHub Pages.
  build: { format: 'file', inlineStylesheets: 'always' },
  trailingSlash: 'never',
  integrations: [
    sitemap({
      // Exclude the confirmation page, 404, and redirect-only pages.
      filter: (page) => {
        const p = page.replace(/\.html$/, '').replace(/\/$/, '');
        if (/\/(contact\/thanks|404|projects)$/.test(p)) return false;
        return !legacySlugs.some((slug) => p.endsWith(`/blog/${slug}`));
      },
    }),
  ],
  markdown: { rehypePlugins: [[rehypeBaseLinks, { base: BASE_PATH }]] },
  vite: {
    define: {
      'import.meta.env.INDEXABLE': JSON.stringify(INDEXABLE),
    },
  },
});
