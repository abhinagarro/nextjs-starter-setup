import { expect, test } from '@playwright/test';

test('loads the starter home page', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: 'Sample Feature Page' }),
  ).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Enterprise Button' }),
  ).toBeVisible();
});
