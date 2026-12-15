import {execFileSync} from 'node:child_process';
execFileSync(process.execPath,['scripts/build-tokens.mjs'],{stdio:'inherit'});
execFileSync(process.execPath,['scripts/build-component-tokens.mjs'],{stdio:'inherit'});
execFileSync(process.execPath,['scripts/canonical-tokens.mjs'],{stdio:'inherit'});
