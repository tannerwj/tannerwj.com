import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

test('primary navigation loads each section and marks the current page', { platforms: ['web'] }, async ({ app, screen, browser }) => {
  await app.open('/');
  const nav = screen.getByRole('navigation', 'Primary');
  for (const label of ['Projects', 'About', 'Links']) {
    const link = nav.getByRole('link', label);
    await link.tap();
    await expect(browser).toHaveURL(`/${label.toLowerCase()}`);
    await expect(link).toHaveAttribute('aria-current', 'page');
    await expect(screen.getByRole('heading', { level: 1 })).toHaveText(label);
  }
});

test('brand link returns home', { platforms: ['web'] }, async ({ app, screen, browser }) => {
  await app.open('/about');
  await screen.getByRole('link', 'tannerwj.com home').tap();
  await expect(browser).toHaveURL('/');
});

test('footer opens the project directory', { platforms: ['web'] }, async ({ app, screen, browser }) => {
  await app.open('/');
  const footer = screen.getByRole('contentinfo');
  await footer.getByRole('link', '/projects').tap();
  await expect(browser).toHaveURL('/projects');
});

test('mobile menu opens and its links work', { platforms: ['web'] }, async ({ app, screen, browser }) => {
  await browser.setViewport({ width: 390, height: 844 });
  await app.open('/');

  const toggle = screen.getByRole('button', 'Open menu');
  await expect(toggle).toBeVisible();
  await toggle.tap();

  const menu = screen.getByRole('navigation', 'Mobile');
  await expect(menu).toBeVisible();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');

  await menu.getByRole('link', '/links').tap();
  await expect(browser).toHaveURL('/links');
});
