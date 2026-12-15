import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {scanBindingFiles,auditBindings} from './runtime-bindings.mjs';
test('binding evidence ignores comments, strings, lookalike imports and shadowed aliases',()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'vsp-binding-'));
 try {
  const file=path.join(dir,'fixture.tsx');
  fs.writeFileSync(file,`import {componentTokens as canonical} from '@vsp/tokens/components';
import {componentTokens as fake} from 'other-package';
import {space} from '@vsp/tokens/generated';
const b=canonical.button;
const gap=space.space1;
const real=b.rootMaxWidth;
const exact=canonical['button']['r'];
// b.commentOnly
const text='b.stringOnly';
function shadow(b:{shadowOnly:number}){return b.shadowOnly;}
const wrong=fake.button.wrongImport;
`);
  const evidence=scanBindingFiles([file],dir);
  assert.deepEqual(evidence.filter(x=>x.id).map(x=>x.id).sort(),['button.r','button.rootMaxWidth']);
  const contract={tokens:{button:{r:{},rootMaxWidth:{}}}};
  const bindings={'button.r':{file:'fixture.tsx',expression:'b.r'}};
  const audit=auditBindings(contract,bindings,evidence);
  assert.equal(audit.counts.matched,0); // b.r must not match b.rootMaxWidth or another expression.
  assert.equal(audit.counts.different,1);
  const aliasContract={tokens:{textButton:{rootGap:{ref:'space.space1'},rootPadding:{ref:'space.space0'}}}};
  const aliasBinding={file:'fixture.tsx',expression:'space.space1',kind:'foundation-alias',ref:'space.space1'};
  const aliases=auditBindings(aliasContract,{'textButton.rootGap':aliasBinding,'textButton.rootPadding':aliasBinding},evidence);
  assert.equal(aliases.counts.matched,1);
  assert.equal(aliases.counts.different,1);
  assert.equal(aliases.matched[0].id,'textButton.rootGap');
 } finally {fs.rmSync(dir,{recursive:true,force:true});}
});
test('CSS evidence requires a real consumer and exact generated canonical target',()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'vsp-css-binding-'));try{
 const file=path.join(dir,'field.tsx'),css=path.join(dir,'field.css');fs.writeFileSync(file,`const prose='var(--component-test-height)'; // var(--vsp-component-field-commentOnly)
 export const Field=()=> <div className="min-h-[var(--component-test-height)]" style={{height:'var(--vsp-component-field-height)'}}/>;`);
 fs.writeFileSync(css,`/* var(--vsp-component-field-commentOnly) */ .a{content:"var(--vsp-component-field-proseOnly)";height:var(--vsp-component-field-height);}`);
 const registry=[{file:path.relative(new URL('..',import.meta.url).pathname,file),legacy:'component-test-height',role:'field.height'}];
 // Explicit absolute consumer paths avoid percent-encoded workspace paths.
 registry[0].file=file;
 const options={cssAliases:registry,generatedCss:':root{--component-test-height:calc(var(--vsp-component-field-height,58) * 1px)}'};
 const evidence=scanBindingFiles([file,css],dir,options);assert.equal(evidence.filter(e=>e.kind==='css-canonical-alias').length,1);assert.ok(evidence.every(e=>e.id==='field.height'));
 const mismatch=scanBindingFiles([file],dir,{...options,generatedCss:':root{--component-test-height:var(--vsp-component-field-heightWrong)}'});assert.equal(mismatch.filter(e=>e.kind==='css-canonical-alias').length,0);
 }finally{fs.rmSync(dir,{recursive:true,force:true})}
});
