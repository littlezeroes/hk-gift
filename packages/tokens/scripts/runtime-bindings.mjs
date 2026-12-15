import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import {fileURLToPath} from 'node:url';

// Scope-aware syntax evidence only. This does not prove that every branch renders.
export function scanBindingFiles(files, base = process.cwd(), options = {}) {
  const tokenRoot=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
  const registry=options.cssAliases??JSON.parse(fs.readFileSync(path.join(tokenRoot,'legacy/canonical-aliases.json'),'utf8')).aliases;
  const generated=(options.generatedCss??fs.readFileSync(path.join(tokenRoot,'src/legacy.generated.css'),'utf8')).replace(/\/\*[\s\S]*?\*\//g,'');
  const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const sourceFiles=files.filter(file=>!file.endsWith('.css'));
  const program = ts.createProgram(sourceFiles, {noResolve:true, jsx:ts.JsxEmit.ReactJSX, target:ts.ScriptTarget.Latest});
  const checker = program.getTypeChecker();
  const results = [];
  function tokenPath(node, seen = new Set()) {
    if (ts.isParenthesizedExpression(node) || ts.isAsExpression(node)) return tokenPath(node.expression, seen);
    if (ts.isPropertyAccessExpression(node)) {
      const prefix = tokenPath(node.expression, seen);
      return prefix && [...prefix, node.name.text];
    }
    if (ts.isElementAccessExpression(node) && ts.isStringLiteral(node.argumentExpression)) {
      const prefix = tokenPath(node.expression, seen);
      return prefix && [...prefix, node.argumentExpression.text];
    }
    if (!ts.isIdentifier(node)) return null;
    const symbol = checker.getSymbolAtLocation(node);
    if (!symbol || seen.has(symbol)) return null;
    const next = new Set([...seen, symbol]);
    for (const declaration of symbol.declarations || []) {
      if (ts.isImportSpecifier(declaration)) {
        const source = declaration.parent.parent.parent;
        if (ts.isImportDeclaration(source) && source.moduleSpecifier.text === '@vsp/tokens/components' &&
          (declaration.propertyName?.text || declaration.name.text) === 'componentTokens') return [];
        if (ts.isImportDeclaration(source) && source.moduleSpecifier.text === '@vsp/tokens/generated')
          return ['@foundation', declaration.propertyName?.text || declaration.name.text];
      }
      if (ts.isVariableDeclaration(declaration) && declaration.initializer &&
        (declaration.parent.flags & ts.NodeFlags.Const)) return tokenPath(declaration.initializer, next);
    }
    return null;
  }
  for (const file of files) {
    if(file.endsWith('.css')){
      const content=fs.readFileSync(file,'utf8').replace(/\/\*[\s\S]*?\*\//g,m=>m.replace(/[^\n]/g,' ')).replace(/(["'])(?:\\.|(?!\1)[^\\])*?\1/g,m=>m.replace(/[^\n]/g,' '));
      for(const match of content.matchAll(/var\(\s*(--vsp-component-([A-Za-z]+)-([A-Za-z]+))(?=[\s,)])/g))results.push({id:match[2]+'.'+match[3],kind:'canonical-css-variable',file:path.relative(base,file),expression:match[0],line:content.slice(0,match.index).split('\n').length});
      continue;
    }
    const source = program.getSourceFile(file);
    const scopedAliases=registry.filter(a=>path.resolve(tokenRoot,a.file)===path.resolve(file)&&new RegExp('--'+escape(a.legacy)+'\\s*:[^;]*var\\(\\s*--vsp-component-'+escape(a.role.replace('.','-'))+'(?=[,\\s)])').test(generated));
    function styleContext(node){for(let p=node.parent;p&&!ts.isSourceFile(p);p=p.parent){if(ts.isJsxAttribute(p)&&['className','style'].includes(p.name.getText(source)))return true;if(ts.isCallExpression(p)&&['cn','clsx','cva'].includes(p.expression.getText(source)))return true;}return false;}

    function visit(node) {
      if((ts.isStringLiteral(node)||ts.isNoSubstitutionTemplateLiteral(node))&&styleContext(node)){
        for(const alias of scopedAliases)if(node.text.includes('var(--'+alias.legacy+')'))results.push({id:alias.role,kind:'css-canonical-alias',file:path.relative(base,file),expression:'var(--'+alias.legacy+')',line:source.getLineAndCharacterOfPosition(node.getStart(source)).line+1});
        for(const match of node.text.matchAll(/var\(\s*(--vsp-component-([A-Za-z]+)-([A-Za-z]+))(?=[\s,)])/g))results.push({id:match[2]+'.'+match[3],kind:'canonical-css-variable',file:path.relative(base,file),expression:match[0],line:source.getLineAndCharacterOfPosition(node.getStart(source)).line+1});
      }
      if (ts.isPropertyAccessExpression(node) || ts.isElementAccessExpression(node)) {
        const parts = tokenPath(node);
        if (parts?.[0] === '@foundation' && parts.length === 3) results.push({kind:'foundation-alias',ref:parts.slice(1).join('.'),file:path.relative(base,file),expression:node.getText(source),line:source.getLineAndCharacterOfPosition(node.getStart(source)).line+1});
        if (parts?.length === 2 && parts[0] !== '@foundation') results.push({id:parts.join('.'), file:path.relative(base,file),
          expression:node.getText(source), line:source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1});
      }
      ts.forEachChild(node, visit);
    }
    visit(source);
  }
  return results;
}
export function runtimeFiles(root) {
  return fs.readdirSync(root,{withFileTypes:true}).flatMap(entry => {
    const file=path.join(root,entry.name);
    return entry.isDirectory()?runtimeFiles(file):/\.(?:tsx?|css)$/.test(entry.name)?[file]:[];
  });
}
export function auditBindings(contract, bindings, evidence) {
  const matched=[], missing=[], extra=[], invalid=[];
  const ids=new Set(Object.entries(contract.tokens).flatMap(([owner,roles])=>Object.keys(roles).map(role=>owner+'.'+role)));
  for (const [id,binding] of Object.entries(bindings)) {
    if (!ids.has(id)) {extra.push({id,...binding});continue;}
    const [owner,role]=id.split('.');
    const found=evidence.find(item=>(['css-canonical-alias','canonical-css-variable'].includes(binding.kind)?item.kind===binding.kind&&item.id===id:binding.kind==='foundation-alias' ? item.kind==='foundation-alias' && item.ref===contract.tokens[owner][role].ref && item.ref===binding.ref : item.id===id) && path.resolve(item.file)===path.resolve(binding.file) && item.expression===binding.expression);
    if (!found) invalid.push({id,...binding,reason:'No matching imported canonical token access in the TypeScript AST'});
    else matched.push({id,...binding,line:found.line});
  }
  const matchedIds=new Set(matched.map(item=>item.id));
  for(const [owner,roles] of Object.entries(contract.tokens))for(const [role,definition] of Object.entries(roles)) {
    const id=owner+'.'+role;
    if(!matchedIds.has(id))missing.push({id,nativeSource:definition.source});
  }
  return {counts:{matched:matched.length,missing:missing.length,extra:extra.length,different:invalid.length},matched,missing,extra,invalid,
    note:'Verified static imported token access with lexical scope and exact role; not executed-state, data-flow or visual parity.'};
}
