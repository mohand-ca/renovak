import type { APIRoute } from 'astro';

/** robots.txt — autorise tout et déclare le sitemap (URL absolue requise). */
export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://renovak.ca');
  const body = `User-agent: *
Allow: /

Sitemap: ${new URL('/sitemap.xml', base).href}
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
