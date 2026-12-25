import { expect, test } from '@playwright/test';

test('search, add and prepare an order without contacting WhatsApp', async ({ page, context }) => {
  await context.route('https://wa.me/**', (route) => route.abort());
  await page.goto('/');
  await expect(page.getByRole('link', { name: /question on WhatsApp/ })).toHaveAttribute(
    'href',
    /^https:\/\/wa.me\/\d+$/
  );
  await page.getByLabel('Search by title').fill('computer');
  await page.getByLabel('Sort by').selectOption('price_asc');
  await expect(page.locator('.book h2').first()).toContainText(/computer/i);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true
  );
  await page.locator('.book .add-btn').first().click();
  await page.getByRole('button', { name: 'Cart (1)' }).click();
  await page.getByLabel('Full name').fill('Test Customer');
  await page.getByLabel('Phone number').fill('03000000000');
  await page.getByLabel('Delivery address').fill('Test Street, Lahore');
  await page.getByRole('button', { name: 'Order on WhatsApp' }).click();
  const link = page.getByRole('link', { name: /If WhatsApp/ });
  await expect(link).toHaveAttribute('href', /^https:\/\/wa.me\/\d+\?text=/);
  const message = new URL((await link.getAttribute('href'))!).searchParams.get('text');
  expect(message).toMatch(/computer/i);
  expect(message).toContain('Grand total: Rs');
  expect(message).toContain('Test Street, Lahore');
});
