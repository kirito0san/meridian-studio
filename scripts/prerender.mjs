import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createServer } from 'vite';

const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  const markup = renderToStaticMarkup(createElement(App));
  const indexPath = resolve(process.cwd(), 'dist/index.html');
  const html = await readFile(indexPath, 'utf8');

  if (!html.includes('<div id="root"></div>')) {
    throw new Error('Could not find the React root in dist/index.html');
  }

  await writeFile(indexPath, html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`));
  console.log('Prerendered landing page into dist/index.html');
} finally {
  await vite.close();
}
