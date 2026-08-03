// Restores index.html to the SOURCE entry before every build.
//
// `npm run deploy` overwrites the root index.html with the built one, which points
// at a hashed bundle (/assets/index-*.js). If you then build again, Vite treats that
// prebuilt bundle as the entry and silently ignores everything in src/ — you get a
// stale build that looks successful. This runs as `prebuild`/`predev` so that trap
// can't fire.

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const indexPath = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'index.html');
const html = readFileSync(indexPath, 'utf8');

if (html.includes('src="/src/main.jsx"')) process.exit(0); // already the source entry

const restored = html
    .replace(/^\s*<script type="module" crossorigin src="\/assets\/[^"]+"><\/script>\n/m, '')
    .replace(/^\s*<link rel="stylesheet" crossorigin href="\/assets\/[^"]+">\n/m, '')
    .replace('  </body>', '    <script type="module" src="/src/main.jsx"></script>\n  </body>');

if (!restored.includes('src="/src/main.jsx"')) {
    console.error('restore-index: could not restore the source entry in index.html — fix it by hand.');
    process.exit(1);
}

writeFileSync(indexPath, restored);
console.log('restore-index: index.html reset to /src/main.jsx (was pointing at a built bundle)');
