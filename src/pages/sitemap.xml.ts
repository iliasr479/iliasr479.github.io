import type { APIRoute } from 'astro';
import { getProjects } from '../lib';

export const GET: APIRoute = async ({ site }) => {
  const paths = ['', 'research/', 'publications/', 'projects/', 'teaching/', 'creative/', 'leadership/', 'experience/', 'travel/', 'about/', 'contact/', 'cv/'];
  for (const p of await getProjects()) paths.push(`projects/${p.id}/`);
  const urls = paths.map((p) => `<url><loc>${new URL(p, site)}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml' },
  });
};
