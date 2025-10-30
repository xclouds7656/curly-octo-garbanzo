import { defineConfig } from 'vite';
import { resolve } from 'path';

const rootFiles = {
  main: resolve(__dirname, 'index.html'),
  about: resolve(__dirname, 'about.html'),
  contact: resolve(__dirname, 'contact.html'),
};

export default defineConfig({
  server: {
    open: true,
  },
  build: {
    rollupOptions: {
      input: rootFiles,
    },
  },
});
