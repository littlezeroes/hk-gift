import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import * as foundation from '../src/tokens/generated.ts';
const read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
const reports='../../apps/design-system-docs/reports';
const contract=read('tokens/components.json'),parity=read(reports+'/token-parity.json');
const bindings=new Map(parity.componentRuntimeBindings.matched.map(item=>[item.id,item]));
const kebab=s=>s.replace(/[A-Z]/g,c=>'-'+c.toLowerCase());
const overrides={homeIndicator:['screen'],interaction:['checkbox','radio','toggle'],squircle:['../shared/squircle'],tipBubble:['tip'],fieldShell:['text-field'],overlay:['dialog'],dateWheel:[],sheet:[],solid:[],slotPopup:[],glassLensWeb:[],topNavBar:[],keyboard:[],keyboardHeader:[],keyboardKey:[],transactionNote:[],onboarding:[],selectBox:[],nativeBlur:[],overlayMotion:[],decor:[]};
const helpers=new Set(['nativeBlur','overlayMotion','decor']);
const protectedOwners=new Set(['dialog','overlay','slotPopup']);
const resolve=(definition,mode)=>{
 if(!definition.ref)return definition.value;
 const env={...foundation,colors:foundation.themes[mode],metrics:foundation.themeMetrics[mode],text:mode==='gsm'?foundation.textGsm:foundation.text};
 return definition.ref.split('.').reduce((v,k)=>v[k],env);
};
const roles=[],owners=[];
for(const [owner,definitions] of Object.entries(contract.tokens)) {
 const candidates=(overrides[owner]??[kebab(owner)]).map(name=>path.normalize('../design-system/components/ui/'+name+'.tsx')).filter(file=>fs.existsSync(file));
 if(owner==='squircle')candidates.push('../design-system/components/shared/squircle.ts');
 const local=[];
 for(const [role,definition] of Object.entries(definitions)) {
  const id=owner+'.'+role,binding=bindings.get(id);
  const status=binding?'verified-static-binding':protectedOwners.has(owner)?'approved-dialog-preserve':helpers.has(owner)?'platform-helper-review':candidates.length?'existing-web-unbound':'missing-counterpart';
  const item={id,status,family:definition.family,ref:definition.ref??null,nativeSource:definition.source,resolved:Object.fromEntries(['light','dark','gsm'].map(mode=>[mode,resolve(definition,mode)])),candidateFiles:candidates,binding:binding??null};
  roles.push(item);local.push(item);
 }
 owners.push({owner,total:local.length,bound:local.filter(x=>x.binding).length,pending:local.filter(x=>!x.binding).length,candidateFiles:candidates,statusCounts:Object.fromEntries([...new Set(local.map(x=>x.status))].map(status=>[status,local.filter(x=>x.status===status).length]))});
}
const baseline=read(reports+'/parity-audit-runtime-baseline.json');
for(const [file,hash] of Object.entries(baseline))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join('../design-system',file))).digest('hex'),hash,'Runtime changed: '+file);
const correspondence=read('legacy/correspondence.json');
const output={generatedAt:new Date().toISOString(),acceptance:'INCOMPLETE; do not count documented conflicts or missing implementations as parity',authority:'Native definitions remain canonical; approved React JS Dialog is preserved under docs/session-briefs/react-web-design-system.md rule 2026-11-16',method:'Static imported binding evidence. Candidate files indicate audit locations, not API/visual equivalents. Equal literal values are not counted as token bindings.',counts:{roles:roles.length,bound:bindings.size,pending:roles.length-bindings.size,owners:owners.length,unchangedRuntimeFiles:Object.keys(baseline).length,byStatus:Object.fromEntries([...new Set(roles.map(x=>x.status))].map(status=>[status,roles.filter(x=>x.status===status).length]))},missingPublicCounterparts:correspondence.filter(x=>!x.web).map(x=>({native:x.native,layer:x.layer,reason:x.status})),owners,roles,limitations:['Full visual/state equivalence is unverified even for completely bound owners.','GreenSM fallback legacy components are not canonical GreenSM implementations.','Icon library is incomplete; current paths are a subset.','Section.rootGap and SheetHeader.navigationPaddingHorizontal are fallback token accesses; current layout defaults take precedence.','Migration snapshots are historical; this audit preserves all runtime component files but changes audit metadata.']};
output.approvedDialog={
  decision:'Preserve approved React JS implementation; no canonical exception is counted as a passing binding.',
  source:'../design-system/components/ui/dialog.tsx',
  protectedDependencies:['../design-system/components/ui/button-group.tsx','../design-system/components/ui/button.tsx','../design-system/components/ui/button.css'],
  nativeSource:'src/ui/organisms/Dialog/Dialog.tsx',
  differences:[
    {property:'maximumWidth',web:'max-w-sm (browser measurements below)',native:resolve(contract.tokens.dialog.maximumWidth,'light')},
    {property:'cardCorner',web:'rounded-28 circular CSS corners',native:{radius:foundation.radius.card,shape:'SVG squircle'}},
    {property:'background',web:'legacy background token',native:Object.fromEntries(['light','dark','gsm'].map(mode=>[mode,foundation.themes[mode].backgroundSurfacePrimaryMuted]))},
    {property:'title',web:'text-lg legacy typography',native:{light:foundation.text.titleM,gsm:foundation.textGsm.titleM}},
    {property:'imageLayout',web:'full card width, 80px high above body',native:'80 x 80 image inside content stack'},
    {property:'defaultFooterHorizontalPadding',web:24,native:foundation.spaceLegacy.contentPadding},
    {property:'screenInsets',web:'centered portal; no Native safe-area padding contract',native:'48px vertical plus safe-area insets, 16px horizontal container'},
    {property:'motion',web:'Radix portal without Native presence/scale implementation',native:'presence opacity and scale from 0.96'},
    {property:'API',web:'onClose, footerProps callbacks, caller-provided icon',native:'dismissible, tone, danger, primaryLoading, onPrimary/onSecondary, layout, DialogView/DialogCard'}
  ],
  browser:fs.existsSync(reports+'/completeness-browser.json')?read(reports+'/completeness-browser.json').dialog:[],
  scope:'Default Dialog browser measurements only. Icon/image layout observations are source-based; their full visual-state matrix remains unverified.'
};
fs.writeFileSync(reports+'/component-completeness.json',JSON.stringify(output,null,2)+'\n');
console.log(JSON.stringify({counts:output.counts,missingPublicCounterparts:output.missingPublicCounterparts},null,2));
