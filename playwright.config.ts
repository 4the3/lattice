import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  use: { baseURL: 'http://127.0.0.1:4217', trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npm exec --workspace @lattice/web -- ng serve --host 127.0.0.1 --port 4217',
    url: 'http://127.0.0.1:4217',
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
