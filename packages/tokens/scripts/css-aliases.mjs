/** Explicit semantic adapters; fail before generating CSS if a mode would change the approved web value. */
export function compileCssAliases({aliases,legacy,contract,environments}){
 const result={};const seen=new Set();
 for(const alias of aliases){
  if(seen.has(alias.legacy)||!Object.hasOwn(legacy,alias.legacy)||!alias.semantic||!alias.property||!alias.file)throw Error('Invalid/duplicate web alias '+alias.legacy);seen.add(alias.legacy);
  const [owner,role,...extra]=alias.role.split('.'),definition=contract.tokens[owner]?.[role];if(extra.length||!definition)throw Error('Unknown canonical role '+alias.role);
  const old=legacy[alias.legacy],match=String(old).match(/^(-?[\d.]+)(px|ms|%)?$/);if(!match)throw Error('Adapter needs a literal baseline: '+alias.legacy);
  let expected;
  for(const [mode,env] of Object.entries(environments)){const value=definition.ref?definition.ref.split('.').reduce((v,k)=>v?.[k],env):definition.value;if(value===undefined||typeof value==='object')throw Error('Unresolved/non-scalar alias '+alias.role);const rendered=typeof value==='number'?String(value)+(match[2]||''):String(value);if(rendered!==old)throw Error(`Web value would change: ${alias.legacy} (${mode}) ${old} -> ${rendered}`);expected=value;}
  const variable='--vsp-component-'+owner+'-'+role;
  result[alias.legacy]={...alias,canonicalVariable:variable,value:expected,expression:match[2]&&match[2]!=='%'?`calc(var(${variable}, ${expected}) * 1${match[2]})`:`var(${variable}, ${expected})`};
 }
 return result;
}
