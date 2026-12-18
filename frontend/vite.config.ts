import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const allowedHosts = [
  'carefree-enthusiasm-production-bbe3063e.up.railway.app',
  '.up.railway.app',
];

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    allowedHosts,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  preview: {
    host: true,
    allowedHosts,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});

