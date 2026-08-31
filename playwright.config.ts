import { defineConfig, devices } from '@playwright/test';

const BASE_URL = 'http://localhost:5173';

export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL: BASE_URL,
  },
  // 데스크톱 전용 서비스라 모바일 뷰포트 프로젝트를 두지 않는다 (plan_spec §1)
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'pnpm dev',
    url: BASE_URL,
    reuseExistingServer: !process.env.CI,
  },
});
