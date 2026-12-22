import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

rmSync('docs', { recursive: true, force: true });
mkdirSync('docs');
cpSync('public', 'docs', { recursive: true });
cpSync('src/index.html', 'docs/index.html');
await build({
  entryPoints: ['src/app.js', 'src/ai.js', 'src/app.css'], outdir: 'docs', bundle: true, format: 'esm',
  minify: true, target: 'chrome110', external: ['./ai.js', '*.woff2', '*.webp'], logLevel: 'warning',
});
const files = readdirSync('docs').filter((f) => !f.endsWith('.txt')).sort();
const hash = createHash('sha256');
for (const f of files) hash.update(f).update(readFileSync(join('docs', f)));
writeFileSync('docs/sw.js', readFileSync('src/sw.js', 'utf8')
  .replace('__VERSION__', hash.digest('hex').slice(0, 10))
  .replace('__FILES__', JSON.stringify(['./', ...files.filter((f) => f !== 'index.html')])));
writeFileSync('docs/.nojekyll', '');
console.log('docs/ prêt');

if (process.argv.includes('--serve')) {
  const port = Number(process.env.PORT) || 5180;
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
  createServer((q, r) => {
    const p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
    const f = join('docs', p === '/' ? 'index.html' : p);
    if (!f.startsWith('docs') || !existsSync(f) || !extname(f)) { r.writeHead(404).end(); return; }
    r.writeHead(200, { 'content-type': types[extname(f)] || 'application/octet-stream', 'cache-control': 'no-cache' }).end(readFileSync(f));
  }).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
}
