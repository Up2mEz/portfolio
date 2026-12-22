import { expect, test, type Page } from '@playwright/test';

const BLOCKS = 'main :is(h1, h2, h3, p, li, figure)';

async function scrollTo(page: Page, y: number) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
  await expect.poll(() => page.evaluate(() => Math.round(window.scrollY))).toBe(y);
}

/** Clicks by coordinates: locator.click() can scroll the page first, which would hide the bug. */
async function switchLanguage(page: Page) {
  const box = await page.locator('header a[hreflang]:visible').boundingBox();
  if (!box) throw new Error('language switch is not visible');
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
}

const blockNearHeader = (page: Page) =>
  page.evaluate((selector) => {
    const tops = [...document.querySelectorAll(selector)].map((el) => el.getBoundingClientRect().top);
    const index = tops.reduce((best, top, i) => (Math.abs(top - 80) < Math.abs((tops[best] ?? Infinity) - 80) ? i : best), 0);
    return { index, top: tops[index] ?? 0 };
  }, BLOCKS);

for (const [from, to, y] of [
  ['/en/work/thai-ncd-rag', '/th/work/thai-ncd-rag', 1500],
  ['/th/work/parking-guidance', '/en/work/parking-guidance', 1100],
  ['/en', '/th', 2400],
] as const) {
  test(`keeps the reading position: ${from} to ${to}`, async ({ page }) => {
    await page.goto(from);
    await page.evaluate(() => document.fonts.ready);
    await scrollTo(page, y);
    const before = await blockNearHeader(page);

    await switchLanguage(page);
    await expect(page).toHaveURL(new RegExp(`${to}$`));

    // 16px of slack: the other language can load its font late and rewrap a line.
    await expect
      .poll(async () => Math.abs((await page.locator(BLOCKS).nth(before.index).evaluate((el) => el.getBoundingClientRect().top)) - before.top))
      .toBeLessThan(16);
  });
}

test('scroll-in animations still work after a language switch', async ({ page }) => {
  await page.goto('/en');
  await switchLanguage(page);
  await expect(page).toHaveURL(/\/th$/);

  const contact = page.locator('#contact [data-reveal]').first();
  await expect(contact).toHaveCSS('opacity', '0');
  await contact.evaluate((el) => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
  await expect(contact).toHaveCSS('opacity', '1');
});

test('nothing on screen disappears when the language changes', async ({ page }) => {
  await page.goto('/en/work/thai-ncd-rag');
  await scrollTo(page, 900);
  await switchLanguage(page);
  await expect(page).toHaveURL(/\/th\//);
  await page.waitForTimeout(150);
  const hidden = await page.evaluate(
    () =>
      [...document.querySelectorAll('[data-reveal]')].filter((el) => {
        const { top, bottom } = el.getBoundingClientRect();
        return top < window.innerHeight * 0.9 && bottom > 0 && Number(getComputedStyle(el).opacity) < 1;
      }).length,
  );
  expect(hidden).toBe(0);
});
