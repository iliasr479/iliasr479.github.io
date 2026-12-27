// Runs after every build:
// 1. shrinks uploaded photos and removes hidden data such as GPS location from the published copy
// 2. serves the CV chosen in "Your details" at one address that never changes
import { copyFile, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const root = join(import.meta.dirname, '..');
const dist = join(root, 'dist');

const uploads = join(dist, 'uploads');
// Files in public/uploads that wait for a decision. They stay in the repository but are left out of the website.
const held = ['ws2-sheet.webp'];
for (const name of held) await rm(join(uploads, name), { force: true });
for (const name of existsSync(uploads) ? await readdir(uploads, { recursive: true }) : []) {
  if (!/\.(jpe?g|png|webp|avif)$/i.test(name)) continue;
  const file = join(uploads, name);
  const image = sharp(await readFile(file)).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true });
  await writeFile(file, await image.toBuffer());
}

const { cvPdf } = JSON.parse(await readFile(join(root, 'src/data/profile.json'), 'utf8'));
if (cvPdf) {
  await copyFile(join(dist, cvPdf), join(dist, 'ilias-ahmad-cv.pdf'));
  console.log(`CV: ${cvPdf}`);
}
