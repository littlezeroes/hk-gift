import type { Board } from "./puzzle-engine"
const SIDE=6
export function adjacent(a:number,b:number){return a>=0&&b>=0&&a<36&&b<36&&Math.abs(a%6-b%6)+Math.abs(Math.floor(a/6)-Math.floor(b/6))===1}
export function matches(board:Board):number[]{
 const found=new Set<number>()
 for(let axis=0;axis<2;axis++)for(let line=0;line<SIDE;line++){
  let start=0
  while(start<SIDE){let end=start+1;const at=(p:number)=>axis? p*SIDE+line:line*SIDE+p
   while(end<SIDE&&board[at(end)]?.kind===board[at(start)]?.kind)end++
   if(end-start>=3)for(let p=start;p<end;p++)found.add(at(p))
   start=end
  }
 }
 return [...found]
}
export function exchange(board:Board,a:number,b:number):Board{const next=[...board];[next[a],next[b]]=[next[b],next[a]];return next}
export function swaps(board:Board){
 const found:{a:number;b:number;match:number[]}[]=[]
 for(let a=0;a<36;a++)for(const b of[a+1,a+6]){
  if(!adjacent(a,b)||board[a].kind===board[b].kind)continue
  const match=matches(exchange(board,a,b));if(match.includes(a)||match.includes(b))found.push({a,b,match})
 }
 return found
}
/** Stable opening with a guaranteed, teachable vertical swap (1 ↔ 7). */
export function matchBoard(target=0,random=Math.random,startId=0):Board{
 const board:Board=[]
 for(let i=0;i<36;i++){
  const blocked=new Set<number>()
  if(i%6>=2&&board[i-1].kind===board[i-2].kind)blocked.add(board[i-1].kind)
  if(i>=12&&board[i-6].kind===board[i-12].kind)blocked.add(board[i-6].kind)
  const options=[0,1,2,3,4].filter(k=>!blocked.has(k))
  const kind=i===0||i===2||i===7?target:i===1?(target+1)%5:options[Math.min(options.length-1,Math.floor(random()*options.length))]
  board.push({id:startId+i,kind})
 }
 return board
}
function refill(board:Board,removed:number[],random:()=>number){
 const gone=new Set(removed),next:Board=Array(36);let id=Math.max(...board.map(t=>t.id))+1
 for(let col=0;col<6;col++){
  const kept=board.filter((_,i)=>i%6===col&&!gone.has(i)),missing=6-kept.length
  for(let row=0;row<6;row++)next[row*6+col]=row<missing?{id:id++,kind:Math.min(4,Math.floor(random()*5))}:kept[row-missing]
 }
 return next
}
export interface MatchWave{board:Board;removed:number[];counts:number[];next:Board}
export function resolveExchange(board:Board,a:number,b:number,random=Math.random):{waves:MatchWave[];board:Board;shuffled:boolean}|null{
 if(!adjacent(a,b)||board[a].kind===board[b].kind)return null
 let current=exchange(board,a,b),removed=matches(current)
 if(!removed.includes(a)&&!removed.includes(b))return null
 const waves:MatchWave[]=[]
 for(let chain=0;removed.length&&chain<12;chain++){
  const counts=[0,0,0,0,0];removed.forEach(i=>counts[current[i].kind]++)
  const next=refill(current,removed,random);waves.push({board:current,removed,counts,next});current=next;removed=matches(current)
 }
 const shuffled=removed.length>0||swaps(current).length===0
 if(shuffled)current=matchBoard(board[a].kind,random,Math.max(...current.map(t=>t.id))+1)
 return{waves,board:current,shuffled}
}
