import { localePath, locales } from '../i18n';
import { absolute } from '../lib/site';

const pages = ['', 'privacy.html', 'terms.html'];
const entry = (page: string) => {
  const alternates = locales.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${absolute(localePath(l, page))}"/>`).join('\n');
  return locales.map((l) => `  <url>\n    <loc>${absolute(localePath(l, page))}</loc>\n${alternates}\n  </url>`).join('\n');
};
export const GET = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${pages.map(entry).join('\n')}\n</urlset>\n`,
    { headers: { 'content-type': 'application/xml' } },
  );
