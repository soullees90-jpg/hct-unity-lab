import {readdir, readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';

// Some static renders insert NULs between Korean syllables at chunk boundaries.
for (const file of await readdir('build', {recursive: true})) {
  if (!file.endsWith('.html')) continue;
  const path = join('build', file);
  const html = await readFile(path, 'utf8');
  if (html.includes('\0')) await writeFile(path, html.replaceAll('\0', ''));
}
