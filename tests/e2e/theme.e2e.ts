import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

test('theme persists through navigation and reloads', { platforms: ['web'] }, async ({ app, screen, browser }) => {
  await app.open('/');
  const toggle = screen.getByRole('button', 'Toggle light and dark theme');
  const html = browser.locator('html');
  await expect(html).toHaveAttribute('data-theme', 'dark');

  await toggle.tap();
  await expect(html).toHaveAttribute('data-theme', 'light');
  await screen.getByRole('navigation', 'Primary').getByRole('link', 'About').tap();
  await expect(browser).toHaveURL('/about/');
  await expect(html).toHaveAttribute('data-theme', 'light');
  await browser.reload();
  await expect(html).toHaveAttribute('data-theme', 'light');

  await toggle.tap();
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await browser.reload();
  await expect(html).toHaveAttribute('data-theme', 'dark');
});
