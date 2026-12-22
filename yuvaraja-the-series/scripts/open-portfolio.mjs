// Writes "Open Portfolio.html" in the project root: the built page, pointed into dist/, so it can be double-clicked.
import { readFileSync, writeFileSync } from 'node:fs';

const html = readFileSync('dist/index.html', 'utf8');
writeFileSync('Open Portfolio.html', html.replace('<head>', '<head>\n    <base href="dist/" />'));
console.log('Open Portfolio.html written');
