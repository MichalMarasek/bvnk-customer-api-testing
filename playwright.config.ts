import { defineConfig } from '@playwright/test';
import { loadEnvironmentFiles, resolveEnvironment } from './src/config/environment';

loadEnvironmentFiles();

const activeEnvironment = resolveEnvironment();

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results/results.json' }],
  ],
  use: {
    baseURL: activeEnvironment.baseURL,
    extraHTTPHeaders: {
      Accept: 'application/json',
    },
    trace: 'retain-on-failure',
    screenshot: 'off',
  },
  metadata: {
    environment: activeEnvironment.name,
    environmentLabel: activeEnvironment.label,
    baseURL: activeEnvironment.baseURL,
  },
  timeout: 60_000,
  expect: {
    timeout: 15_000,
  },
});
