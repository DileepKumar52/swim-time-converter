import type { APIRoute } from 'astro';
import { SITEMAP_PATHS, SITE_URL } from '../lib/site.ts';

export const GET: APIRoute = ({ site }) => {
  const base = site?.toString().replace(/\/$/, '') ?? SITE_URL;
  const uniquePaths = Array.from(new Set(SITEMAP_PATHS));

  const urls = uniquePaths
    .map((path) => {
      const loc = new URL(path, `${base}/`).toString();
      return `  <url>\n    <loc>${loc}</loc>\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
