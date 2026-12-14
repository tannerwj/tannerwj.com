import { describe, expect, test } from 'e2e';
import { linkGroups, linkSlug } from '../../src/data/links';
import { BASE_URL } from './support/base-url';

describe('crawl', { platforms: ['node'] }, () => {
  test('internal links and assets resolve within size budgets', async () => {
    const paths = new Set(['/', '/projects', '/about', '/links', '/og.png', '/og/links.png']);
    for (const path of paths) {
      const res = await fetch(new URL(path, BASE_URL));
      expect(res.status, path).toBe(200);
      const bytes = await res.arrayBuffer();
      const type = res.headers.get('content-type') ?? '';

      if (type.startsWith('text/html')) {
        expect(bytes.byteLength, path).toBeLessThan(120_000);
        const html = new TextDecoder().decode(bytes);
        for (const [, ref] of html.matchAll(/(?:href|src)="(\/[^"?#]*)/g)) {
          if (!ref.startsWith('//') && !ref.startsWith('/cdn-cgi/')) paths.add(ref);
        }
      } else if (path.startsWith('/covers/')) {
        expect(bytes.byteLength, path).toBeLessThan(400_000);
      } else if (path.endsWith('.png')) {
        expect(bytes.byteLength, path).toBeLessThan(200_000);
      } else if (path === '/favicon.svg') {
        expect(type).toContain('svg');
        expect(bytes.byteLength).toBeLessThan(10_000);
      }
    }
  });

  test('referrals use HTTPS and share pages point to the correct rows and images', async () => {
    const links = await (await fetch(new URL('/links', BASE_URL))).text();
    for (const item of linkGroups.flatMap((group) => group.items)) {
      const slug = linkSlug(item.name);
      expect(new URL(item.url).protocol, item.name).toBe('https:');
      expect(links).toContain(`id="link-${slug}"`);
      expect(links).toContain(`data-share="https://tannerwj.com/s/${slug}"`);
      const res = await fetch(new URL(`/s/${slug}`, BASE_URL));
      expect(res.status, slug).toBe(200);
      const html = await res.text();
      expect(html).toContain(`/links#link-${slug}`);
      const image = html.match(/property="og:image" content="https:\/\/tannerwj\.com(\/og\/[^"]+)"/)?.[1];
      expect([`/og/${slug}.png`, '/og/links.png'], item.name).toContain(image);
      const preview = await fetch(new URL(image!, BASE_URL), { method: 'HEAD' });
      expect(preview.status, image).toBe(200);
      expect(preview.headers.get('content-type')).toContain('image/png');
    }
  });

  test('legacy /home redirects to /', async () => {
    const res = await fetch(new URL('/home', BASE_URL), { redirect: 'manual' });
    expect([301, 308]).toContain(res.status);
    expect(res.headers.get('location')).toBe('/');
  });

  test('unknown paths return HTTP 404', async () => {
    const res = await fetch(new URL('/no-such-page-xyz', BASE_URL));
    expect(res.status).toBe(404);
  });
});
