import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import {execFileSync}from'node:child_process';
fs.mkdirSync('.cache',{recursive:true});const temp=fs.mkdtempSync('.cache/canonical-');
try{
 for(const dir of ['tokens','scripts'])fs.cpSync(''+dir,path.join(temp,dir),{recursive:true});
 execFileSync(process.execPath,['scripts/build-tokens.mjs'],{cwd:temp,stdio:'pipe'});
 execFileSync(process.execPath,['scripts/build-component-tokens.mjs'],{cwd:temp,stdio:'pipe'});
 for(const f of ['generated.ts','components.generated.ts'])assert.equal(fs.readFileSync(path.join(temp,'src/tokens',f),'utf8'),fs.readFileSync('src/tokens/'+f,'utf8'),`Stale canonical ${f}; run npm run canonical:generate`);
 execFileSync(process.execPath,['scripts/canonical-tokens.mjs','--check'],{stdio:'inherit'});
 console.log('Canonical source regeneration and CSS unit representations match checked outputs.');
}finally{fs.rmSync(temp,{recursive:true,force:true})}
