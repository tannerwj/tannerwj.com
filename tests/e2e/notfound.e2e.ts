import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

test('unknown route displays a 404 with a working link home', { platforms: ['web'] }, async ({ app, screen, browser }) => {
  await app.open('/no-such-page-xyz');
  await expect(screen.getByRole('heading', { level: 1 })).toHaveText('404');
  await expect(screen.getByText(/This page doesn't exist/)).toBeVisible();
  await screen.getByRole('link', '← home').tap();
  await expect(browser).toHaveURL('/');
});
