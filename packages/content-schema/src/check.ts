import { readdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { lessonManifestSchema } from './index.ts';

const root = fileURLToPath(new URL('../../../content/', import.meta.url));
let count = 0;
const ids = new Set<string>();
async function check(directory: string): Promise<void> {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await check(path);
    else if (entry.name.endsWith('.lesson.json')) {
      const lesson = lessonManifestSchema.parse(JSON.parse(await readFile(path, 'utf8')));
      if (ids.has(lesson.id)) throw new Error(`Duplicate lesson id: ${lesson.id}`);
      ids.add(lesson.id);
      count++;
    }
  }
}
await check(root);
console.log(`Validated ${count} lesson manifest(s). Public publishing remains disabled.`);
