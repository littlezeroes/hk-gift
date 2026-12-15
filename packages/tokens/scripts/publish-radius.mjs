/* Reads radius.tokens.json and dependencies; writes generated radius outputs.
 * Implements ARCHITECTURE §3 and §7; --check verifies without writing. */
import { publish } from './geometry.mjs';
await publish('radius', process.argv.includes('--check'));
