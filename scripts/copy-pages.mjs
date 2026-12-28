// GitHub Pages only serves files that exist. Give every route its own copy of
// index.html (/contact -> contact.html) and use 404.html for unknown URLs.
import { copyFileSync, readFileSync } from 'node:fs';

const app = readFileSync('src/App.jsx', 'utf8');
const routes = [...app.matchAll(/<Route path="\/([\w-]+)"/g)].map(match => match[1]);

if (routes.length === 0) throw new Error('No routes found in src/App.jsx');

for (const page of [...routes, '404']) {
  copyFileSync('dist/index.html', `dist/${page}.html`);
}

console.log(`Created pages: ${routes.join(', ')}, 404`);
