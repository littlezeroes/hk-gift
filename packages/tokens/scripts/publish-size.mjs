/* Reads size.tokens.json and dependencies; writes generated size outputs.
 * Implements ARCHITECTURE §3 and §7; --check verifies without writing. */
import { publish } from './geometry.mjs';
await publish('size', process.argv.includes('--check'));
