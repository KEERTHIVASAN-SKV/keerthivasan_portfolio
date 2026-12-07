import type { APIRoute } from 'astro';
import { projects } from '@content/projects';
import { site } from '@content/site';

/** Static sitemap: home, the work page and every case study. */
export const GET: APIRoute = () => {
  const paths = ['/', '/work', ...projects.map((p) => `/work/${p.slug}`)];
  const urls = paths
    .map((path) => `  <url><loc>${path === '/' ? `${site.url}/` : `${site.url}${path}`}</loc></url>`)
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
