import { describe, expect, test } from 'e2e';
import { projects } from '../../src/data/projects';
import { BASE_URL, SHARE_ORIGIN } from './support/base-url';

const PAGES = [
  { path: '/', title: 'Tanner Johnson — Principal Engineer', og: 'og.png' },
  { path: '/projects/', title: 'Projects — Tanner Johnson', og: 'og.png' },
  { path: '/about/', title: 'About — Tanner Johnson', og: 'og.png' },
  { path: '/links/', title: 'Links', og: 'og/links.png' },
];

describe('meta', { platforms: ['node'] }, () => {
  for (const { path, title, og } of PAGES) {
    test(`metadata and content on ${path}`, async () => {
      const res = await fetch(new URL(path, BASE_URL));
      expect(res.status).toBe(200);
      const html = await res.text();
      expect(html).toContain(`<title>${title}</title>`);
      expect(html).toContain('name="description"');
      expect(html).toContain(`<link rel="canonical" href="https://tannerwj.com${path}"`);
      expect(html).toContain('property="og:title"');
      expect(html).toContain(`property="og:image" content="${SHARE_ORIGIN}/${og}"`);
      expect(html).not.toMatch(/lorem\s*ipsum|ward clerk|todo:|fixme/i);
      if (path === '/about/') {
        expect(html).toMatch(/utah/i);
        expect(html).not.toMatch(/provo|springville|84606/i);
      }
    });
  }

  test('security headers are served', async () => {
    const res = await fetch(new URL('/', BASE_URL));
    if (SHARE_ORIGIN === 'https://beta.tannerwj.com') {
      expect(res.headers.get('x-robots-tag')).toBe('noindex, nofollow');
    } else {
      expect(res.headers.get('x-robots-tag') ?? '').not.toContain('noindex');
    }
    expect(res.headers.get('x-frame-options')).toBe('DENY');
    expect(res.headers.get('x-content-type-options')).toBe('nosniff');
    expect(res.headers.get('referrer-policy')).toBe('strict-origin-when-cross-origin');
  });

  test('robots.txt and sitemap cover every page', async () => {
    const robots = await (await fetch(new URL('/robots.txt', BASE_URL))).text();
    expect(robots).toContain('Sitemap:');

    const sitemap = await (await fetch(new URL('/sitemap-index.xml', BASE_URL))).text();
    expect(sitemap).toContain('sitemap-0.xml');
    const urls = await (await fetch(new URL('/sitemap-0.xml', BASE_URL))).text();
    for (const { path } of PAGES) {
      expect(urls).toContain(`https://tannerwj.com${path}`);
    }
  });

  test('llms.txt describes the site and lists projects', async () => {
    const res = await fetch(new URL('/llms.txt', BASE_URL));
    expect(res.status).toBe(200);
    const text = await res.text();
    expect(text).toContain('# tannerwj.com');
    for (const project of projects) expect(text).toContain(project.url);
    expect(text).toContain('https://tannerwj.com/projects');
  });

});
