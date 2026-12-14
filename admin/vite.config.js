import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

const envDir = fileURLToPath(new URL('../', import.meta.url));

export default defineConfig(({ mode }) => {
  const { API_URL } = loadEnv(mode, envDir, 'API_');

  return {
    plugins: [react()],
    base: './',
    envDir,
    server: {
      host: '127.0.0.1',
      port: 5173,
      strictPort: true,
      proxy: { '/api': API_URL || 'http://127.0.0.1:4000' },
    },
    preview: {
      port: 5173,
    },
  };
});
