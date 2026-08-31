import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { resolveSiteBase } from './scripts/site-base.mjs';

const rootDir = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  // No GitHub Actions, o nome real do repositório vira o subdiretório.
  // Assim o projeto continua funcionando mesmo se o repositório for renomeado.
  base: resolveSiteBase(),
  build: {
    rollupOptions: {
      input: {
        main: resolve(rootDir, 'index.html'),
        franguinn: resolve(rootDir, 'franguinn/index.html'),
        hamburguinn: resolve(rootDir, 'hamburguinn/index.html'),
        cardapio: resolve(rootDir, 'cardapio/index.html'),
        sobre: resolve(rootDir, 'sobre/index.html'),
        contato: resolve(rootDir, 'contato/index.html'),
      },
    },
  },
});
