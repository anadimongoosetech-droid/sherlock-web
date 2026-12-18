import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In development the Vite dev server (port 5173) forwards /api calls to the
// Node server (port 3000). In production the Node server serves everything.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, proxy: { '/api': 'http://localhost:3000' } },
});
