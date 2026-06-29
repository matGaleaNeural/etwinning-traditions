import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://etwinning-traditions.pages.dev',
  build: {
    assets: '_assets'
  }
});
