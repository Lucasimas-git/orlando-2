import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const routes = [
  { path: '', heading: /Dois mundos/ },
  { path: 'franguinn/', heading: /Crocante/ },
  { path: 'hamburguinn/', heading: /Esmagado/ },
  { path: 'cardapio/', heading: /Dois cardápios/ },
  { path: 'sobre/', heading: /Uma casa/ },
  { path: 'contato/', heading: /Fala com a gente/ },
];

for (const route of routes) {
  test(`${route.path || 'home'} carrega com estilos, recursos e acessibilidade`, async ({ page, baseURL }) => {
    const failedResources = [];
    const expectedOrigin = new URL(baseURL).origin;

    page.on('response', (response) => {
      const url = new URL(response.url());
      if (url.origin === expectedOrigin && response.status() >= 400) {
        failedResources.push(`${response.status()} ${url.pathname}`);
      }
    });

    const response = await page.goto(route.path, { waitUntil: 'networkidle' });
    expect(response?.ok()).toBe(true);
    await expect(page.getByRole('heading', { level: 1, name: route.heading })).toBeVisible();
    await expect(page.locator('main')).toBeVisible();

    const stylesheet = page.locator('link[rel="stylesheet"][href*="/assets/"]').first();
    await expect(stylesheet).toHaveAttribute('href', /\/orlando-2\/assets\/.+\.css$/);
    expect(await page.locator('body').evaluate((element) => getComputedStyle(element).margin)).toBe('0px');
    expect(failedResources).toEqual([]);

    const accessibility = await new AxeBuilder({ page }).analyze();
    expect(accessibility.violations).toEqual([]);
  });
}

test('navegação entre páginas funciona dentro do subdiretório', async ({ page }) => {
  await page.goto('');
  await page.getByRole('link', { name: 'Cardápio' }).first().click();
  await expect(page).toHaveURL(/\/orlando-2\/cardapio\/$/);
});

test('filtro de combos altera conteúdo, estado acessível e URL', async ({ page }) => {
  await page.goto('franguinn/');
  await page.getByRole('button', { name: 'Combos' }).click();

  await expect(page).toHaveURL(/\/franguinn\/\?cat=combos$/);
  await expect(page.locator('[data-filter="combos"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-cat="combos"]')).toHaveCount(3);
  await expect(page.locator('[data-menu-status]')).toContainText('3 itens');
});

test('WhatsApp permanece seguro enquanto números reais não existem', async ({ page }) => {
  await page.goto('contato/');
  const links = page.locator('[data-wa]');
  await expect(links).toHaveCount(2);
  await expect(links.first()).toHaveAttribute('aria-disabled', 'true');
  await expect(page.locator('[data-whatsapp-notice]')).toBeVisible();
});

test('preferência por movimento reduzido mantém conteúdo visível', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('franguinn/');

  const firstReveal = page.locator('.reveal').first();
  await expect(firstReveal).toBeVisible();
  expect(await firstReveal.evaluate((element) => getComputedStyle(element).opacity)).toBe('1');
});
