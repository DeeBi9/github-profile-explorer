import { test, expect } from '@playwright/test';

test('search for a user and explore their repositories', async ({ page }) => {
  await page.goto('/');

  // Verify welcome state
  await expect(page.locator('.welcome-message')).toBeVisible();

  // Search for a user
  await page.fill('.search-input', 'facebook');
  await page.click('.search-button');

  // Wait for profile to load
  await expect(page.locator('.profile-card')).toBeVisible({ timeout: 30000 });
  await expect(page.locator('.profile-name')).toContainText('Meta');

  // Verify repository list renders
  await expect(page.locator('.repo-list')).toBeVisible({ timeout: 15000 });
  await expect(page.locator('.repo-card').first()).toBeVisible();

  // Verify recent searches updated
  await expect(page.locator('.recent-search-chip')).toContainText('facebook');

  // Change sort to Name ascending
  await page.click('.sort-button');
  // Click Name sort button (third sort button: Stars, Name, Updated)
  const sortButtons = page.locator('.sort-button');
  await sortButtons.nth(1).click();
  await expect(sortButtons.nth(1)).toHaveClass(/sort-button--active/);

  // Expand a repository
  const firstRepo = page.locator('.repo-card').first();
  const repoName = await firstRepo.locator('.repo-name').textContent();
  await firstRepo.click();

  // Wait for details to load
  await expect(page.locator('.repo-details')).toBeVisible({ timeout: 15000 });
  await expect(page.locator('.repo-detail-item').first()).toBeVisible();

  // Verify language chart rendered
  await expect(page.locator('.language-chart')).toBeVisible();

  // Click recent search chip to re-search
  await page.locator('.recent-search-chip').click();
  await expect(page.locator('.profile-card')).toBeVisible({ timeout: 30000 });
});
