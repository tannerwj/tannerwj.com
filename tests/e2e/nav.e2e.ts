import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

test('primary navigation loads each section and marks the current page', { platforms: ['web'] }, async ({ app, screen, browser }) => {
  await app.open('/');
  const nav = screen.getByRole('navigation', 'Primary');
  for (const label of ['Projects', 'About', 'Links']) {
    const link = nav.getByRole('link', label);
    await link.tap();
    await expect(browser).toHaveURL(`/${label.toLowerCase()}/`);
    await expect(link).toHaveAttribute('aria-current', 'page');
    await expect(screen.getByRole('heading', { level: 1 })).toHaveText(`${label}.`);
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
  await expect(browser).toHaveURL('/projects/');
});

test('mobile menu opens and its links work', { platforms: ['web'] }, async ({ app, screen, browser }) => {
  await browser.setViewport({ width: 390, height: 844 });
  await app.open('/');

  const toggle = screen.getByRole('button', 'Open menu');
  await expect(toggle).toBeVisible();
  await toggle.tap();

  const menu = screen.getByRole('navigation', 'Mobile');
  await expect(menu).toBeVisible();
  await expect(screen.getByRole('button', 'Close menu')).toHaveAttribute('aria-expanded', 'true');

  await menu.getByRole('link', 'Links').tap();
  await expect(browser).toHaveURL('/links/');
});

test('search can navigate by keyboard and find projects on the next page', { platforms: ['web'] }, async ({ app, screen, browser }) => {
  await app.open('/');
  const search = screen.getByLabel('Search site contents');
  const open = screen.getByRole('button', 'Search site');
  await open.tap();
  await search.press('ArrowDown');
  await search.press('Enter');
  await expect(browser).toHaveURL('/projects/');
  await open.tap();
  await search.fill('edge mail');
  await expect(screen.getByRole('dialog').getByRole('link', /Edge Mail/)).toHaveAttribute('href', 'https://github.com/tannerwj/edge-mail');
  await search.press('Escape');
  await expect(screen.getByRole('dialog')).not.toBeVisible();
});

test('landscape controls wrap in both directions and keep motion paused', { platforms: ['web'] }, async ({ app, screen, browser }) => {
  await app.open('/');
  await screen.getByRole('button', 'Pause motion').tap();
  await screen.getByRole('button', 'Previous landscape').tap();
  await expect(screen.getByText('Salt flats')).toBeVisible();
  await screen.getByRole('button', 'Next landscape').tap();
  await expect(screen.getByText('Wasatch Range')).toBeVisible();
  await expect(browser.locator('.terrain canvas')).toHaveCount(4);
  await screen.getByRole('button', 'Play motion').tap();
  await expect(screen.getByRole('button', 'Pause motion')).toBeVisible();
});

test('Utah clock switches from live time to a chosen time and back', { platforms: ['web'] }, async ({ app, browser, screen }) => {
  await app.open('/about/');
  const live = screen.getByRole('button', 'Live');
  await screen.getByLabel('Time of day in Utah').press('End');
  await expect(browser.locator('utah-canyon output')).toHaveText('23:59');
  await expect(live).toHaveAttribute('aria-pressed', 'false');
  await live.tap();
  await expect(live).toHaveAttribute('aria-pressed', 'true');
});
