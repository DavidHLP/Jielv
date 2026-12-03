import {defineConfig} from 'vite';
import vue from '@vitejs/plugin-vue';
import {svelte} from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
  base: './',
  plugins: [vue(), svelte()],
  build: {
    minify: false,
    reportCompressedSize: false,
  },
});
