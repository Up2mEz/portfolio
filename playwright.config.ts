import { defineConfig, devices } from '@playwright/test';

const port = 4321;

/** End-to-end tests against the production build. Run `npm run build` first. */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: { baseURL: `http://localhost:${port}`, trace: 'on-first-retry' },
  projects: [
    { name: 'desktop-chrome', use: { ...devices['Desktop Chrome'] } },
    { name: 'iphone-safari', use: { ...devices['iPhone 13'] } },
  ],
  webServer: { command: `npm run start -- -p ${port}`, url: `http://localhost:${port}/en`, reuseExistingServer: !process.env.CI },
});
