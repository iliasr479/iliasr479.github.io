// Runs after every build:
// 1. shrinks uploaded photos and removes hidden data such as GPS location from the published copy
// 2. makes the CV PDF from the CV page, so the two never disagree
import { createServer } from 'node:http';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, readdir, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import sharp from 'sharp';

const dist = join(import.meta.dirname, '..', 'dist');

const uploads = join(dist, 'uploads');
for (const name of existsSync(uploads) ? await readdir(uploads, { recursive: true }) : []) {
  if (!/\.(jpe?g|png|webp|avif)$/i.test(name)) continue;
  const file = join(uploads, name);
  const image = sharp(await readFile(file)).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true });
  await writeFile(file, await image.toBuffer());
}

const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find((p) => p && existsSync(p));
const pdf = join(dist, 'ilias-ahmad-cv.pdf');
if (!chrome) {
  console.warn('Chrome not found, so the saved copy of the CV PDF is used.');
} else {
  const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
  const server = createServer(async (req, res) => {
    let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (path.endsWith('/')) path += 'index.html';
    try {
      const body = await readFile(join(dist, path));
      res.writeHead(200, { 'Content-Type': types[extname(path)] ?? 'application/octet-stream' }).end(body);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  const profile = await mkdtemp(join(tmpdir(), 'cv-'));
  await promisify(execFile)(chrome, [
    '--headless=new', '--no-sandbox', '--disable-gpu', `--user-data-dir=${profile}`, '--no-pdf-header-footer',
    `--print-to-pdf=${pdf}`, '--virtual-time-budget=5000', `http://127.0.0.1:${server.address().port}/cv/`,
  ], { timeout: 60000 });
  server.close();
  console.log('CV PDF made from the CV page.');
}
