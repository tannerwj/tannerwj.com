import { test } from '@e2e-dev/web';
import { expect } from 'e2e';
import { nav } from '../../src/data/site';
import { socials } from '../../src/data/links';

test('footer shows site navigation and current year', { platforms: ['web'] }, async ({ app, screen }) => {
  await app.open('/');
  const footer = screen.getByRole('contentinfo');

  for (const { href } of nav) {
    await expect(footer.getByRole('link', href.slice(0, -1))).toHaveAttribute('href', href);
  }
  const year = String(new Date().getFullYear());
  await expect(footer.getByText(new RegExp(`©.*${year} Tanner Johnson`))).toBeVisible();
});

test('footer socials open externally', { platforms: ['web'] }, async ({ app, screen }) => {
  await app.open('/');
  const footer = screen.getByRole('contentinfo');
  for (const { name, url } of socials) {
    const link = footer.getByRole('link', name);
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', url);
    await expect(link).toHaveAttribute('target', '_blank');
  }
});
