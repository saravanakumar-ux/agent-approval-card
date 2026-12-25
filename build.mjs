import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';
const out = await build({ entryPoints: ['demo/main.tsx'], bundle: true, minify: true, format: 'iife', write: false, define: { 'process.env.NODE_ENV': '"production"' } });
const js = out.outputFiles[0].text;
const css = readFileSync('src/styles.css', 'utf8');
writeFileSync('index.html', `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Agent approval card · demo</title>\n<style>body{margin:0;background:#f6f7f9}@media (prefers-color-scheme: dark){body{background:#0d0f13;color:#eceef2}}\n${css}</style></head><body><div id="root"></div><script>${js}</script></body></html>\n`);
console.log('built index.html');
