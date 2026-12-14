import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

const viewports = [
  { name: 'mobile', width: 390, height: 844 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1440, height: 900 },
];

for (const vp of viewports) {
  test(`${vp.name} layout: no horizontal overflow, header and footer visible`, { platforms: ['web'] }, async ({
    app,
    screen,
    browser,
  }) => {
    await browser.setViewport({ width: vp.width, height: vp.height });
    await app.open('/');

    const noOverflow = await browser.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
    );
    expect(noOverflow, `${vp.name}: horizontal overflow`).toBe(true);

    const aligned = await browser.evaluate(() => {
      const left = document.querySelector('.brand')!.getBoundingClientRect().left;
      return left > 0 && ['.hero-copy', '.bento'].every(
        (selector) => Math.abs(document.querySelector(selector)!.getBoundingClientRect().left - left) < 1,
      );
    });
    expect(aligned, `${vp.name}: home content aligns with the header`).toBe(true);

    await expect(screen.getByRole('banner')).toBeVisible();
    await expect(screen.getByRole('contentinfo')).toBeVisible();
    await expect(screen.getByRole('heading', { level: 1 })).toContainText('Tanner');
  });
}

test('referral rows fit a narrow tablet without overlapping share buttons', { platforms: ['web'] }, async ({ app, browser }) => {
  await browser.setViewport({ width: 640, height: 960 });
  await app.open('/links');
  const fits = await browser.evaluate(async () => {
    await document.fonts.ready;
    const links = [...document.querySelectorAll('.link-main')];
    return links.length > 0 && links.every((link) => link.scrollWidth <= link.clientWidth + 1);
  });
  expect(fits).toBe(true);
});

test('home loads both variable fonts', { platforms: ['web'] }, async ({ app, browser }) => {
  await app.open('/');
  const families = await browser.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].filter((font) => font.status === 'loaded').map((font) => font.family);
  });
  expect(families).toContain('Space Grotesk Variable');
  expect(families).toContain('JetBrains Mono Variable');
});

test('tablet projects grid stays readable', { platforms: ['web'] }, async ({ app, screen, browser }) => {
  await browser.setViewport({ width: 768, height: 1024 });
  await app.open('/projects');
  await expect(screen.getByRole('heading', { level: 1 })).toContainText('Projects');
  const noOverflow = await browser.evaluate(
    () => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
  );
  expect(noOverflow).toBe(true);
});
