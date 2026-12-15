import { test } from '@e2e-dev/web';
import { expect } from 'e2e';
import { linkGroups } from '../../src/data/links';

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

for (const group of linkGroups) {
  test(`links: "${group.title}" items render with perks and sponsored rel`, { platforms: ['web'] }, async ({
    app,
    screen,
  }) => {
    await app.open('/links');

    const section = screen.getByRole('region', group.title);
    await expect(section).toBeVisible();

    for (const item of group.items) {
      const link = section.getByRole('link', new RegExp(`^${esc(item.name)}`));
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute('href', item.url);
      expect(await link.getAttribute('target')).toBe('_blank');
      expect(await link.getAttribute('rel')).toContain('sponsored');
      await expect(link).toContainText(item.blurb);
      if (item.perk) await expect(link).toContainText(item.perk);
    }
  });
}

test('links: referral disclosure is present', { platforms: ['web'] }, async ({ app, screen }) => {
  await app.open('/links');
  await expect(screen.getByText(/referral links that may earn me credit/)).toBeVisible();
});

test('recommendations filter by card and text and reset on a shared link', { platforms: ['web'] }, async ({ app, browser, screen }) => {
  await app.open('/links/');
  await browser.locator('.pass .spine').nth(1).tap();
  await expect(screen.getByRole('button', 'Finance & Investing')).toHaveAttribute('aria-pressed', 'true');
  await screen.getByLabel('Search recommendations').fill('budgeting');
  await expect(browser.locator('.link-row:visible')).toHaveCount(1);
  await expect(browser.locator('.link-row:visible .link-name')).toHaveText('Monarch Money');
  await screen.getByRole('button', 'Search site').tap();
  const palette = screen.getByLabel('Search site contents');
  await palette.fill('starlink');
  await palette.press('Enter');
  await expect(browser.locator('#link-starlink:target')).toBeVisible();
});
