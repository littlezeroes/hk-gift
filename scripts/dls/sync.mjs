import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const dls=path.resolve(process.argv[2]||path.join(root,'../vsp-design-os'));
execFileSync(process.execPath,[path.join(dls,'scripts/build-react-dom.mjs')],{stdio:'pipe'});
const source=path.join(dls,'src/adapters/react-dom'),dest=path.join(root,'apps/vinclub/dls/react');
fs.cpSync(source,dest,{recursive:true});
if(fs.existsSync(path.join(source,'assets')))fs.cpSync(path.join(source,'assets'),path.join(root,'public/vsp-dls'),{recursive:true});
if(fs.existsSync(path.join(source,'asset-manifest.json')))for(const asset of JSON.parse(fs.readFileSync(path.join(source,'asset-manifest.json'))).assets){
  const target=path.join(root,'public',asset.url);
  fs.mkdirSync(path.dirname(target),{recursive:true});
  fs.copyFileSync(path.join(source,asset.source),target);
}
for(const file of ['glass-bar.tsx']){const p=path.join(dest,file);fs.writeFileSync(p,fs.readFileSync(p,'utf8').replace('../../ui/organisms/GlassBar/glass-lens.json','./glass-lens.json'));}
fs.copyFileSync(path.join(dls,'src/ui/organisms/GlassBar/glass-lens.json'),path.join(dest,'glass-lens.json'));
const contract=JSON.parse(fs.readFileSync(path.join(dls,'tokens/react-dom-v15.json')));
for(const file of contract.styles){const consumer=path.join(root,file.app),target=path.join(dest,file.source),rel=path.relative(path.dirname(consumer),target).split(path.sep).join('/');fs.writeFileSync(consumer,`/* DLS source: ${file.source}; sync with node scripts/dls/sync.mjs */\n@import "${rel.startsWith('.')?rel:'./'+rel}";\n`);}
for(const file of ['app/(vinclub)/globals.css','app/(vinpay)/globals.css']){const p=path.join(root,file);let css=fs.readFileSync(p,'utf8');const rel=path.relative(path.dirname(p),path.join(dest,'tokens.css')).split(path.sep).join('/');const line=`@import "${rel}";`;if(!css.includes(line))fs.writeFileSync(p,line+'\n'+css);}
fs.writeFileSync(path.join(dest,'source.json'),JSON.stringify({source:'vsp-design-os/src/adapters/react-dom',profile:contract.profile,components:JSON.parse(fs.readFileSync(path.join(source,'profile.json'))).components,styles:contract.styles,tokens:Object.keys(contract.tokens).length},null,2)+'\n');
console.log(`Installed React DLS: ${contract.styles.length} stylesheets, ${Object.keys(contract.tokens).length} profile tokens.`);
