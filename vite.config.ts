import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/syed-abdullah-portfolio/',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          charts: ['recharts', 'd3'],
          motion: ['framer-motion'],
        },
      },
    },
  },
});
