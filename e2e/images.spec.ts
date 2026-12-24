import { expect, test } from '@playwright/test';
import { visibleProjects } from '../src/content/projects';

const withImages = visibleProjects.filter((p) => p.images?.length);

for (const p of withImages) {
  test(`${p.slug}: every screenshot loads with a description`, async ({ page }) => {
    await page.goto(`/en/work/${p.slug}`);
    const images = page.locator('article figure img');
    await expect(images).toHaveCount(p.images?.length ?? 0);
    for (const img of await images.all()) {
      await img.scrollIntoViewIfNeeded();
      await expect(img).toHaveAttribute('alt', /\S/);
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  });
}

test('cards on the home page load their screenshots', async ({ page }) => {
  await page.goto('/en');
  const images = page.locator('#work img');
  await expect(images).toHaveCount(withImages.flatMap((p) => p.images?.filter((i) => i.cover) ?? []).length);
  for (const img of await images.all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  }
});
