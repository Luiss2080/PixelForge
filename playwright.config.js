import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  timeout: 45000,
  use: { baseURL: 'http://127.0.0.1:50402', headless: true },
  webServer: {
    command: 'npx vite --host 127.0.0.1 --port 50402',
    url: 'http://127.0.0.1:50402',
    reuseExistingServer: false,
    timeout: 60000,
  },
});
