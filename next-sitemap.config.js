/**
 * Sitemap generation.
 *
 * Paths are discovered from the built app rather than hardcoded, so a new
 * page appears in the sitemap automatically. The previous config listed
 * project ids as a literal array, which silently dropped anything added
 * later.
 *
 * Canonical host is the www form — it must match the canonical tags and
 * metadataBase in the app, or ranking signals get split across two hosts.
 */

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://www.serviwo.com',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  exclude: ['/server-sitemap.xml', '/api/*'],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    additionalSitemaps: ['https://www.serviwo.com/sitemap.xml'],
  },
  changefreq: 'weekly',
  priority: 0.7,
  sitemapSize: 5000,

  /** Priority by page type: money pages above supporting pages. */
  transform: async (config, path) => {
    let priority = config.priority;
    let changefreq = config.changefreq;

    if (path === '/') {
      priority = 1.0;
      changefreq = 'weekly';
    } else if (path.endsWith('-development')) {
      // Service pillar pages — the pages we want to rank.
      priority = 0.9;
      changefreq = 'monthly';
    } else if (path === '/projects') {
      priority = 0.8;
    } else if (path.startsWith('/projects/')) {
      priority = 0.7;
      changefreq = 'monthly';
    } else if (path === '/contact') {
      priority = 0.6;
      changefreq = 'yearly';
    }

    return {
      loc: path,
      changefreq,
      priority,
      lastmod: new Date().toISOString(),
    };
  },
};
