"use client"
import { useSyncExternalStore } from "react"
export type GameCue="tap"|"collect"|"invalid"|"hop"|"win"|"lose"|"chest"
const KEY="vinclub-tet-sound"
const listeners=new Set<()=>void>()
let context:AudioContext|null=null,music:AudioBufferSourceNode|null=null,loading:Promise<void>|null=null,unlocked=false
const buffers=new Map<string,AudioBuffer>()
const onChange=(fn:()=>void)=>{listeners.add(fn);window.addEventListener('storage',fn);return()=>{listeners.delete(fn);window.removeEventListener('storage',fn)}}
function enabled(){try{return localStorage.getItem(KEY)!=="off"}catch{return true}}
function startMusic(){
 if(!context||music||!unlocked||!enabled()||document.visibilityState==='hidden')return
 const buffer=buffers.get('music');if(!buffer)return
 music=context.createBufferSource();music.buffer=buffer;music.loop=true
 const gain=context.createGain();gain.gain.value=.2;music.connect(gain);gain.connect(context.destination);music.start()
}
function stopMusic(){music?.stop();music?.disconnect();music=null}
export function unlockGameAudio(){
 if(typeof window==='undefined'||!enabled())return
 /* iOS: Web Audio im khi gạt công tắc Im lặng — audioSession 'playback' cho game phát tiếng như app nhạc */
 try{const session=(navigator as Navigator&{audioSession?:{type:string}}).audioSession;if(session)session.type='playback'}catch{/* Safari < 17 */}
 if(!context){
  context=new AudioContext()
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){stopMusic();void context?.suspend()}else if(enabled()&&unlocked){void context?.resume().then(startMusic)}})
 }
 unlocked=true;void context.resume().catch(()=>{})
 if(!loading)loading=Promise.all(['tap','collect','invalid','hop','win','lose','chest','music'].map(async name=>{
  try{const response=await fetch(`/vinclub/tet-2027/audio/${name==='music'?'spring-music.mp3':name+'.wav'}?v=soft-touch4`);if(!response.ok)return;buffers.set(name,await context!.decodeAudioData(await response.arrayBuffer()))}catch{/* Play remains available if sound cannot load. */}
 })).then(()=>startMusic())
 else startMusic()
}
export function playGameSound(cue:GameCue){
 if(!enabled())return
 unlockGameAudio()
 void loading?.then(()=>{
  if(!enabled()||!context||document.visibilityState==='hidden')return
  const buffer=buffers.get(cue);if(!buffer)return
  const source=context.createBufferSource(),gain=context.createGain();source.buffer=buffer;gain.gain.value=({tap:.45,collect:.6,invalid:.42,hop:.5,win:.75,lose:.6,chest:.75} as const)[cue];source.connect(gain);gain.connect(context.destination);source.start()
 })
}
export function useGameAudio(){
 const soundOn=useSyncExternalStore(onChange,enabled,()=>true)
 function toggleSound(){const next=!enabled();try{localStorage.setItem(KEY,next?'on':'off')}catch{/* preference is optional */}if(next)unlockGameAudio();else {stopMusic();void context?.suspend()}for(const listener of listeners)listener()}
 return{soundOn,toggleSound}
}
/* iOS chỉ cho phát tiếng sau một cú chạm: mở khóa âm thanh (và nhạc nền) ở lần chạm/bấm đầu tiên bất kỳ trong game,
   không đợi tới lúc bấm ô trong ván chơi. */
if (typeof window !== 'undefined') {
 (window as Window & {__gameAudio?: boolean}).__gameAudio = true
 const first = () => { unlockGameAudio(); window.removeEventListener('touchend', first, true); window.removeEventListener('click', first, true) }
 /* Tiếng 'tap' cho mọi nút giao diện của game (không chỉ ô trong ván) */
 window.addEventListener('click', event => {
  const target = event.target as Element | null
  if (!target || target.closest('[data-game-sound="silent"]') || target.closest('[data-tile],[class*="tile"]')) return
  /* Nút thật hoặc phần tử bấm được (thẻ, cửa, ô chọn… dùng onClick nên không phải <button>): nhận theo con trỏ bàn tay */
  let el: Element | null = target, tappable = false
  for (let i = 0; el && i < 6; i++, el = el.parentElement) {
   if (el.matches('button,[role=button],[role=tab],a,label,input,select') || getComputedStyle(el).cursor === 'pointer') { tappable = true; break }
  }
  if (tappable) playGameSound('tap')
 }, true)
 window.addEventListener('touchend', first, true)
 window.addEventListener('click', first, true)
}
