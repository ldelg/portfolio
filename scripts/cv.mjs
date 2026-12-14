import { execFile } from 'node:child_process';
import { mkdir, readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, resolve } from 'node:path';
import { promisify } from 'node:util';

const root = resolve('dist/portfolio/browser');
const out = resolve('public/cv');
const chrome = process.env.CHROME_BIN ?? 'google-chrome';
const types = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
};

const server = createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const file = join(root, path.endsWith('/') ? `${path}index.html` : path);
  try {
    const body = await readFile(file);
    res
      .writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' })
      .end(body);
  } catch {
    res.writeHead(404).end();
  }
});

await new Promise((done) => server.listen(0, done));
await mkdir(out, { recursive: true });
const { port } = server.address();

for (const lang of ['en', 'it', 'es']) {
  const pdf = join(out, `luca-del-grosso-cv-${lang}.pdf`);
  await promisify(execFile)(chrome, [
    '--headless',
    '--disable-gpu',
    '--no-pdf-header-footer',
    '--virtual-time-budget=5000',
    `--print-to-pdf=${pdf}`,
    `http://localhost:${port}/${lang}/cv/`,
  ]);
  console.log(`${pdf}`);
}

server.close();
