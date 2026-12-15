import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

async function term(input: { fill: (v: string) => Promise<void>; press: (k: string) => Promise<void> }, cmd: string) {
  await input.fill(cmd);
  await input.press('Enter');
}

test('terminal title survives email obfuscation', { platforms: ['web'] }, async ({
  app,
  screen,
  browser,
}) => {
  await app.open('/');
  await expect(screen.getByText('tanner@tannerwj.com — zsh')).toBeVisible();
  expect(await browser.locator('#tj-terminal .__cf_email__').count()).toBe(0);
});

test('terminal: help lists the commands', { platforms: ['web'] }, async ({ app, screen }) => {
  await app.open('/');
  const input = screen.getByLabel('Terminal input');
  await input.scrollIntoView();
  await term(input, 'help');
  await expect(screen.getByText(/commands: whoami/)).toBeVisible();
});

test('terminal: unknown command gets a helpful error', { platforms: ['web'] }, async ({ app, screen }) => {
  await app.open('/');
  const input = screen.getByLabel('Terminal input');
  await input.scrollIntoView();
  await term(input, 'frobnicate');
  await expect(screen.getByText(/command not found: frobnicate/)).toBeVisible();
});

test('terminal: whoami prints a bio and clear removes it', { platforms: ['web'] }, async ({ app, screen, browser }) => {
  await app.open('/');
  const input = screen.getByLabel('Terminal input');
  await input.scrollIntoView();
  await term(input, 'whoami');
  await expect(browser.locator('#term-body').getByText(/curious by nature/)).toBeVisible();
  await term(input, 'clear');
  await expect(browser.locator('#term-body').getByText(/curious by nature/)).toHaveCount(0);

  await expect(browser.locator('#term-input')).toBeVisible();
});

test('terminal: theme command toggles the site theme', { platforms: ['web'] }, async ({ app, screen, browser }) => {
  await app.open('/');
  const before = await browser.evaluate(() => document.documentElement.getAttribute('data-theme'));
  const input = screen.getByLabel('Terminal input');
  await input.scrollIntoView();
  await term(input, 'theme');
  const expected = before === 'light' ? 'dark' : 'light';
  await expect(browser.locator('html')).toHaveAttribute('data-theme', expected);
});
