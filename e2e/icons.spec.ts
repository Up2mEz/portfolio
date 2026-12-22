import { expect, test } from '@playwright/test';

for (const path of ['/en', '/th']) {
  test(`${path} links the TS icons and every file loads`, async ({ page, request }) => {
    await page.goto(path);
    const hrefs = await page
      .locator('link[rel="icon"], link[rel="apple-touch-icon"]')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
    expect(hrefs).toEqual(
      expect.arrayContaining(['/favicon.ico', '/icon-ts.svg', '/apple-touch-icon.png']),
    );
    for (const href of hrefs) {
      const response = await request.get(href);
      expect(response.status(), href).toBe(200);
      expect(response.headers()['content-type'], href).toContain('image/');
    }
  });
}
