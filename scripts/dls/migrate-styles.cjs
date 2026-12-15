// One-time migration: preserve measured V15 values in a versioned DLS profile.
// It does not change the canonical Figma export or coerce 22px to 24px.
const fs=require('fs'),path=require('path'),crypto=require('crypto'),postcss=require('postcss');
const root=path.resolve(__dirname,'../..'),dls=path.resolve(process.argv[2]||path.join(root,'../vsp-design-os'));
const dest=path.join(dls,'src/adapters/react-dom'),source=path.join(dls,'tokens/react-dom-v15.json');
const contract=fs.existsSync(source)?JSON.parse(fs.readFileSync(source)): {profile:'web-v15-22',authority:'Measured VinClub V15 preservation profile; extends VSP DLS without changing canonical Figma tokens.',tokens:{},styles:[]};
const hash=s=>crypto.createHash('sha256').update(s).digest('hex').slice(0,8);
function token(kind,value){const plain=value.replace(/^-/,'negative-').replace(/\./g,'point-').replace(/[^a-zA-Z0-9]+/g,'-').replace(/^-|-$/g,'');const name=`--vsp-v15-${kind}-${plain.length<24?plain:hash(value)}`;if(contract.tokens[name]&&contract.tokens[name]!==value)throw Error('Token collision '+name);contract.tokens[name]=value;return `var(${name})`;}
function transform(value,prop){const strings=[];value=value.replace(/url\([^)]*\)|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g,s=>`__ASSET_${strings.push(s)-1}__`);
 value=value.replace(/\b(?:rgba?|hsla?)\([^()]*\)|#[\da-f]{3,8}\b/gi,v=>token('material',v));
 value=value.replace(/(?<![\w-])(-?(?:\d+\.?\d*|\.\d+))(px|rem|em|ms|s|deg)\b/g,(v,n,u)=>{const kind=/^(font-size)$/.test(prop)?'type-size':prop==='line-height'?'type-leading':/radius/.test(prop)?'radius':/padding|margin|gap/.test(prop)?'space':/ms|^s$/.test(u)?'motion-time':u==='deg'?'angle':'dimension';return token(kind,v)});
 value=value.replace(/(?<![-\w])(?:white|black)(?![-\w])/g,v=>token('material',v));
 if(/^(font-weight|opacity)$/.test(prop)&&/^-?(?:\d*\.)?\d+$/.test(value))value=token(prop,value);
 return value.replace(/__ASSET_(\d+)__/g,(_,i)=>strings[i]);}
const groups=[['app/(vinclub)/vinclub-home/visual-10','home'],['app/(vinpay)/ui-templates/sumeria/vsp','utilities'],['app/(vinclub)/vinclub-home/wallet-layouts','wallet-layouts'],['app/(vinclub)/vinclub-home/utilities-options','utilities-options']];
for(const [folder,category]of groups){for(const file of fs.readdirSync(path.join(root,folder))){if(!file.endsWith('.css'))continue;const sourceFile=path.join(root,folder,file);let css=fs.readFileSync(sourceFile,'utf8');if(css.startsWith('/* DLS source:'))continue;const ast=postcss.parse(css);ast.walkDecls(decl=>{decl.value=transform(decl.value,decl.prop)});const sourceRel=`styles/${category}/${file}`;const output=path.join(dest,sourceRel);fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,ast.toString());contract.styles.push({app:path.relative(root,sourceFile),source:sourceRel});}}
for(const appFile of JSON.parse(fs.readFileSync(path.join(root,'scripts/dls/extra-styles.json')))){
 const p=path.join(root,appFile);if(!fs.existsSync(p))continue;let css=fs.readFileSync(p,'utf8');if(css.startsWith('/* DLS source:'))continue;const ast=postcss.parse(css);ast.walkDecls(decl=>decl.value=transform(decl.value,decl.prop));const file='styles/overlays/'+path.basename(appFile);fs.mkdirSync(path.join(dest,'styles/overlays'),{recursive:true});fs.writeFileSync(path.join(dest,file),ast.toString());contract.styles.push({app:appFile,source:file});
}
for(const file of ['glass-bar.module.css','wallet-panel.css']){const p=path.join(dest,file);const ast=postcss.parse(fs.readFileSync(p,'utf8'));ast.walkDecls(decl=>{decl.value=transform(decl.value,decl.prop)});fs.writeFileSync(p,ast.toString());}
// Tier material ink belongs to the design profile; membership thresholds remain app logic.
const member=path.join(dest,'membership-card-face.tsx');let ts=fs.readFileSync(member,'utf8');ts=ts.replace(/"(#[\da-f]{3,8})"/gi,(_,v)=>JSON.stringify(token('tier-ink',v)));fs.writeFileSync(member,ts);
for(const file of ['glass-surface.tsx']){const p=path.join(dest,file);let ts=fs.readFileSync(p,'utf8').replace(/"(#[\da-f]{3,8})"/gi,(_,v)=>JSON.stringify(token('material',v)));fs.writeFileSync(p,ts);}
for(const entry of contract.styles){const p=path.join(dest,entry.source);const ast=postcss.parse(fs.readFileSync(p,'utf8'));ast.walkDecls(d=>{if(d.prop!=='initial-value')d.value=transform(d.value,d.prop)});fs.writeFileSync(p,ast.toString());}
contract.styles=[...new Map(contract.styles.map(v=>[v.app,v])).values()];fs.writeFileSync(source,JSON.stringify(contract,null,2)+'\n');console.log(`${Object.keys(contract.tokens).length} tokens; ${contract.styles.length} stylesheets in DLS`);
