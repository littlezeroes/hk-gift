/* One-time migration of the pre-registry Engine modules. Run before replacing their literals. */
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {engineRoot,readJson,registryPath,writeJson} from './common.mjs';
const root=engineRoot();
globalThis.IntersectionObserver=globalThis.MutationObserver=class {observe(){} unobserve(){}};
globalThis.document={body:{}};
globalThis.window={addEventListener(){}};
globalThis.fetch=async()=>{throw Error('Network disabled in migration');};
globalThis.location={hostname:'localhost',search:''};
const load=name=>import(pathToFileURL(path.join(root,'public',name)));
const registry=readJson(registryPath);
if(registry.engine.caseGroupOrder)throw Error('Engine data already migrated; use the pre-migration modules to rerun.');
const model=await load('screens.js'), catalog=await load('catalog.js'), cases=await load('cases.js');
const status=await load('status.js'), cloud=await load('cloud-scope.js'), {flowSteps}=await load('flow-steps.js');
// Do not let JSON.stringify silently discard non-JSON values (including undefined).
function assertJson(value,at='$'){
 if(value===null||['string','boolean'].includes(typeof value))return;
 if(typeof value==='number'&&Number.isFinite(value))return;
 if(typeof value!=='object'||(!Array.isArray(value)&&Object.getPrototypeOf(value)!==Object.prototype))throw Error(`Non-JSON value at ${at}`);
 for(const [key,entry] of Object.entries(value))assertJson(entry,`${at}.${key}`);
}
const item=name=>{
 let entry=registry.items.find(i=>i.name===name);
 if(!entry){entry={name,type:'registry:block',title:model.modules.find(m=>m.id===name)?.title||name,registryDependencies:[],files:[],meta:{status:'done-design',publish:false,figma:'',engine:{}},screens:[],flows:[],diagrams:[]};registry.items.push(entry);}
 return entry;
};
const groupArea=id=>id==='A'?'authen':['PIN','FPN'].includes(id)?'security-pin':id.startsWith('CL')?'cash-loan':id.startsWith('IN')?'insurance':id.startsWith('VA')?'vas':id==='U'?'utilities':'home';
const handwritten=cases.caseGroups.filter(g=>!catalog.catalogGroups.some(c=>c.prefix===g.id));
for(const group of handwritten){assertJson(group);const target=item(groupArea(group.id)).meta.engine;(target.caseGroups??=[]).push({...group,source:group.cases[0]?.source||''});}
const screenArea=s=>s.id==='authen-pin'||s.id==='authen-forgot-pin'?'security-pin':s.module==='wallet'?'wallet':s.module==='tabs'?'utilities':s.module;
const manualScreens=model.screens.filter(s=>!catalog.catalogScreens.some(c=>c.id===s.id));
for(const screen of manualScreens){assertJson(screen);const target=item(screenArea(screen)).meta.engine;(target.screens??=[]).push(screen);}
for(const id of status.IN_PROGRESS_ROOTS){
 const catalogItem=registry.items.find(i=>i.meta.engine.id&&catalog.catalogScreenId(i.meta.engine)===id);
 const owner=catalogItem||item(id==='g-vpoint'?'utilities':screenArea(model.screenById(id)));
 (owner.meta.engine.statuses??=[]).push({id,status:'in-progress'});
 if(catalogItem)catalogItem.meta.status='in-progress';
}
const catalogFlowIds=new Set(catalog.catalogFlows.map(f=>f.id));
const cloudSnapshot=JSON.parse(execFileSync(process.execPath,[path.join(root,'scripts/model-snapshot.mjs'),'--scope','cloud'],{encoding:'utf8',maxBuffer:32*1024*1024}));
Object.assign(registry.engine,{
 sourceEntry:cases.sourceEntry,spaceDestinations:{dlsCloud:cloudSnapshot.spaces.find(s=>s.id==='dls').dls},
 caseGroupOrder:handwritten.map(g=>g.id),screenOrder:model.screens.map(s=>s.id),modules:model.modules,
 sitemapGroups:Object.fromEntries(Object.entries(model.sitemapGroups).filter(([id])=>!Object.hasOwn(catalog.catalogFolders,id))),
 sitemapTree:Object.fromEntries(Object.entries(model.sitemapTree).filter(([id])=>!Object.hasOwn(catalog.catalogFolders,id))),
 spaces:model.spaces,flows:model.flows.filter(f=>!catalogFlowIds.has(f.id)),flowOrder:model.flows.map(f=>f.id),
 flowSteps:Object.fromEntries(Object.entries(flowSteps).filter(([id])=>!Object.hasOwn(catalog.catalogFlowSteps,id))),
 allDesignReady:status.ALL_DESIGN_READY,inProgressOrder:status.IN_PROGRESS_ROOTS,
 cloud:{catalogOrder:cloud.CLOUD_CATALOGS,tree:cloud.CLOUD_TREE,spaces:cloud.CLOUD_SPACES,hiddenFlows:cloud.CLOUD_HIDDEN_FLOWS},
});
assertJson(registry.engine);writeJson(registryPath,registry);
console.log(`${handwritten.reduce((n,g)=>n+g.cases.length,0)} cases; ${handwritten.length} groups; ${manualScreens.length} manual / ${model.screens.length} total screens; ${registry.items.length} items`);
