/* VCL state list, read from the Design Engine review tool (D) so ids and URLs never drift from what reviewers open.
   Scope = every state of the catalogs in D/public/cloud-scope.js (CLOUD_CATALOGS) + the Home screen cases. */
import path from 'node:path';
import {pathToFileURL} from 'node:url';

export async function loadCases(dsRoot) {
  const pub = file => pathToFileURL(path.join(dsRoot, 'public', file)).href;
  const [{cases, caseUrl}, {catalogFiles}, {CLOUD_CATALOGS}, {screens}] = await Promise.all(
    ['cases.js', 'catalog.js', 'cloud-scope.js', 'screens.js'].map(f => import(pub(f))));
  const byId = new Map(cases.map(c => [c.id, c]));
  const ids = [
    ...screens.find(s => s.id === 'home').cases,
    ...catalogFiles.filter(f => CLOUD_CATALOGS.includes(f.id))
      .flatMap(f => f.screens.flatMap(s => s.states.map(st => `${s.prefix || f.prefix}-${st.key}`))),
  ];
  const missing = ids.filter(id => !byId.has(id));
  if (missing.length) throw new Error('Case ids missing from cases.js: ' + missing.join(', '));
  return [...new Set(ids)].map(id => {
    const item = byId.get(id);
    return {id, item, url: caseUrl(item), title: `${item.group} · ${item.title}`};
  });
}
