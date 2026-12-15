/* Reads publisher filenames; runs spacing then sorted group publishers to write generated outputs.
 * Implements ARCHITECTURE §4.5 and §7; passes --check through to every generator. */
import { readdir } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
const directory = new URL('./', import.meta.url);
async function publisherFiles() {
  const groups = (await readdir(directory)).filter((name) => /^publish-(?!all).+\.mjs$/.test(name));
  return ['publish.mjs', ...groups.sort()];
}
function runPublisher(file) {
  const argumentsList = [new URL(file, directory).pathname, ...process.argv.slice(2)];
  const result = spawnSync(process.execPath, argumentsList, { stdio: 'inherit' });
  if (result.status) {
    process.exit(result.status);
  }
}
for (const file of await publisherFiles()) {
  runPublisher(file);
}
