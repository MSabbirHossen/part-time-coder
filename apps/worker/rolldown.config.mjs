import { defineConfig } from 'rolldown';

// Workspace packages export raw TypeScript, which Node cannot load at runtime,
// so they are bundled into one self-contained file.
export default defineConfig({
  input: 'src/main.ts',
  platform: 'node',
  output: {
    file: 'dist/main.js',
    format: 'cjs',
    sourcemap: true,
  },
});
