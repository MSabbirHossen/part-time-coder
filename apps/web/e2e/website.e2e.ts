import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = ['/', '/services', '/services/websites', '/products', '/about', '/contact', '/get-quote', '/privacy', '/terms', '/missing-page'];

for (const path of pages) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`${path} is accessible and fits every width (${colorScheme})`, async ({ page }) => {
      const problems: string[] = [];
      page.on('pageerror', (error) => problems.push(error.message));
      page.on('console', (message) => {
        if (message.type() === 'error' && !message.text().includes('404')) problems.push(message.text());
      });
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.setViewportSize({ width: 320, height: 900 });
      await page.goto(path);
      await expect(page.locator('h1')).toHaveCount(1);
      for (const width of [320, 360, 768, 1024, 1280, 1920]) {
        await page.setViewportSize({ width, height: 900 });
        const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        await expect.poll(overflow, { message: `horizontal overflow at ${width}px`, timeout: 2_000 }).toBeLessThanOrEqual(0);
        if (width === 360 || width === 1280) {
          const scan = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
          expect(scan.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' ; ')}`)).toEqual([]);
        }
      }
      expect(problems).toEqual([]);
    });
  }
}

test('a visitor goes from a service to a ready WhatsApp message', async ({ page, context }) => {
  await context.route('https://wa.me/**', (route) => route.fulfill({ body: 'stub' }));
  await page.goto('/services/web-apps');
  await page.getByRole('link', { name: 'Get a quote for this' }).click();
  await expect(page.getByLabel(/What do you need/)).toHaveValue('Web apps');

  await page.getByRole('button', { name: 'Continue in WhatsApp' }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'Please fix' })).toBeFocused();
  await page.getByRole('link', { name: 'Enter your name.' }).click();
  await expect(page.getByLabel(/Your name/)).toBeFocused();
  await expect(page.getByLabel(/Your name/)).toHaveAttribute('aria-invalid', 'true');

  await page.getByLabel(/Your name/).fill('Amina');
  await page.getByLabel(/Describe the project/).fill('A booking system for a small clinic & its patients');
  const popup = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Continue in WhatsApp' }).click();
  const url = new URL((await popup).url());
  expect(url.origin + url.pathname).toBe('https://wa.me/15550100000');
  expect(url.searchParams.get('text')).toContain('Project: A booking system for a small clinic & its patients');

  await expect(page.getByRole('heading', { name: /not sent yet/ })).toBeFocused();
  await page.getByRole('button', { name: 'Change my answers' }).click();
  await expect(page.getByLabel(/Your name/)).toHaveValue('Amina');
});

test('the phone menu works with the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 700 });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  const toggle = page.getByRole('button', { name: 'Open menu' });
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#mobile-menu')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#mobile-menu')).toBeHidden();
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Enter');
  await page.locator('#mobile-menu').getByRole('link', { name: 'Services' }).click();
  await expect(page).toHaveURL('/services');
  await expect(page.locator('#mobile-menu')).toBeHidden();
});

test('the chosen theme survives a reload without a flash', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await page.getByLabel('Theme').selectOption('dark');
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.reload({ waitUntil: 'commit' });
  await expect(page.locator('html')).toHaveClass(/dark/);
  await expect(page.getByLabel('Theme')).toHaveValue('dark');
});

test('the site stays out of search engines until it is set live', async ({ page, request }) => {
  expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');
  expect(await (await request.get('/sitemap.xml')).text()).not.toContain('<loc>');
  await page.goto('/services/websites');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /noindex/);
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://website.example/services/websites');
});

test('unknown pages return 404 and security headers are set', async ({ request }) => {
  expect((await request.get('/services/unknown')).status()).toBe(404);
  const home = await request.get('/');
  expect(home.status()).toBe(200);
  expect(home.headers()['content-security-policy']).toContain("frame-ancestors 'none'");
  expect(home.headers()['x-content-type-options']).toBe('nosniff');
  expect((await request.get('/api/v1/health')).status()).toBe(200);
});
