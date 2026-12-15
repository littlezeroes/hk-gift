/** Decimal-string editing keeps cents exact and bounded without float parsing. */
export function editMoney(value:string,key:string):string {
  if(key==='⌫')return value.slice(0,-1)||'0'
  if(key==='.')return value.includes('.')?value:value+'.'
  if(!/^\d$/.test(key))return value
  if(value.includes('.')&&value.split('.')[1].length>=2)return value
  const next=value==='0'?key:value+key
  return next.replace('.','').length<=7?next:value
}
