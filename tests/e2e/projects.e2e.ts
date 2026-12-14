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
  for (const project of featuredProjects.slice(0, 4)) {
    await expect(section.getByRole('heading', project.name)).toBeVisible();
  }
});
