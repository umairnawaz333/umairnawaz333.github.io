// Builds public/Muhammad-Umair-Nawaz-Resume.pdf from resume/resume.md.
//
// resume/resume.md is the single source of truth for the resume. Edit it, run
// `npm run resume`, then deploy — Vite copies public/ into dist/, and the deploy
// script copies dist/* to the repo root, so the PDF lands at
// https://umairnawaz333.github.io/Muhammad-Umair-Nawaz-Resume.pdf
//
// Rendering goes Markdown -> HTML -> headless Chrome -> PDF. Chrome is used
// instead of Puppeteer so the repo doesn't carry a ~300MB bundled Chromium.

import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(root, 'public', 'Muhammad-Umair-Nawaz-Resume.pdf');

const CHROME_CANDIDATES = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
];

function findChrome() {
    const found = CHROME_CANDIDATES.find((p) => {
        try {
            return statSync(p).isFile();
        } catch {
            return false;
        }
    });
    if (!found) {
        throw new Error(
            `No Chrome/Chromium found. Looked in:\n  ${CHROME_CANDIDATES.join('\n  ')}\n` +
                'Install Google Chrome, or set CHROME_PATH to a Chromium binary.'
        );
    }
    return found;
}

const chrome = process.env.CHROME_PATH || findChrome();
const markdown = readFileSync(join(root, 'resume', 'resume.md'), 'utf8');
const css = readFileSync(join(root, 'resume', 'resume.css'), 'utf8');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Muhammad Umair Nawaz — Full Stack Software Engineer — Resume</title>
<style>${css}</style>
</head>
<body>
${marked.parse(markdown)}
</body>
</html>`;

const tmp = mkdtempSync(join(tmpdir(), 'resume-'));
try {
    const htmlPath = join(tmp, 'resume.html');
    writeFileSync(htmlPath, html);

    execFileSync(
        chrome,
        [
            '--headless',
            '--disable-gpu',
            '--no-sandbox',
            '--no-pdf-header-footer',
            '--run-all-compositor-stages-before-draw',
            '--virtual-time-budget=2000',
            `--print-to-pdf=${OUT}`,
            `file://${htmlPath}`,
        ],
        { stdio: ['ignore', 'ignore', 'pipe'] }
    );
} finally {
    rmSync(tmp, { recursive: true, force: true });
}

const { size } = statSync(OUT);
console.log(`Wrote ${OUT} (${(size / 1024).toFixed(1)} KB)`);
