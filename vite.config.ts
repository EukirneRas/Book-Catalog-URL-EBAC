import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/crudapi': {
        target: 'https://crudcrud.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/crudapi/, '/api'),
        secure: true,
      },
    },
  },
});