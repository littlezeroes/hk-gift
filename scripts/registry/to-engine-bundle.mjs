import path from 'node:path';
import { isMain, option, readJson, registryPath, writeJson } from './common.mjs';

export function toEngineBundle(registry) {
  const catalogItems=registry.items.filter(item=>item.meta.engine.id);
  const screenId=item=>item.meta.engine.screenId||(item.meta.engine.id==='transfer'?'u-transfer':'cat-'+item.meta.engine.id);
  const inProgress=new Set(registry.items.flatMap(item=>(item.meta.engine.statuses||[])
    .filter(s=>s.status==='in-progress'&&(s.id!==screenId(item)||item.meta.status==='in-progress')).map(s=>s.id)));
  const ordered=(order,values)=>order.map(id=>{const value=values.find(v=>v.id===id);if(!value)throw Error(`Missing ordered Engine entry ${id}`);return value;});
  return {
    folders: registry.engine.folders,
    componentStates: registry.engine.componentStates,
    files: catalogItems.map(item => {
      const {caseGroups,screens,statuses,...engine}=item.meta.engine;
      return {...engine,title:item.title,screens:item.screens,flows:item.flows,
        ...(!item.meta.engineMissingArrays?.includes('diagrams')?{diagrams:item.diagrams}:{})};
    }),
    engine: {
      ...registry.engine,
      caseGroups:ordered(registry.engine.caseGroupOrder,registry.items.flatMap(i=>i.meta.engine.caseGroups||[])),
      screens:registry.items.flatMap(i=>i.meta.engine.screens||[]),
      inProgressRoots:registry.engine.inProgressOrder.filter(id=>inProgress.has(id)),
      cloud:{...registry.engine.cloud,catalogs:registry.engine.cloud.catalogOrder.filter(id=>catalogItems.some(i=>i.meta.engine.id===id&&i.meta.publish))},
    },
  };
}
if (isMain(import.meta.url)) {
  const bundle = toEngineBundle(readJson(registryPath));
  const out = option('--out');
  if (out) writeJson(path.resolve(out), bundle);
  console.log(`${bundle.files.length} files · ${bundle.files.reduce((n, f) => n + f.screens.reduce((m, s) => m + s.states.length, 0), 0)} states${out ? ` → ${out}` : ' (summary only)'}`);
}
