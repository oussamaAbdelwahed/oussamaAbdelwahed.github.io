import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  // the prerender script loads the server bundle with plain Node, so dependencies are bundled in
  ssr: { noExternal: true },
  test: { environment: 'jsdom', setupFiles: './src/test-setup.ts' },
});
