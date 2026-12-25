import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import { svelte, vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { svelteTesting } from '@testing-library/svelte/vite';
import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';

const svelteOptions = {
  preprocess: vitePreprocess(),
  compilerOptions: { runes: true }
};

export default defineConfig(({ command }) => {
  const isTest = Boolean(process.env.VITEST);
  // 拡張機能の配布物は SvelteKit のアプリではなく、popup と service worker が読み込む ES モジュールなので、build では svelte() だけを使う
  const isLibrary = command === 'build' || isTest;

  return {
    plugins: [
      isLibrary
        ? svelte({ ...svelteOptions, configFile: false })
        : sveltekit({ ...svelteOptions, adapter: adapter() }),
      isTest && svelteTesting()
    ],
    build: {
      lib: {
        // Svelte のランタイムは読み込み時に window を参照するので、service worker 用は UI と分ける
        entry: {
          mce: resolve(import.meta.dirname, 'src/lib/index.ts'),
          background: resolve(import.meta.dirname, 'src/lib/background.ts')
        },
        formats: ['es'],
        cssFileName: 'mce'
      },
      rolldownOptions: {
        output: { chunkFileNames: '[name].js' }
      },
      outDir: 'dist'
    },
    test: {
      environment: 'jsdom',
      include: ['tests/unit/**/*.test.ts'],
      setupFiles: ['tests/unit/setup.ts'],
      restoreMocks: true
    }
  };
});
