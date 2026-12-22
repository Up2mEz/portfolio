import { expect, test } from '@playwright/test';

for (const path of ['/en', '/th', '/en/work/thai-ncd-rag', '/th/work/kaggle-tabular']) {
  test(`${path} has no horizontal scroll and no script errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(path);
    await expect(page.locator('h1')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}
