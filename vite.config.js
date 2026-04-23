import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  server: {
    port: 5180,
    host: '127.0.0.1',
    strictPort: true,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        products: resolve(__dirname, 'products.html'),
        modules: resolve(__dirname, 'modules.html'),
        industry: resolve(__dirname, 'industry.html'),
        contacts: resolve(__dirname, 'contacts.html'),
      },
    },
  },
});
