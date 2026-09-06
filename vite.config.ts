import { fileURLToPath, URL } from 'node:url';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import { defineConfig } from 'vitest/config';

// https://vite.dev/config/
export default defineConfig({
  // tanstackRouter는 반드시 react() 이전에 위치해야 한다
  plugins: [
    tanstackRouter({ target: 'react', autoCodeSplitting: true }),
    react(),
    tailwindcss(),
    // 다색 아이콘: 색을 일괄 currentColor로 바꾸지 않는다 (소스에 박힌 currentColor/흰색 그대로)
    svgr({
      include: '**/icons/multicolor/**/*.svg?react',
      // vite-plugin-svgr는 기본적으로 jsx 플러그인만 태우므로 svgo를 명시해야 svgoConfig가 적용된다
      svgrOptions: {
        plugins: ['@svgr/plugin-svgo', '@svgr/plugin-jsx'],
        svgoConfig: {
          plugins: [
            {
              name: 'preset-default',
              params: { overrides: { removeViewBox: false } },
            },
          ],
        },
      },
    }),
    // 단색 아이콘: 모든 fill/stroke 색을 currentColor로 치환 → 부모 text-* 색 상속
    // icons/ 하위만 대상 (그라디언트·로고 등 다른 SVG는 URL import로만 쓴다)
    svgr({
      include: '**/icons/**/*.svg?react',
      exclude: '**/icons/multicolor/**',
      svgrOptions: {
        plugins: ['@svgr/plugin-svgo', '@svgr/plugin-jsx'],
        svgoConfig: {
          plugins: [
            {
              name: 'preset-default',
              params: {
                overrides: {
                  removeViewBox: false,
                  convertColors: { currentColor: true },
                },
              },
            },
          ],
        },
      },
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    // 단위 테스트는 대상 파일과 같은 폴더의 __tests__/에만 둔다 (plan_spec §11)
    include: ['src/**/__tests__/**/*.test.{ts,tsx}'],
  },
});
