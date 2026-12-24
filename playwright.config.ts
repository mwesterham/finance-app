import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/smoke',
  testMatch: '**/*.smoke.ts',
  timeout: 60000,
  workers: 1,
  retries: 0,
});
