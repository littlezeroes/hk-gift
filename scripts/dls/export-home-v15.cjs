/* Read-only audit of the running V15 and its installed React DLS. */
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const ts=require('typescript');
const postcss=require('postcss');
const {chromium}=require('playwright');
const {auditHomeContract}=require('./audit-home-contract.cjs');
const root=path.resolve(__dirname,'../..');
const canonical=path.resolve(root,'../vsp-design-os/src/adapters/react-dom');
const installed=path.join(root,'apps/vinclub/dls/react');
const out=process.env.HOME_V15_EXPORT_DIR?path.resolve(process.env.HOME_V15_EXPORT_DIR):path.join(root,'exports/home-v15');
const base='http://localhost:3300';
const read=p=>fs.readFileSync(p,'utf8');
const json=p=>JSON.parse(read(p));
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const rel=p=>path.relative(root,p).split(path.sep).join('/');
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const entry='app/(vinclub)/vinclub-home/v15/page.tsx';
const home='app/(vinclub)/vinclub-home/visual-10/gold-home.tsx';

function sourceAudit(){
  const source=json(path.join(installed,'source.json'));
  const comparisons=walk(installed).filter(p=>/\.(tsx?|css|json)$/.test(p)&&!p.includes('/assets/')).flatMap(p=>{
    const target=path.join(canonical,path.relative(installed,p));
    if(!fs.existsSync(target))return [];
    let expected=read(target),actual=read(p);
    if(p.endsWith('/glass-bar.tsx'))expected=expected.replace('../../ui/organisms/GlassBar/glass-lens.json','./glass-lens.json');
    return [{file:rel(p),canonical:target,sha256:sha(p),exact:actual===expected,contentEqual:actual.trim()===expected.trim()}];
  });
  const cssFiles=walk(installed).filter(p=>p.endsWith('.css'));
  const declarations=[],references=[],definitions=new Set();
  for(const p of cssFiles){
    postcss.parse(read(p),{from:p}).walkDecls(d=>{
      if(d.prop.startsWith('--'))definitions.add(d.prop);
      for(const m of d.value.matchAll(/var\(\s*(--[\w-]+)/g))references.push({file:rel(p),line:d.source.start.line,property:d.prop,token:m[1],expression:d.value});
      if(d.prop==='initial-value'||d.prop.startsWith('--'))return;
      // Keep fallbacks visible: a token with a hardcoded fallback is still literal usage.
      const value=d.value.replace(/url\([^)]*\)|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g,'');
      const literals=[...value.matchAll(/#[\da-f]{3,8}\b|\b(?:rgba?|hsla?)\(\s*[+\d.]|(?<![\w-])-?(?:\d+\.?\d*|\.\d+)(?:px|rem|em|ms|s|deg)\b/gi)].map(m=>m[0]);
      if(literals.length)declarations.push({file:rel(p),line:d.source.start.line,selector:d.parent.selector,property:d.prop,value:d.value,literals});
    });
  }
  const options={...json(path.join(root,'tsconfig.json')).compilerOptions,baseUrl:root,moduleResolution:ts.ModuleResolutionKind.Bundler};
  const componentUsages=[];
  const files=[entry,home,...['home-bottom-bar','home-search','discovery-cards','home-discovery-sheet','fluid-surface','membership-card-face','gold-notifications','gold-profile'].map(s=>'app/(vinclub)/vinclub-home/visual-10/'+s+'.tsx')];
  for(const f of files){
    const file=path.join(root,f),ast=ts.createSourceFile(file,read(file),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX),imports=new Map();
    for(const stmt of ast.statements)if(ts.isImportDeclaration(stmt)&&stmt.importClause){
      const mod=stmt.moduleSpecifier.text;
      if(stmt.importClause.name)imports.set(stmt.importClause.name.text,{module:mod,imported:'default'});
      const bindings=stmt.importClause.namedBindings;
      if(bindings&&ts.isNamedImports(bindings))for(const e of bindings.elements)if(!e.isTypeOnly&&!stmt.importClause.isTypeOnly)imports.set(e.name.text,{module:mod,imported:e.propertyName?.text||e.name.text});
    }
    const seen=new Set();
    function visit(n){
      if(ts.isJsxOpeningElement(n)||ts.isJsxSelfClosingElement(n)){
        const name=n.tagName.getText(ast),key=name;
        if(!seen.has(key)){
          seen.add(key);const imp=imports.get(name);const resolved=imp?ts.resolveModuleName(imp.module,file,options,ts.sys).resolvedModule?.resolvedFileName:null;
          componentUsages.push({file:f,name,line:ast.getLineAndCharacterOfPosition(n.getStart()).line+1,kind:/^[a-z]/.test(name)?'host-element':'component',import:imp?.module||null,resolved:resolved?rel(resolved):null,directDls:!!imp?.module.startsWith('@vsp-dls/')});
        }
      }
      ts.forEachChild(n,visit);
    }visit(ast);
  }
  const tokens=json(path.resolve(root,'../vsp-design-os/tokens/react-dom-v15.json'));
  const installedProfileTokens={};postcss.parse(read(path.join(installed,'tokens.css'))).walkDecls(d=>{if(d.prop.startsWith('--vsp-v15-'))installedProfileTokens[d.prop]=d.value;});
  return {installedProfileTokens,canonicalProfileTokenCount:Object.keys(tokens.tokens).length,source,comparisons,drift:comparisons.filter(c=>!c.contentEqual),cosmeticDrift:comparisons.filter(c=>c.contentEqual&&!c.exact),css:{files:cssFiles.length,definitions:definitions.size,references:references.length,externalDependencies:[...new Set(references.filter(r=>!definitions.has(r.token)).map(r=>r.token))].sort(),literalDeclarations:declarations},componentUsages,profileTokenCount:source.tokens,roleTokenCount:Object.keys(tokens.roles??{}).length,installedProfileVariableCount:Object.keys(installedProfileTokens).length};
}

/** Computed browser snapshot. Candidate bindings are evidence, not Figma library IDs. */
async function capture(frame){return frame.evaluate(()=>{
  const root=document.querySelector('.gold-phone');
  if(!root)throw Error('Home canvas missing');
  const origin=root.getBoundingClientRect();
  const rules=[];
  function visit(list){for(const r of list){
    if(r.conditionText&&r.constructor.name==='CSSMediaRule'&&!matchMedia(r.conditionText).matches)continue;
    if(r.selectorText&&r.style)rules.push(r);
    if(r.cssRules)visit(r.cssRules);
  }}
  for(const sheet of document.styleSheets)try{visit(sheet.cssRules)}catch{}
  const properties=['display','position','z-index','visibility','opacity','overflow','overflow-x','overflow-y','color','background-color','background-image','background-size','background-position','background-clip','border-top-color','border-top-width','border-top-style','border-radius','border-top-left-radius','border-top-right-radius','border-bottom-left-radius','border-bottom-right-radius','box-shadow','text-shadow','filter','backdrop-filter','font-family','font-size','font-weight','font-style','line-height','letter-spacing','text-align','text-transform','text-decoration','white-space','padding-top','padding-right','padding-bottom','padding-left','margin-top','margin-right','margin-bottom','margin-left','gap','row-gap','column-gap','flex-direction','align-items','justify-content','transform','transform-origin','clip-path','mask-image','object-fit','mix-blend-mode'];
  const rect=r=>({x:+(r.x-origin.x).toFixed(3),y:+(r.y-origin.y).toFixed(3),width:+r.width.toFixed(3),height:+r.height.toFixed(3)});
  const assets=new Set(),runtimeComponents=new Set(),unresolved=[],bindings=[];
  let index=0;
  function textNode(node){const range=document.createRange();range.selectNodeContents(node);const r=range.getBoundingClientRect();if(!r.width||!r.height||!node.textContent.trim())return null;return {id:'home:text:'+index++,type:'TEXT',name:node.textContent.trim().slice(0,80),characters:node.textContent,...rect(r)};}
  function visitNode(el){
    if(el.nodeType===Node.TEXT_NODE)return textNode(el);
    if(el.nodeType!==Node.ELEMENT_NODE||['SCRIPT','STYLE','LINK','META','NOSCRIPT'].includes(el.tagName))return null;
    const c=getComputedStyle(el),r=el.getBoundingClientRect();
    if(c.display==='none'||c.visibility==='hidden')return null;
    const id='home:node:'+index++,style=Object.fromEntries(properties.map(k=>[k,c.getPropertyValue(k)]));
    const candidateBindings=[];
    for(const rule of rules){let matches=false;try{matches=el.matches(rule.selectorText)}catch{}if(!matches)continue;
      for(const prop of rule.style){const expression=rule.style.getPropertyValue(prop);if(!expression.includes('var('))continue;
        const refs=[...expression.matchAll(/var\(\s*(--[\w-]+)/g)].map(m=>m[1]);
        candidateBindings.push({property:prop,expression,tokens:refs,selector:rule.selectorText});
        for(const token of refs)if(!c.getPropertyValue(token).trim())unresolved.push({node:id,className:el.getAttribute('class'),property:prop,token,expression,selector:rule.selectorText});
      }
    }
    if(el.getAttribute('style')?.includes('var('))for(const prop of el.style){const expression=el.style.getPropertyValue(prop);if(expression.includes('var('))candidateBindings.push({property:prop,expression,tokens:[...expression.matchAll(/var\(\s*(--[\w-]+)/g)].map(m=>m[1]),selector:'inline'});}
    for(const prop of ['background-image','mask-image'])for(const m of c.getPropertyValue(prop).matchAll(/url\(["']?([^"')]+)["']?\)/g))assets.add(new URL(m[1],location.href).href);
    if(el.tagName==='IMG'&&el.currentSrc)assets.add(el.currentSrc);
    const key=Object.keys(el).find(k=>k.startsWith('__reactFiber$'));let fiber=key?el[key]:null,owners=[];
    while(fiber){const type=fiber.elementType||fiber.type;const name=typeof type==='function'?type.displayName||type.name:typeof type==='object'?type?.displayName||type?.render?.name:null;if(name&&!owners.includes(name)){owners.push(name);runtimeComponents.add(name)}fiber=fiber.return;}
    const node={id,type:el.tagName==='IMG'||el.tagName.toLowerCase()==='svg'||el.tagName==='CANVAS'?'IMAGE':'FRAME',name:el.getAttribute('aria-label')||el.getAttribute('class')||el.tagName.toLowerCase(),tag:el.tagName.toLowerCase(),className:el.getAttribute('class')||'',...rect(r),style,componentOwners:owners.slice(0,8),attributes:Object.fromEntries([...el.attributes].filter(a=>/^(aria-|role$|data-tier$|data-bottom|data-vsp|alt$|src$)/.test(a.name)).map(a=>[a.name,a.value])),candidateBindings,children:[]};
    if(node.type==='IMAGE'){
      if(el.tagName.toLowerCase()==='svg')node.svg=el.outerHTML;
      else if(el.tagName==='CANVAS'){try{node.dataUrl=el.toDataURL('image/png')}catch(e){node.captureError=String(e)}}
      else node.src=el.currentSrc;
    }else node.children=[...el.childNodes].map(visitNode).filter(Boolean);
    // Zero-height positioning/display:contents wrappers can contain visible UI.
    // Keep their descendants rather than silently omitting the discovery panel.
    if(!r.width||!r.height){
      if(!node.children.length)return null;
      node.type='GROUP';node.layoutBox=rect(r);
      node.x=Math.min(...node.children.map(n=>n.x));node.y=Math.min(...node.children.map(n=>n.y));
      node.width=Math.max(...node.children.map(n=>n.x+n.width))-node.x;
      node.height=Math.max(...node.children.map(n=>n.y+n.height))-node.y;
    }
    node.pseudo=Object.fromEntries(['::before','::after'].flatMap(p=>{const s=getComputedStyle(el,p);return s.content==='none'||s.display==='none'?[]:[[p,Object.fromEntries(['content',...properties].map(k=>[k,s.getPropertyValue(k)]))]]}));
    bindings.push(...candidateBindings.map(b=>({node:id,...b})));
    return node;
  }
  const tree=visitNode(root);
  const computed=getComputedStyle(root),variables=Object.fromEntries([...computed].filter(p=>p.startsWith('--')).sort().map(p=>[p,computed.getPropertyValue(p).trim()]));
  return {url:location.href,viewport:{width:innerWidth,height:innerHeight},canvas:rect(origin),tree,variables,assets:[...assets],runtimeComponents:[...runtimeComponents].sort(),candidateBindingCount:bindings.length,unresolvedCandidates:unresolved,fonts:[...document.fonts].filter(f=>f.status==='loaded').map(f=>({family:f.family,weight:f.weight,style:f.style})),horizontalOverflow:document.documentElement.scrollWidth>innerWidth};
});}

async function run(){
  fs.mkdirSync(out,{recursive:true});
  const audit=sourceAudit();
  const contractAudit=auditHomeContract();
  console.log('Source audit:',JSON.stringify({compared:audit.comparisons.length,drift:audit.drift.map(d=>d.file),literalDeclarations:audit.css.literalDeclarations.length}));
  const browser=await chromium.launch({channel:'chrome',headless:true});
  const page=await browser.newPage({viewport:{width:1440,height:1100},deviceScaleFactor:1,reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/vinclub-home/v15');
  let frame=await page.locator('iframe[title^="VinClub V15"]').elementHandle().then(e=>e.contentFrame());
  await frame.locator('.gold-phone[data-home-fit="true"]').waitFor();
  await frame.evaluate(()=>document.fonts.ready);
  await frame.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode().catch(()=>{}))));
  await page.waitForTimeout(1200);
  const scenarios=[];
  const tiers=['Thành viên','Vàng','Bạch Kim','Kim Cương'];
  for(const wallet of ['inactive','active','bills'])for(const tier of tiers)for(const bar of ['labels','icons']){
    await page.getByRole('combobox',{name:'Chọn trạng thái Home'}).selectOption(wallet);
    await page.getByRole('combobox',{name:'Chọn hạng thẻ'}).selectOption(tier);
    await page.getByRole('button',{name:bar==='labels'?'Có nhãn':'Không nhãn',exact:true}).click();
    await frame.locator(`main[data-tier="${tier}"]`).waitFor();
    await frame.locator(`[data-bottom-bar-labels="${bar==='labels'?'visible':'hidden'}"]`).waitFor();
    await frame.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    await frame.locator('.gold-phone').evaluate(el=>{if(el.inert)throw Error('Home is inert');});
    const id=`${wallet}-${tiers.indexOf(tier)}-${bar}`;
    const snapshot=await capture(frame);
    const screenshot=path.join(out,id+'.png');
    await frame.locator('.gold-phone').screenshot({path:screenshot,animations:'disabled'});
    const missingImages=await frame.locator('img').evaluateAll(imgs=>imgs.filter(i=>i.getBoundingClientRect().width&&(!i.complete||!i.naturalWidth)).map(i=>i.currentSrc));
    const item={id,state:{wallet,tier,bar},snapshot,screenshot:path.basename(screenshot),missingImages};
    scenarios.push(item);
    console.log('Captured',id,'nodes',JSON.stringify(snapshot.tree).length,'unresolved candidates',snapshot.unresolvedCandidates.length);
  }
  const defaultScenario=scenarios.find(s=>s.state.wallet==='inactive'&&s.state.tier==='Vàng'&&s.state.bar==='labels');
  await page.getByRole('combobox',{name:'Chọn trạng thái Home'}).selectOption('inactive');
  await page.getByRole('combobox',{name:'Chọn hạng thẻ'}).selectOption('Vàng');
  await page.getByRole('button',{name:'Có nhãn',exact:true}).click();
  const interactions=[];
  for(const [name,selector,expected] of [['notifications','button[aria-label="Thông báo"]','Thông báo'],['profile','button[aria-label="Hồ sơ cá nhân"]','Hồ sơ cá nhân']]){
    try{await frame.locator(selector).click();await frame.getByRole('dialog',{name:expected,exact:true}).waitFor({timeout:6000});interactions.push({name,pass:true});await page.reload();frame=await page.locator('iframe[title^="VinClub V15"]').elementHandle().then(e=>e.contentFrame());await frame.locator('.gold-phone[data-home-fit="true"]').waitFor();}
    catch(e){interactions.push({name,pass:false,error:String(e).slice(0,240)});await page.reload();frame=await page.locator('iframe[title^="VinClub V15"]').elementHandle().then(e=>e.contentFrame());await frame.locator('.gold-phone[data-home-fit="true"]').waitFor();}
  }
  await browser.close();
  // Embed current, same-origin image assets. The caller can use them without the dev server.
  const assets=[];
  for(const url of [...new Set(scenarios.flatMap(s=>s.snapshot.assets))]){
    try{const u=new URL(url);if(u.origin!==base){assets.push({url,embedded:false,reason:'external origin'});continue;}
      const response=await fetch(url);if(!response.ok)throw Error('HTTP '+response.status);
      const bytes=Buffer.from(await response.arrayBuffer());assets.push({url,sha256:crypto.createHash('sha256').update(bytes).digest('hex'),mime:response.headers.get('content-type'),dataUrl:`data:${response.headers.get('content-type')};base64,${bytes.toString('base64')}`,embedded:true});
    }catch(e){assets.push({url,embedded:false,error:String(e)});}
  }
  for(const file of walk(path.join(installed,'assets/fonts')).filter(f=>/\.(woff2?|ttf|otf)$/.test(f))){
    const bytes=fs.readFileSync(file),mime=file.endsWith('.woff2')?'font/woff2':file.endsWith('.woff')?'font/woff':'font/ttf';
    assets.push({url:base+'/vsp-dls/fonts/'+path.basename(file),role:'portable-font',sha256:sha(file),mime,dataUrl:`data:${mime};base64,${bytes.toString('base64')}`,embedded:true});
  }
  const legacyFindings=[
    {id:'C01',status:'gap',title:'Home header/status DLS ownership',files:[home],evidence:'gold-header, gold-status and greeting use host markup; they do not instantiate DLS Header/HeaderStatusChrome.'},
    {id:'C02',status:'gap',title:'Search DLS ownership and consumer data boundary',files:['app/(vinclub)/vinclub-home/visual-10/home-search.tsx','app/(vinclub)/vinclub-home/siri-search.tsx'],evidence:'HomeSearch composes consumer SiriSearch; only ComposerLoader and runtime configuration come from React DLS.'},
    {id:'C03',status:'gap',title:'QR shader DLS ownership',files:['app/(vinclub)/vinclub-home/visual-10/fluid-surface.tsx'],evidence:'FluidSurface owns MeshGradient configuration with inline motion/distortion/rotation constants.'},
    {id:'T01',status:'gap',title:'Design token dependency closure',evidence:'React adapter CSS also consumes global variables supplied by the prototype. External dependencies and per-node unresolved candidates are exported, with fallbacks distinguished from definitive failures.'},
    {id:'T02',status:'gap',title:'Visual declarations use design tokens',count:audit.css.literalDeclarations.length,evidence:'Includes explicit fallback values and dimensions/angles. Percentages, SVG geometry and CSS @property initial-value are not counted as missing design tokens.'},
    {id:'S01',status:audit.drift.length?'gap':'pass',title:'Canonical source parity',evidence:audit.drift.map(d=>d.file),cosmeticOnly:audit.cosmeticDrift.map(d=>d.file)},
    {id:'C04',status:'composition',title:'Business wrappers are legitimate consumer code',evidence:'MembershipCardFace supplies tier progress; DiscoveryCards supplies banners/data/navigation; HomeBottomBar sets label visibility on DLS GlassBar. These are not automatically missing primitives.'},
  ];
  const failedKinds=new Set(contractAudit.failures.map(f=>f.kind));
  const checksByFinding={C01:['missing-home-dls-component'],C02:['ui-markup-in-data-adapter'],C03:['consumer-import-inside-dls','missing-home-dls-component'],T01:['unclassified-variable-dependency'],T02:['literal-visual-declaration','literal-home-inline-style'],S01:['source-drift','missing-installed-file','asset-drift','consumer-css-override']};
  const findings=legacyFindings.map(f=>f.id==='C04'?f:{id:f.id,status:checksByFinding[f.id].some(k=>failedKinds.has(k))?'gap':'pass',title:f.title,evidence:contractAudit.failures.filter(x=>checksByFinding[f.id].includes(x.kind))});
  const runtimePass=errors.length===0&&scenarios.length===24&&scenarios.every(s=>!s.missingImages.length&&!s.snapshot.horizontalOverflow)&&interactions.every(i=>i.pass);
  const report={version:'1.0',createdAt:new Date().toISOString(),url:base+'/vinclub-home/v15',sourceRoot:root,canonicalSourceRoot:canonical,profile:audit.source.profile,verdict:contractAudit.pass&&runtimePass?'PASS_IN_SCOPE':'NOT_100_PERCENT',scope:'Home V15 current first-screen states: 3 wallet scenarios × 4 membership tiers × 2 bottom-bar modes, 393×852. Excludes full destination flows, onboarding, other viewports/native platforms and untested overlay states.',checks:{stateCases:scenarios.length,expectedStateCases:24,runtimeErrors:errors,missingImageCases:scenarios.filter(s=>s.missingImages.length).map(s=>({id:s.id,images:s.missingImages})),horizontalOverflowCases:scenarios.filter(s=>s.snapshot.horizontalOverflow).map(s=>s.id),interactions},contractAudit,findings,audit,scenarios:scenarios.map(({snapshot,...s})=>({...s,visibleRuntimeComponents:snapshot.runtimeComponents,unresolvedCandidates:snapshot.unresolvedCandidates,variableCount:Object.keys(snapshot.variables).length})),assetEmbedding:{total:assets.length,embedded:assets.filter(a=>a.embedded).length}};
  fs.writeFileSync(path.join(out,'audit.json'),JSON.stringify(report,null,2)+'\n');
  const codeFiles=new Set([entry,home,...audit.componentUsages.map(c=>c.file),...audit.componentUsages.map(c=>c.resolved).filter(p=>p&&!p.startsWith('node_modules/')), ...walk(installed).filter(p=>/\.(tsx?|css|json)$/.test(p)&&!p.includes('/assets/')).map(rel)]);
  const sources=[...codeFiles].filter(f=>fs.existsSync(path.join(root,f))).map(f=>({path:f,sha256:sha(path.join(root,f)),content:read(path.join(root,f))}));
  const payload={schema:'vinclub.design-context/v1',version:'1.0',provenance:report,defaultScenarioId:defaultScenario.id,tokens:{profile:{profile:audit.source.profile,tokens:audit.installedProfileTokens,runtime:json(path.join(installed,'runtime.json'))},canonicalProfile:json(path.resolve(root,'../vsp-design-os/tokens/react-dom-v15.json')),computed:defaultScenario.snapshot.variables,css:read(path.join(installed,'tokens.css'))},componentLibrary:json(path.join(installed,'profile.json')),sources,assets,scenarios:scenarios.map(s=>({...s,screenshot:{mime:'image/png',dataUrl:'data:image/png;base64,'+fs.readFileSync(path.join(out,s.screenshot)).toString('base64')}}))};
  const js='/** Home V15 1.0 — browser-derived design context, not an official Figma MCP response.\n * Geometry is in CSS pixels. Node IDs are local export IDs, not Figma IDs.\n * candidateBindings contain matched declarations; they do not claim winning CSS cascade or Figma variable bindings.\n * Pseudo-elements, SVG, canvas and optical material need their exported source/assets for reproduction.\n * Import with ES modules; getDesignContext(), getVariableDefs(), getMetadata(), getScreenshot().\n */\nconst designContext = '+JSON.stringify(payload)+';\nexport default designContext;\nexport const tokens=designContext.tokens;\nexport const components=designContext.componentLibrary;\nexport function getDesignContext(scenarioId=designContext.defaultScenarioId){const s=designContext.scenarios.find(s=>s.id===scenarioId);if(!s)throw new Error("Unknown scenario: "+scenarioId);return s.snapshot;}\nexport function getVariableDefs(){return designContext.tokens;}\nexport function getMetadata(){return designContext.provenance;}\nexport function getScreenshot(scenarioId=designContext.defaultScenarioId){const s=designContext.scenarios.find(s=>s.id===scenarioId);if(!s)throw new Error("Unknown scenario: "+scenarioId);return s.screenshot;}\n';
  fs.writeFileSync(path.join(out,'vinclub-home-v15.design.js'),js);
  console.log('Exported',path.join(out,'vinclub-home-v15.design.js'),(Buffer.byteLength(js)/1024/1024).toFixed(2)+' MB');
}
run().catch(e=>{console.error(e);process.exitCode=1;});
