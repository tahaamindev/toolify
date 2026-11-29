import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  /* Relative base keeps GitHub Pages (/toolify/) and subfolder hosting working. */
  base: './',
  plugins: [react()],
  server: { host: true },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        /* React runtime is cached separately from the app shell.
           Rolldown (Vite 8) requires the function form. */
        manualChunks(id) {
          if (/node_modules[/\\](?:react|react-dom|scheduler)[/\\]/.test(id)) return 'react';
          return undefined;
        }
      }
    }
  }
});
