import { defineConfig } from '@playwright/test';

const port = 3100;

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e.ts',
  fullyParallel: true,
  workers: 4,
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  // Local runs use the installed Chrome. CI installs Playwright's own Chromium.
  use: { baseURL: `http://localhost:${port}`, channel: process.env.CI ? undefined : 'chrome', trace: 'retain-on-failure' },
  webServer: {
    command: `pnpm build && pnpm exec next start -p ${port}`,
    url: `http://localhost:${port}`,
    timeout: 120_000,
    env: {
      NEXT_PUBLIC_APP_URL: 'https://website.example',
      NEXT_PUBLIC_WHATSAPP_NUMBER: '15550100000',
      NEXT_PUBLIC_CONTACT_EMAIL: 'hello@website.example',
      NEXT_PUBLIC_SITE_LIVE: '',
    },
  },
});
