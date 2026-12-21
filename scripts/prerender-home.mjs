import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const serverOutput = await mkdtemp(join(process.cwd(), '.prerender-'));
try {
  await build({
    publicDir: false,
    build: {
      ssr: 'src/entry-prerender.tsx',
      outDir: serverOutput,
      rollupOptions: { output: { entryFileNames: 'home.mjs' } },
    },
  });

  const { renderHome } = await import(pathToFileURL(join(serverOutput, 'home.mjs')).href);
  const htmlPath = 'dist/index.html';
  const html = await readFile(htmlPath, 'utf8');
  const marker = '<!--prerender-home-->';
  if (!html.includes(marker)) {
    throw new Error('The homepage template is missing its prerender marker.');
  }
  await writeFile(htmlPath, html.replace(marker, () => renderHome()));
} finally {
  await rm(serverOutput, { recursive: true, force: true });
}
