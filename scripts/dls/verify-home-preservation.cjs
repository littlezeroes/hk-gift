const fs=require('node:fs'),path=require('node:path');
const postcss=require('postcss');
const {PNG}=require(path.resolve(__dirname,'../../../vsp-design-os/node_modules/pngjs'));
const root=path.resolve(__dirname,'../..'),evidence=path.join(root,'docs/dls/home-v15-migration');
const canonical=path.resolve(root,'../vsp-design-os/src/adapters/react-dom');
function load(dir){const file=fs.readFileSync(path.join(evidence,dir,'vinclub-home-v15.design.js'),'utf8');const start=file.indexOf('const designContext = ')+22;return JSON.parse(file.slice(start,file.indexOf(';\nexport default')));}
const before=load('baseline'),after=load('after');
function tokens(css){const result={};postcss.parse(css).walkDecls(d=>{if(d.prop.startsWith('--'))result[d.prop]=d.value});return result;}
const oldTokens=tokens(before.tokens.css),newTokens=tokens(after.tokens.css);
function resolve(value,variables){for(let i=0;i<20;i++){const next=value.replace(/var\(\s*(--vsp-(?:v15|dls)-[\w-]+)\s*\)/g,(all,key)=>variables[key]??all);if(next===value)break;value=next;}return value.replace(/\s+/g,' ').trim();}
function declarations(css,variables){const result=[];postcss.parse(css).walkDecls(d=>{const context=[];for(let p=d.parent;p&&p.type!=='root';p=p.parent)context.unshift(p.type==='atrule'?'@'+p.name+' '+p.params:p.selector);result.push({context:context.join(' > '),property:d.prop,value:resolve(d.value,variables),important:!!d.important});});return result;}
const sheets=JSON.parse(fs.readFileSync(path.join(evidence,'baseline/source-styles.json'))).map(sheet=>{
  const a=declarations(sheet.content,oldTokens),b=declarations(fs.readFileSync(path.join(canonical,sheet.target),'utf8'),newTokens);
  const changes=a.flatMap((d,i)=>JSON.stringify(d)===JSON.stringify(b[i])?[]:[{index:i,before:d,after:b[i]}]);
  return {file:sheet.target,declarations:a.length,pass:a.length===b.length&&!changes.length,changes};
});
function identity(node){return node.tag?node.tag+'|'+node.name:'text|'+node.characters;}
function flatten(node,parent='',out=new Map()){
  const key=parent+'/'+identity(node);
  out.set(key,{node,comparison:{tag:node.tag,name:node.name,characters:node.characters,x:node.x,y:node.y,width:node.width,height:node.height,style:node.style,attributes:node.attributes}});
  const counts=new Map();
  for(const child of node.children??[]){const id=identity(child),index=counts.get(id)||0;counts.set(id,index+1);flatten(child,key+'['+index+']',out);}
  return out;
}
const stateChecks=[];
for(const b of before.scenarios){
  const a=after.scenarios.find(s=>s.id===b.id);
  if(!a){stateChecks.push({id:b.id,pass:false,reason:'missing-state'});continue;}
  const old=flatten(b.snapshot.tree),current=flatten(a.snapshot.tree),changes=[];
  for(const [key,value] of old){const actual=current.get(key);if(!actual||JSON.stringify(value.comparison)!==JSON.stringify(actual.comparison))changes.push({key,before:value.comparison,after:actual?.comparison});}
  const imageRects=[...current.values()].filter(v=>v.node.tag==='img'&&v.node.width&&v.node.height).map(v=>v.node);
  const p=PNG.sync.read(fs.readFileSync(path.join(evidence,'baseline',b.id+'.png'))),q=PNG.sync.read(fs.readFileSync(path.join(evidence,'after',b.id+'.png')));
  let changedPixels=0,pixelsOutsideImages=0,maxImageChannelDelta=0;
  const sameDimensions=p.width===q.width&&p.height===q.height;
  if(sameDimensions)for(let y=0;y<p.height;y++)for(let x=0;x<p.width;x++){
    const i=(y*p.width+x)*4;let delta=0;for(let k=0;k<4;k++)delta=Math.max(delta,Math.abs(p.data[i+k]-q.data[i+k]));
    if(!delta)continue;changedPixels++;
    // One raster pixel accounts for browser rounding at fractional image edges.
    const inImage=imageRects.some(r=>x>=r.x-1&&x<=r.x+r.width+1&&y>=r.y-1&&y<=r.y+r.height+1);
    if(inImage)maxImageChannelDelta=Math.max(maxImageChannelDelta,delta);else pixelsOutsideImages++;
  }
  stateChecks.push({id:b.id,pass:changes.length===0&&sameDimensions&&pixelsOutsideImages===0,baselineMeasuredNodes:old.size,afterMeasuredNodes:current.size,changedGeometryOrStyles:changes.length,sameRasterDimensions:sameDimensions,changedPixels,pixelsOutsideImages,maxImageChannelDelta,changes:changes.slice(0,5)});
}
const oldAssets=new Map(before.assets.map(a=>[a.url,a]));
const assets=after.assets.filter(a=>a.role!=='portable-font').map(a=>{
  const previous=oldAssets.get(a.url),filename=path.join(root,'public',new URL(a.url).pathname);
  const predatedBaseline=fs.existsSync(filename)&&fs.statSync(filename).mtimeMs<=Date.parse(before.provenance.createdAt);
  return {url:a.url,sha256:a.sha256,pass:previous?previous.sha256===a.sha256:predatedBaseline,proof:previous?'baseline-sha256':'source-file-predates-baseline'};
});
const report={pass:sheets.every(s=>s.pass)&&stateChecks.length===24&&stateChecks.every(s=>s.pass)&&assets.every(a=>a.pass),scope:before.provenance.scope,baselineCreatedAt:before.provenance.createdAt,afterCreatedAt:after.provenance.createdAt,css:{files:sheets.length,declarations:sheets.reduce((n,s)=>n+s.declarations,0),sheets},states:stateChecks,assets,notes:['The original baseline is retained unchanged.','All previously measured DOM geometry/style entries must match exactly, and original CSS declarations must remain equivalent after token resolution.','Pixel changes are recorded without discarding them. Any change outside image raster bounds fails. Image raster differences are reported separately; this gate does not claim byte-identical screenshots.','Newly exposed tree groups fix export omissions for zero-height wrappers; they are additional evidence, not UI changes.']};
fs.writeFileSync(path.join(evidence,'preservation.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({pass:report.pass,equivalentCssFiles:sheets.filter(s=>s.pass).length,cssDeclarations:report.css.declarations,unchangedStates:stateChecks.filter(s=>s.pass).length,states:stateChecks.length,assetChecks:assets.length,assetFailures:assets.filter(a=>!a.pass),failingStates:stateChecks.filter(s=>!s.pass).map(({changes,...r})=>r),example:stateChecks.find(s=>!s.pass)?.changes?.[0]},null,2));
if(!report.pass)process.exitCode=1;
