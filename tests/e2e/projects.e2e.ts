import { test } from '@e2e-dev/web';
import { expect } from 'e2e';
import { CATEGORIES, featuredProjects, projects } from '../../src/data/projects';

test('project cards link to the catalog destinations in new tabs', { platforms: ['web'] }, async ({ app, browser }) => {
  await app.open('/projects');
  const cards = await browser.evaluate(() =>
    [...document.querySelectorAll<HTMLAnchorElement>('[data-category]')].map((card) => ({
      name: card.querySelector('h3')?.textContent,
      url: card.getAttribute('href'),
      target: card.target,
    })),
  );
  expect(cards).toEqual(projects.map(({ name, url }) => ({ name, url, target: '_blank' })));
});

test('filters show the matching projects and restore the full list', { platforms: ['web'] }, async ({ app, screen, browser }) => {
  await app.open('/projects');
  const visibleProjects = () => browser.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('[data-category]')]
      .filter((card) => card.offsetWidth > 0)
      .map((card) => card.querySelector('h3')?.textContent),
  );
  expect(await visibleProjects()).toEqual(projects.map((project) => project.name));

  const [all, ...categories] = CATEGORIES;
  for (const { id, label } of [...categories, all]) {
    const button = screen.getByRole('button', label);
    await button.tap();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    const matches = projects.filter((p) => id === 'all' || p.category === id);
    expect(await visibleProjects()).toEqual(matches.map((p) => p.name));
    const count = matches.length;
    await expect(screen.getByText(`${count} project${count === 1 ? '' : 's'}`)).toBeVisible();
  }
});

test('home highlights the featured projects', { platforms: ['web'] }, async ({ app, screen }) => {
  await app.open('/');
  const section = screen.getByRole('region', 'Featured projects');
  for (const project of featuredProjects) {
    await expect(section.getByRole('heading', project.name)).toBeVisible();
  }
});

test('Edge Graph traces both routes to Gateway and isolates individual branches', { platforms: ['web'] }, async ({ app, screen }) => {
  await app.open('/#edge');
  const edge = screen.getByRole('region', 'The Edge projects');
  await expect(edge.getByText('5 services affected. Two paths lead to Gateway.')).toBeVisible();
  await edge.getByText('Search').tap();
  await expect(edge.getByText('An outage affects Catalog and Gateway.')).toBeVisible();
  await edge.getByRole('radio', 'Search').press('ArrowRight');
  await expect(edge.getByText('An outage affects Checkout and Gateway.')).toBeVisible();
});

test('filtered list URLs survive reload and reset from an empty result', { platforms: ['web'] }, async ({ app, screen, browser }) => {
  await app.open('/projects');
  const search = screen.getByLabel('Search projects');
  await search.fill('graph database');
  await screen.getByRole('button', 'Open source').tap();
  await screen.getByRole('button', 'List view').tap();
  await browser.reload();
  await expect(screen.getByRole('button', 'List view')).toHaveAttribute('aria-pressed', 'true');
  await expect(screen.getByRole('button', 'Open source')).toHaveAttribute('aria-pressed', 'true');
  await expect(screen.getByText('1 project')).toBeVisible();
  await expect(screen.getByRole('heading', 'Edge Graph')).toBeVisible();
  await search.fill('no-result-test');
  await screen.getByRole('button', 'Reset filters').tap();
  await expect(screen.getByText(`${projects.length} projects`)).toBeVisible();
});

test('project orbits and shuffle respect filters', { platforms: ['web'] }, async ({ app, screen, browser }) => {
  await app.open('/projects/');
  const picked = browser.locator('.picked-project');
  const shuffle = screen.getByRole('button', 'Shuffle projects');
  await expect(picked).toHaveText('Edge Graph');
  await shuffle.tap();
  expect(await picked.getAttribute('href')).not.toBe(projects[0].url);
  await screen.getByLabel('Search projects').fill('Poké Warden');
  await expect(picked).toHaveText('Poké Warden');
  await expect(browser.locator('.planet:enabled')).toHaveCount(1);
  await expect(picked).toHaveAttribute('href', 'https://poke-warden.tannerwj.com');
});
