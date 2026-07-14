import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        category: resolve(__dirname, 'category.html'),
        article: resolve(__dirname, 'article.html'),
        video: resolve(__dirname, 'video.html'),
        search: resolve(__dirname, 'search.html'),
      },
    },
  },
});
