const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const postcss=require('postcss'),ts=require('typescript');
const root=path.resolve(__dirname,'../..');
const installed=path.join(root,'apps/vinclub/dls/react');
const sourceRoot=path.resolve(root,'../vsp-design-os');
const canonical=path.join(sourceRoot,'src/adapters/react-dom');
const contract=JSON.parse(fs.readFileSync(path.join(sourceRoot,'tokens/react-dom-v15.json')));
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);
const text=file=>fs.readFileSync(file,'utf8');
const sha=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const relative=file=>path.relative(root,file).split(path.sep).join('/');

function variableReferences(value){
  const result=[];
  for(const m of value.matchAll(/var\(\s*(--[\w-]+)/g)){
    let depth=1,index=m.index+4,comma=-1;
    for(;index<value.length&&depth;index++){
      if(value[index]==='(')depth++;
      if(value[index]===')')depth--;
      if(value[index]===','&&depth===1&&comma<0)comma=index;
    }
    result.push({name:m[1],fallback:comma>=0?value.slice(comma+1,index-1).trim():null});
  }
  return result;
}

function auditHomeContract(){
  const failures=[],comparisons=[],references=[],definitions=new Set();
  const styleWrappers=[];
  for(const sheet of contract.styles){
    const file=path.join(root,sheet.app),target=path.join(installed,sheet.source),importPath=path.relative(path.dirname(file),target).split(path.sep).join('/');
    const expected=`/* DLS source: ${sheet.source}; sync with node scripts/dls/sync.mjs */\n@import "${importPath.startsWith('.')?importPath:'./'+importPath}";\n`;
    const match=fs.existsSync(file)&&text(file)===expected;
    styleWrappers.push({file:sheet.app,source:sheet.source,match});
    if(!match)failures.push({kind:'consumer-css-override',file:sheet.app});
  }
  for(const file of walk(canonical)){
    const rel=path.relative(canonical,file);
    const destination=path.join(installed,rel);
    if(!fs.existsSync(destination)){failures.push({kind:'missing-installed-file',file:relative(destination)});continue;}
    if(/\.(tsx?|css|json|mjs|md)$/.test(file)){
      let expected=text(file);
      if(rel==='glass-bar.tsx')expected=expected.replace('../../ui/organisms/GlassBar/glass-lens.json','./glass-lens.json');
      const match=text(destination)===expected;
      comparisons.push({file:relative(destination),sha256:sha(destination),match});
      if(!match)failures.push({kind:'source-drift',file:relative(destination)});
    }else if(sha(file)!==sha(destination))failures.push({kind:'asset-drift',file:relative(destination)});
  }
  const literalDeclarations=[];
  for(const file of walk(installed).filter(f=>f.endsWith('.css'))){
    postcss.parse(text(file),{from:file}).walkDecls(d=>{
      if(d.prop.startsWith('--'))definitions.add(d.prop);
      for(const r of variableReferences(d.value))references.push({...r,file:relative(file),line:d.source.start.line,property:d.prop});
      if(d.prop.startsWith('--')||d.prop==='initial-value'||d.parent.type==='atrule'&&d.parent.name==='font-face')return;
      const visual=d.value.replace(/url\([^)]*\)|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g,'');
      if(/#[\da-f]{3,8}\b|\b(?:rgba?|hsla?)\(\s*[+\d.]|(?<![\w-])-?(?:\d+\.?\d*|\.\d+)(?:px|rem|em|ms|s|deg)\b/i.test(visual))literalDeclarations.push({file:relative(file),line:d.source.start.line,property:d.prop,value:d.value});
    });
  }
  failures.push(...literalDeclarations.map(d=>({kind:'literal-visual-declaration',...d})));
  const declaredRuntime=contract.runtimeVariables??{},optional=contract.optionalVariables??{};
  const unresolved=references.filter(r=>!definitions.has(r.name)&&!declaredRuntime[r.name]&&!optional[r.name]);
  failures.push(...unresolved.map(r=>({kind:'unclassified-variable-dependency',...r})));
  const appImports=[];
  for(const file of walk(installed).filter(f=>/\.tsx?$/.test(f))){
    const ast=ts.createSourceFile(file,text(file),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
    for(const node of ast.statements)if(ts.isImportDeclaration(node)&&typeof node.moduleSpecifier.text==='string'&&/^@(?:vinclub|vinpay|core)/.test(node.moduleSpecifier.text))appImports.push({file:relative(file),module:node.moduleSpecifier.text});
  }
  failures.push(...appImports.map(d=>({kind:'consumer-import-inside-dls',...d})));
  const homeModules=['home-header','home-qr-mark','asset-summary','glass-bar','discovery-sheet','discovery-banner','siri-search','home-compositions','fluid-surface','activation-label','composer-loader','membership-card-face','profile-glass-icon','contour-pattern','button','sim-keyboard','search-prism'];
  const inlineLiterals=[];
  for(const name of homeModules){
    const file=path.join(installed,name+'.tsx'),ast=ts.createSourceFile(file,text(file),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
    function visit(node){
      if(ts.isJsxAttribute(node)&&node.name.getText(ast)==='style'&&node.initializer&&ts.isJsxExpression(node.initializer)&&node.initializer.expression){
        let expression=node.initializer.expression;while(ts.isAsExpression(expression)||ts.isParenthesizedExpression(expression))expression=expression.expression;
        if(ts.isObjectLiteralExpression(expression))for(const property of expression.properties){
          if(!ts.isPropertyAssignment(property))continue;
          const value=property.initializer,key=property.name.getText(ast);
          if(ts.isStringLiteral(value)&&/#[\da-f]{3,8}\b|(?<![\w-])\d+(?:\.\d+)?(?:px|rem|em|ms|s|deg)\b/i.test(value.text.replace(/var\([^)]*\)/g,'')))inlineLiterals.push({file:relative(file),property:key,value:value.text});
          if(ts.isNumericLiteral(value)&&!['0','1'].includes(value.text))inlineLiterals.push({file:relative(file),property:key,value:value.text});
        }
      }
      ts.forEachChild(node,visit);
    }visit(ast);
  }
  failures.push(...inlineLiterals.map(d=>({kind:'literal-home-inline-style',...d})));
  const wrappers=['app/(vinclub)/vinclub-home/siri-search.tsx',...['home-search','home-bottom-bar','fluid-surface','discovery-cards','home-discovery-sheet','membership-card-face'].map(name=>'app/(vinclub)/vinclub-home/visual-10/'+name+'.tsx')];
  const ownership=[];
  for(const file of wrappers){
    const ast=ts.createSourceFile(file,text(path.join(root,file)),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
    const intrinsic=[];
    function visit(n){if((ts.isJsxOpeningElement(n)||ts.isJsxSelfClosingElement(n))&&/^[a-z]/.test(n.tagName.getText(ast)))intrinsic.push(n.tagName.getText(ast));ts.forEachChild(n,visit);}visit(ast);
    ownership.push({file,role:'consumer-data-or-callback-adapter',intrinsicElements:intrinsic});
    if(intrinsic.length)failures.push({kind:'ui-markup-in-data-adapter',file,elements:intrinsic});
  }
  const home=text(path.join(root,'app/(vinclub)/vinclub-home/visual-10/gold-home.tsx'));
  const homeAst=ts.createSourceFile('gold-home.tsx',home,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX),homeBindings=new Map();
  for(const n of homeAst.statements)if(ts.isImportDeclaration(n)&&n.importClause?.namedBindings&&ts.isNamedImports(n.importClause.namedBindings))for(const item of n.importClause.namedBindings.elements)homeBindings.set(item.name.text,n.moduleSpecifier.text);
  for(const [name,module] of Object.entries({HomeHeader:'@vsp-dls/home-header',HomeStatusBar:'@vsp-dls/home-header',HomeQrMark:'@vsp-dls/home-qr-mark'}))if(!home.includes('<'+name)||homeBindings.get(name)!==module)failures.push({kind:'missing-home-dls-component',name});
  const artwork=JSON.parse(text(path.join(installed,'asset-manifest.json'))).assets;
  for(const asset of artwork){
    const file=path.join(root,'public',asset.url);
    if(!fs.existsSync(file)||sha(file)!==asset.sha256)failures.push({kind:'missing-or-changed-artwork',url:asset.url});
  }
  const result={scope:'Home V15 web-v15-22 first-screen compositions and their search material/state dependencies. Destination flows and native platforms excluded.',pass:failures.length===0,sourceFiles:comparisons.length,comparisons,styleWrappers,declaredCssVariables:definitions.size,referenceCount:references.length,portableDefaults:Object.keys(contract.portableDefaults??{}).length,roleTokens:Object.keys(contract.roles??{}).length,runtimeContracts:Object.keys(declaredRuntime).length,optionalOverrides:Object.keys(optional).length,artworkAssets:artwork.length,literalDeclarations,inlineLiterals,unresolved,appImports,ownership,failures};
  return result;
}
module.exports={auditHomeContract,variableReferences};
if(require.main===module){const result=auditHomeContract();const destination=process.argv[2]||path.join(root,'docs/dls/home-v15-migration/contract.json');fs.mkdirSync(path.dirname(destination),{recursive:true});fs.writeFileSync(destination,JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({pass:result.pass,files:result.sourceFiles,variables:result.declaredCssVariables,literals:result.literalDeclarations.length,unclassified:result.unresolved.length,failures:result.failures.slice(0,12)},null,2));if(!result.pass)process.exitCode=1;}
