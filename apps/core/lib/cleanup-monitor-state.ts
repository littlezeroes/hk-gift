/** Execution progress is distinct from final design acceptance. Missing evidence stays pending. */
export type PipelineStepStatus = 'pending' | 'running' | 'done' | 'failed' | 'blocked' | 'skipped';
export type PipelineStep = { id: string; label: string; status: PipelineStepStatus; detail: string };
export type PipelineInput = { progress: string; execution?: unknown; roles?: Record<string, unknown>; pages?: unknown };
type Obj = Record<string, unknown>;
const object = (x: unknown): Obj | undefined => x && typeof x === 'object' && !Array.isArray(x) ? x as Obj : undefined;
const text = (x: unknown) => typeof x === 'string' ? x : '';
const phases = [['scout','Scout'],['worker','Worker / page'],['gate','Gate'],['qa-struct','QA cấu trúc'],['qa-visual','QA ảnh'],['fix','Fixer'],['recheck','Recheck'],['report','Report']];
export function derivePipeline(input: PipelineInput) {
  const roles = input.roles ?? {};
  const result = (key: string) => object(roles[key] ?? roles[`${key}.json`]);
  const steps: PipelineStep[] = phases.map(([id,label]) => ({ id,label,status:'pending',detail:'Chưa có bằng chứng chạy' }));
  const get = (id: string) => steps.find(s => s.id === id)!;
  const progress = input.progress.slice(input.progress.lastIndexOf('===== XƯỞNG CODEX:') >= 0 ? Math.max(0,input.progress.lastIndexOf('===== XƯỞNG CODEX:')) : 0);
  const events = new Map<string,{exit?:number;started:boolean;index:number}>();
  for (const match of progress.matchAll(/(?:▶\s+([\w-]+)|■\s+([\w-]+)\s+exit=(\d+))/g)) {
    const key=match[1] || match[2]; events.set(key,{started:true,exit:match[3] === undefined ? undefined : Number(match[3]),index:match.index!});
  }
  const verdict = (r: Obj | undefined): PipelineStepStatus | undefined => {
    if (!r) return;
    const label=text(r.verdict || r.status).toUpperCase();
    if (r.error || label === 'BLOCKED' || (Array.isArray(r.missingEvidence) && r.missingEvidence.length)) return 'blocked';
    if (r.pass === false || ['FAIL','FAILED','ERROR'].includes(label)) return 'failed';
    if (r.pass === true || ['PASS','DONE','COMPLETE','COMPLETED'].includes(label)) return 'done';
  };
  const apply = (id: string, key=id, valid?: (r: Obj)=>boolean) => {
    const step=get(id), event=events.get(key), r=result(key);
    if (event) {step.status=event.exit === undefined ? 'running' : event.exit !== 0 ? 'failed' : 'blocked';step.detail=event.exit === undefined ? 'Đang chạy' : `exit=${event.exit}${event.exit === 0 ? '; đang kiểm kết quả' : ''}`;}
    const v=verdict(r);
    if (v === 'blocked' || v === 'failed') {step.status=v;step.detail=text(r?.error || r?.problem) || `Kết quả ${v}`;}
    else if (event?.exit === 0 && r && (!valid || valid(r)) && (v === 'done' || valid)) {step.status='done';step.detail='Đã chạy xong và có kết quả hợp lệ';}
    else if (event?.exit === 0 && r) {step.status='blocked';step.detail='Kết quả chưa chứng minh hoàn tất';}
    return step;
  };
  const pages=object(input.pages) ?? result('pages');
  const validInventory = (r: Obj) => typeof r.localPageId === 'string' && !!r.localPageId && Array.isArray(r.pages) && r.pages.length > 0 && r.pages.every(p=>{const v=object(p);return typeof v?.id === 'string' && !!v.id && typeof v.flow === 'string' && !!v.flow;});
  apply('scout','scout',r=>validInventory(pages ?? r) && !r.error);
  // Inventory alone cannot override a semantic Scout error or an unsuccessful process.
  const pageIds = new Set<string>();
  if (pages && validInventory(pages)) {for (const p of pages.pages as Obj[]) pageIds.add(text(p.id));pageIds.add(text(pages.localPageId));}
  const workerEvents = new Map<string,{exit?:number}>();
  for (const line of progress.split('\n')) { const m=line.match(/codex worker (start|done)\s+\S+\s+(\S+)/); if(m) {const exit=line.match(/exit=(\d+)/);workerEvents.set(m[2],{exit:m[1] === 'start' || !exit ? undefined : Number(exit[1])});} }
  let workerCompleted=0;
  const workerWarnings: string[]=[];
  const worker=get('worker');
  for (const [page,event] of workerEvents) {
    const r=result(`worker-${page.replaceAll(':','-')}`), v=verdict(r);
    if (event.exit !== undefined && event.exit !== 0) {worker.status='failed';worker.detail=`Page ${page}: exit=${event.exit}`;continue;}
    if (v === 'blocked' || v === 'failed') {worker.status=v;worker.detail=`Page ${page}: ${text(r?.error || r?.problem) || v}`;continue;}
    if (event.exit === 0 && ['xong','done'].includes(text(r?.b1).toLowerCase()) && ['xong','done'].includes(text(r?.b2).toLowerCase()) && !r?.problem) {if (pageIds.has(page)) workerCompleted++;
      const logLines=Array.isArray(r?.lastLines) ? r.lastLines.map(text).join('\n') : '';
      const errors=[...logLines.matchAll(/(?:errors?|fail)\s*[:=]?\s*(\d+)/gi)].reduce((sum,m)=>sum+Number(m[1]),0);
      if(errors) workerWarnings.push(`page ${page}: log còn ${errors} lỗi; Gate phải xác minh`);}
    else if (worker.status !== 'failed' && worker.status !== 'blocked') {worker.status=event.exit === 0 ? 'blocked' : 'running';worker.detail=event.exit === 0 ? `Page ${page}: B1/B2 chưa đủ` : `Đang xử lý page ${page}`;}
  }
  const workerTotal=pageIds.size;
  if(worker.status === 'running') { const stage=progress.split('\n').filter(line=>/B[12]|localize|relink/.test(line)).at(-1);if(stage) worker.detail += ` · ${stage.trim().slice(0,180)}`; }
  if (workerTotal && workerCompleted === workerTotal && !['failed','blocked'].includes(worker.status)) {worker.status='done';worker.detail=`Đã xong ${workerCompleted}/${workerTotal} page (gồm Local Components)`;}
  else if (worker.status === 'pending' && workerCompleted) {worker.status='blocked';worker.detail=`Mới xác nhận ${workerCompleted}/${workerTotal} page`;}
  if(workerWarnings.length) worker.detail += ` · B1/B2 đã kết thúc, chưa chứng minh sạch lỗi: ${workerWarnings.join('; ')}`;
  // A living supervisor is not proof that a dispatched mutation has a known outcome.
  let workerTransport: string | undefined;
  for(const line of progress.split('\n')) {
    if(/codex worker start|codex worker done.*exit=0|▶\s+[\w-]+|kết quả B1=(?:xong|done) B2=(?:xong|done)/.test(line)) workerTransport=undefined;
    if(/run \d+:/.test(line) && !/(?:errors?|fail)\s*[:=]?\s*[1-9]|remaining (?:True|true)/.test(line)) workerTransport=undefined;
    if(/ERR/.test(line) && /E_OUTCOME_UNKNOWN|E_TIMEOUT|Plugin chưa kết nối|transport disconnected/i.test(line)) {
      workerTransport=/E_OUTCOME_UNKNOWN|transport disconnected/i.test(line) ? 'E_OUTCOME_UNKNOWN: mất kết nối sau dispatch; chưa biết canvas đã đổi hay chưa, cần kiểm tra trước khi tiếp tục' : /E_TIMEOUT/.test(line) ? 'E_TIMEOUT: chưa nhận được kết quả; chờ kiểm tra job/canvas trước khi tiếp tục' : 'Plugin chưa kết nối; Worker đang bị chặn';
    }
  }
  if(workerTransport && workerEvents.size && !['done','failed'].includes(worker.status)) {worker.status='blocked';worker.detail=workerTransport + (workerWarnings.length ? ` · ${workerWarnings.join('; ')}` : '');}
  apply('gate','gate',r=>r.pass === true && Array.isArray(r.perPage) && r.perPage.length > 0 && r.perPage.every(p=>object(p)?.pass === true));
  apply('qa-struct','qa-struct',r=>r.verdict === 'PASS' && Array.isArray(r.auditedPages) && r.auditedPages.length > 0);
  apply('qa-visual','qa-visual',r=>r.verdict === 'PASS');
  apply('fix','fix',r=>Array.isArray(r.fixed) && Array.isArray(r.skipped) && r.skipped.length === 0);
  if(Array.isArray(result('fix')?.skipped) && (result('fix')!.skipped as unknown[]).length) {get('fix').status='blocked';get('fix').detail='Fixer còn issue chưa sửa';}
  apply('recheck','recheck',r=>r.verdict === 'PASS' && Array.isArray(r.auditedPages) && r.auditedPages.length > 0);
  const strict = result('strict-recheck') ?? result('strict-recheck/summary');
  if (strict) {const v=verdict(strict); if (v) {get('recheck').status=v;get('recheck').detail=`Strict audit: ${v}`;}}
  const visualRecheck = result('qa-visual-recheck');
  if (events.has('fix') && events.has('qa-visual-recheck')) {
    const ev=events.get('qa-visual-recheck')!,v=verdict(visualRecheck);
    if (ev.exit === undefined) {get('recheck').status='running';get('recheck').detail='Đang kiểm lại ảnh sau sửa';}
    else if (ev.exit !== 0 || v !== 'done') {get('recheck').status=v === 'blocked' ? 'blocked' : 'failed';get('recheck').detail='Kiểm lại ảnh chưa PASS';}
  }
  const report = result('report') ?? result('status');
  const finalMarker=/=====\s+(DONE|PASS|FAIL|BLOCKED)\s+[^\n]*report\.md/.test(progress);
  if (report && typeof report.status === 'string') {get('report').status='done';get('report').detail=`Đã tạo report: ${report.status}`;}
  else if(finalMarker) {get('report').status='blocked';get('report').detail='Log báo report; chưa đọc được kết quả report';}
  const cleanQa = ['qa-struct','qa-visual'].every(id=>get(id).status === 'done') && ['qa-struct','qa-visual'].every(id=>{const r=result(id);return Array.isArray(r?.issues) && r.issues.length === 0;});
  if (get('report').status === 'done' && cleanQa && !events.has('fix')) {get('fix').status='skipped';get('fix').detail='QA không có issue cần sửa';}
  const execution=object(input.execution);
  const stopped=execution?.running === false || ['stopped','finished','failed','blocked','idle','waiting'].includes(text(execution?.status || execution?.state).toLowerCase());
  for(const step of steps) if(stopped && step.status === 'running') {step.status='blocked';step.detail='Tiến trình đã dừng trước khi xác nhận kết quả';}
  const current=steps.find(s=>s.status === 'failed' || s.status === 'blocked') ?? [...steps].reverse().find(s=>s.status === 'running') ?? steps.find(s=>s.status === 'pending') ?? get('report');
  const waitingReason=current.status === 'blocked' || current.status === 'pending' ? current.detail : undefined;
  return {steps,currentStep:current.id,currentLabel:current.label,completedSteps:steps.filter(s=>s.status === 'done' || s.status === 'skipped').length,totalSteps:steps.length,detail:current.detail,workerCompleted,workerTotal,waitingReason};
}
