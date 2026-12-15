/** Search-bar → global-search container morph, inspired by Google AI Mode on60fps.
 * Animate the actual surface and actual field; never scale a screenshot or the text.
 */
export async function animateGlobalSearch(dialog:HTMLDialogElement,source:HTMLElement|null,closing=false){
  const form=dialog.querySelector<HTMLElement>('.s20-ai-form'),box=dialog.getBoundingClientRect(),origin=source?.getBoundingClientRect()
  if(!form||!origin||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const field=form.getBoundingClientRect(),top=Math.max(0,origin.top-box.top),left=Math.max(0,origin.left-box.left),right=Math.max(0,box.right-origin.right),bottom=Math.max(0,box.bottom-origin.bottom)
  const crop=`inset(${top}px ${right}px ${bottom}px ${left}px round 28px)`,full='inset(0px 0px 0px 0px round 28px)',from=`translate(${origin.left-field.left}px,${origin.top-field.top}px)`
  const duration=closing?320:560,easing=closing?'cubic-bezier(.4,0,.2,1)':'cubic-bezier(.16,1,.3,1)'
  dialog.dataset.searchMotion=closing?'closing':'opening'
  const animations=[dialog.animate({clipPath:closing?[full,crop]:[crop,full]},{duration,easing,fill:'both'}),form.animate({transform:closing?['translate(0,0)',from]:[from,'translate(0,0)']},{duration,easing,fill:'both'})]
  for(const node of dialog.querySelectorAll<HTMLElement>('.d20-dialog-header,.s20-assistant-prompts,.s20-answer,.gs20-caption'))animations.push(node.animate(closing?{opacity:[1,0],transform:['translateY(0)','translateY(8px)']}:{opacity:[0,1],transform:['translateY(14px)','translateY(0)']},{duration:closing?120:320,delay:closing?0:160,easing:'ease-out',fill:'both'}))
  await Promise.all(animations.map(a=>a.finished.catch(()=>{})))
  animations.forEach(a=>a.cancel());delete dialog.dataset.searchMotion
}
