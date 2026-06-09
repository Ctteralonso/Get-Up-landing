import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        gym: resolve(__dirname, 'gym.html'),
        companies: resolve(__dirname, 'companies.html'),
        podcast: resolve(__dirname, 'podcast.html'),
        about: resolve(__dirname, 'about.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
});
