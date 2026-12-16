import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const previewHosts = process.env.VITE_PREVIEW_HOSTS?.split(',').filter(Boolean);

export default defineConfig({
  plugins: [react()],
  server: previewHosts?.length ? { allowedHosts: previewHosts } : undefined,
  preview: previewHosts?.length ? { allowedHosts: previewHosts } : undefined,
});
