import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Supports both custom domain ('/') on GitHub Pages / Cloudflare Pages
// and subpath deployments via VITE_BASE_PATH (e.g., '/mnshor-site/').
const base = process.env.VITE_BASE_PATH || './';

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
});
