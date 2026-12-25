import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  // テストごとに Chromium を 1 つ起動するので、数を抑える
  workers: 4,
  reporter: 'list',
  timeout: 20_000
});
