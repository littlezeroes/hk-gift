import {compileCssAliases} from './css-aliases.mjs';
import fs from 'node:fs';import assert from 'node:assert/strict';import * as T from '../src/tokens/generated.ts';
const cssName=p=>'--vsp-'+p.replaceAll('.','-');
const flat=(o,p='',r={})=>{for(const[k,v]of Object.entries(o)){const key=p?p+'.'+k:k;if(v&&typeof v==='object')flat(v,key,r);else r[key]=v}return r};
const contract=JSON.parse(fs.readFileSync('tokens/components.json','utf8'));
const environments=Object.fromEntries(['light','dark','gsm'].map(mode=>[mode,{...T,text:mode==='gsm'?T.textGsm:T.text,colors:T.themes[mode],metrics:T.themeMetrics[mode]}]));
compileCssAliases({aliases:JSON.parse(fs.readFileSync('legacy/canonical-aliases.json','utf8')).aliases,legacy:JSON.parse(fs.readFileSync('legacy/components.json','utf8')),contract,environments});
const componentValues=mode=>Object.fromEntries(Object.entries(contract.tokens).map(([owner,roles])=>[owner,Object.fromEntries(Object.entries(roles).map(([role,d])=>[role,d.ref?d.ref.split('.').reduce((v,k)=>v?.[k],environments[mode]):d.value]))]));
const definitions={};let css='/* Generated from canonical Native token contract. Numeric foundation lengths serialize to CSS px. */\n';
for(const mode of ['light','dark','gsm']){
 const values={...flat(componentValues(mode),'component'),...flat(T.themes[mode],'colors'),...flat(T.themeMetrics[mode],'metrics'),...flat(T.space,'space'),...flat(T.radius,'radius'),...flat(T.elevation,'elevation'),...flat(mode==='gsm'?T.textGsm:T.text,'text')};
 css+=(mode==='light'?':root':`[data-theme="${mode}"]`)+' {\n';
 for(const [key,value]of Object.entries(values)){
  let v=value;
  if(typeof v==='number')v=String(v)+(/^(space|radius)\.|\.(fontSize|lineHeight|letterSpacing|backdropBlur)$/.test(key)?'px':'');
  if(key.endsWith('.fontFamily'))v='"'+v+'"';
  css+=`  ${cssName(key)}: ${v};\n`;definitions[mode+'.'+key]={value,cssName:cssName(key),cssValue:v};
 }
 css+='}\n';
}
for(const [weight,file]of [['400','Regular'],['500','Medium'],['600','SemiBold'],['700','Bold']])css+=`@font-face{font-family:Inter_${weight}${file};src:url('/fonts/inter-3.19/Inter-${file}.otf');font-weight:${weight}}\n`;
for(const [weight,name]of [['400','Regular'],['500','Medium'],['600','SemiBold'],['700','Bold']])css+=`@font-face{font-family:GoogleSansFlex_${weight}${name};src:url('/fonts/native/GoogleSansFlex_${weight}${name}.ttf');font-weight:${weight}}\n`;
const outputs={'src/tokens/web.generated.css':css,'src/tokens/css-representation.json':JSON.stringify(definitions,null,2)+'\n'};
for(const[f,v]of Object.entries(outputs))if(process.argv.includes('--check'))assert.equal(fs.readFileSync(f,'utf8'),v,`Stale ${f}`);else fs.writeFileSync(f,v);
console.log(`Canonical CSS: ${Object.keys(definitions).length} mode-specific representations.`);
