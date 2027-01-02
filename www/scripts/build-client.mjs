import * as esbuild from 'esbuild';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

await esbuild.build({
  entryPoints: [path.join(rootDir, 'src', 'firebase-client.js')],
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['es2020', 'safari15'],
  outfile: path.join(rootDir, 'js', 'firebase-cloud.bundle.js'),
  define: {
    'process.env.NODE_ENV': '"production"'
  }
});

console.log('Built js/firebase-cloud.bundle.js successfully.');
