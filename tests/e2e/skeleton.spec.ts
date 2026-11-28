import { expect, test } from '@playwright/test';

test('the frontend starts without an API or database', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Lattice skeleton ready' })).toBeVisible();
  expect(errors).toEqual([]);
});
