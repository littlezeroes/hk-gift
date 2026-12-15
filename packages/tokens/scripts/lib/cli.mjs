/* Reads the process entry point; writes nothing.
 * Implements ARCHITECTURE §4.5 import-safe publisher entry points. */
import { existsSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
export function isMain(url) {
  return (
    process.argv[1] && existsSync(process.argv[1]) && realpathSync(process.argv[1]) === fileURLToPath(url)
  );
}
