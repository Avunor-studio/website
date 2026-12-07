import { readFileSync, readdirSync, mkdirSync, writeFileSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';
import './generate-service-pages.mjs';

const types = {
  html: 'text/html; charset=utf-8',
  css: 'text/css; charset=utf-8',
  js: 'text/javascript; charset=utf-8',
  svg: 'image/svg+xml',
  txt: 'text/plain; charset=utf-8',
  md: 'text/markdown; charset=utf-8',
  json: 'application/json; charset=utf-8',
  xml: 'application/xml; charset=utf-8',
  png: 'image/png',
};

function collectPublicFiles(dir, prefix = '') {
  const entries = [];
  for (const name of readdirSync(dir)) {
    const fullPath = join(dir, name);
    const route = prefix + '/' + name;
    if (statSync(fullPath).isDirectory()) {
      entries.push(...collectPublicFiles(fullPath, route));
    } else {
      const extension = name.split('.').pop();
      const binary = extension === 'png';
      entries.push([
        route,
        {
          body: readFileSync(fullPath, binary ? 'base64' : 'utf8'),
          type: types[extension] || 'application/octet-stream',
          ...(binary ? { encoding: 'base64' } : {}),
        },
      ]);
    }
  }
  return entries;
}

const assets = Object.fromEntries(collectPublicFiles('public'));
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/server', { recursive: true });
mkdirSync('dist/.openai', { recursive: true });
writeFileSync('dist/server/index.js', 'const ASSETS = ' + JSON.stringify(assets) + ';\n' + readFileSync('worker.mjs', 'utf8'));
writeFileSync('dist/.openai/hosting.json', readFileSync('.openai/hosting.json'));
