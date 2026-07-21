import { defineConfig, devices } from '@playwright/test';
import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';

if (existsSync('.env')) {
  loadEnvFile('.env');
}

/** treinaQA deve estar rodando (ex.: testes-automatizados-local → npm run treinaqa:start) */
const treinaQaBaseUrl = process.env.TREINAQA_BASE_URL || 'http://localhost:3000';

export default defineConfig({
  testDir: './playwright',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html', { open: 'never' }],
    ['list'],
  ],
  expect: { timeout: 60000 },
  use: {
    baseURL: treinaQaBaseUrl,
    actionTimeout: 60000,
    navigationTimeout: 40000,
    viewport: { width: 1080, height: 720 },
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  // Sem webServer aqui: consome treinaQA externo (local ou CI).
  projects: [
    {
      name: 'treinaqa',
      testMatch: /tests\/frontend\/treinaqa\/.*\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: treinaQaBaseUrl,
        storageState: undefined,
      },
    },
  ],
});
