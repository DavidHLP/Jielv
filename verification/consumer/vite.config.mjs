import {defineConfig} from 'vite';
import vue from '@vitejs/plugin-vue';
import {svelte} from '@sveltejs/vite-plugin-svelte';
import {transformAsync} from '@babel/core';
import {needsLinking} from '@angular/compiler-cli/linker';
import angularLinker from '@angular/compiler-cli/linker/babel';

const linkAngularLibraries = {
  name: 'angular-aot-linker',
  apply: 'build',
  enforce: 'pre',
  async transform(code, id) {
    if (!id.includes('/node_modules/') || !/\.m?js$/.test(id) || !needsLinking(id, code)) {
      return;
    }
    const linked = await transformAsync(code, {
      filename: id,
      babelrc: false,
      configFile: false,
      compact: true,
      plugins: [[angularLinker, {sourceMapping: false}]],
    });
    return {code: linked.code, map: null};
  },
  generateBundle(_options, bundle) {
    for (const output of Object.values(bundle)) {
      if (output.type !== 'chunk') continue;
      for (const [id, module] of Object.entries(output.modules)) {
        if (id.includes('/node_modules/@angular/compiler/') && module.renderedLength > 0) {
          this.error('The Angular AOT consumer bundled the runtime compiler.');
        }
      }
    }
  },
};

export default defineConfig({
  base: './',
  plugins: [linkAngularLibraries, vue(), svelte()],
  define: {
    ngDevMode: 'false',
    ngJitMode: 'false',
  },
  build: {
    minify: false,
    reportCompressedSize: false,
  },
});
