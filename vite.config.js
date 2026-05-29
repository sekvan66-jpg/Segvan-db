import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    target: 'es2019',
    outDir: 'dist',
    assetsInlineLimit: 0
  },
  optimizeDeps: {
    // onnxruntime inside imgly ships its own wasm; let it load as-is
    exclude: ['@imgly/background-removal']
  },
  server: { host: true }
});
