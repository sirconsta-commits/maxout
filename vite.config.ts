import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import { swPlugin } from './scripts/sw-plugin';

export default defineConfig({
  base: './',
  plugins: [preact(), swPlugin()],
  build: { target: 'es2020', sourcemap: false, chunkSizeWarningLimit: 2500 },
  server: { port: 5173, strictPort: true },
  test: { environment: 'jsdom', globals: false, setupFiles: ['tests/setup.ts'] },
} as never);
