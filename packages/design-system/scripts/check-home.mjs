import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
const manifest=read('snapshot-manifest.json');
const files=manifest.files.filter(file=>file.path.startsWith('src/react-dom/'));
const amendments=read('home-profile-amendments.json').amendments;
assert.equal(new Set(amendments.map(item=>item.path)).size,amendments.length,'Duplicate Home amendment');
for(const item of amendments)assert(files.some(file=>file.path===item.path),'Amendment outside extraction manifest: '+item.path);
let unchanged=0;const authorized=[];
for(const file of files) {
 const actual=crypto.createHash('sha256').update(fs.readFileSync(file.path)).digest('hex');
 const amendment=amendments.find(item=>item.path===file.path);
 if(amendment) {
  assert.equal(amendment.originalSha256,file.sha256,'Original provenance changed: '+file.path);
  assert.equal(actual,amendment.authorizedSha256,'Home modification differs from authorized revision: '+file.path);
  authorized.push({path:file.path,originalSha256:file.sha256,actualSha256:actual,authority:amendment.authority});
 } else {
  assert.equal(actual,file.sha256,'Unapproved Home modification: '+file.path);
  unchanged++;
 }
}
const report={total:files.length,unchanged,authorizedAmendments:authorized.length,amendments:authorized,note:'Amendments are explicit user-authorized source changes, not original-hash matches or Native parity. Screenshot synchronization is tracked by the parent session.'};
fs.writeFileSync('../../apps/design-system-docs/reports/home-provenance.json',JSON.stringify(report,null,2)+'\n');
console.log(`${unchanged}/${files.length} Home files retain original extraction hashes; ${authorized.length} explicit authorized amendment(s). Original manifest unchanged.`);
