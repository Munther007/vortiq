import { absolute } from '../lib/site';
/** Crawlers only read robots.txt at the root of a domain, so this takes effect once the site has its own domain. */
export const GET = () => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${absolute('sitemap.xml')}\n`);
