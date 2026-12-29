import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://algopush.com', trailingSlash: 'ignore',
  build: { format: 'file', inlineStylesheets: 'never', assets: 'assets' }, // "file" keeps addresses such as /Leetcode/73-set-matrix-zeroes.html
  devToolbar: { enabled: false },
});
