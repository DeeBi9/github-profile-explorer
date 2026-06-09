import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  timeout: 60000,
  retries: 1,
  use: {
    baseURL: 'http://localhost:5173',
    headless: true,
  },
  webServer: [
    {
      command: 'node src/index.js',
      cwd: '../server',
      port: 3001,
      reuseExistingServer: true,
    },
    {
      command: 'npm run dev',
      cwd: '../client',
      port: 5173,
      reuseExistingServer: true,
    },
  ],
});
