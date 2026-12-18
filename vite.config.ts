import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// If you deploy to GitHub Pages under https://<user>.github.io/<repo>/,
// set `base: '/<repo>/'` below. The router reads it automatically.
export default defineConfig({
  plugins: [react()],
});
