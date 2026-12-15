/* Reads shadow.tokens.json and dependencies; writes generated single and multi-layer shadow outputs.
 * Implements ARCHITECTURE §3 and §7; --check verifies without writing. */
import { publish } from './geometry.mjs';
await publish('shadow', process.argv.includes('--check'));
