import type { APIRoute } from 'astro';
import { SITE_URL } from '../lib/site.ts';

export const GET: APIRoute = ({ site }) => {
  const base = site?.toString().replace(/\/$/, '') ?? SITE_URL;
  const sitemapUrl = new URL('/sitemap.xml', `${base}/`).toString();

  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
