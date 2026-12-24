import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const seedPath = path.join(repoRoot, 'database', 'books.seed.json');
const publicDir = path.join(repoRoot, 'apps', 'web', 'public');
const booksImagesDir = path.join(publicDir, 'images', 'books');

const seed = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
fs.mkdirSync(booksImagesDir, { recursive: true });

let copied = 0;
let missingSource = 0;
let nullCover = 0;

for (const book of seed.books) {
  if (!book.cover_url) {
    nullCover++;
    continue;
  }

  const destRel = book.cover_url.replace(/^\//, '');
  const destPath = path.join(publicDir, destRel);

  if (book._sourceImage) {
    const srcPath = path.join(repoRoot, book._sourceImage);
    if (!fs.existsSync(srcPath)) {
      console.error(`[covers] Missing source image for ${book.id}: ${srcPath}`);
      missingSource++;
      continue;
    }
    fs.copyFileSync(srcPath, destPath);
    copied++;
  } else if (!fs.existsSync(destPath)) {
    console.error(`[covers] Cover URL set for ${book.id} without file: ${destPath}`);
    missingSource++;
  }
}

console.log(
  `[covers] Sync complete: copied=${copied}, nullCover=${nullCover}, missing=${missingSource}`
);
if (missingSource > 0) {
  process.exit(1);
}
