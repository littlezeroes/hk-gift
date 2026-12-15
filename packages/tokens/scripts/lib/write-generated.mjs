/* Writes deterministic generated content, or compares it with disk in --check mode.
 * Implements ARCHITECTURE §4.5 and §7 for token publishers. */
import { mkdir, readFile, writeFile } from 'node:fs/promises';

export async function writeGenerated(path, content, check = false) {
  let actual;
  try {
    actual = await readFile(path, 'utf8');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    if (check) throw new Error(`Missing generated output: ${path.pathname}`);
  }
  if (actual === content) return;
  if (check) throw new Error(`Generated drift: ${path.pathname}`);
  await mkdir(new URL('./', path), { recursive: true });
  await writeFile(path, content);
}

export const header = '/* GENERATED — do not edit */\n';
export async function writeGeneratedFiles(files, check = false) {
  const output = new URL('../../generated/', import.meta.url);
  for (const [name, content] of Object.entries(files)) {
    await writeGenerated(new URL(name, output), content, check);
  }
}
