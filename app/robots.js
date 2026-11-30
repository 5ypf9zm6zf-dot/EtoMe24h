import { SITE_URL } from './site.mjs';

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: new URL('sitemap.xml', SITE_URL).href,
  };
}
