"use client"
import { useState } from "react"
import { DollarSign, Landmark } from "lucide-react"
import { Action, Row, Section, Keypad } from "./screens"
import { updateCashAmount } from "./amount"

export default function ComponentShowcase(){
  const [enabled,setEnabled]=useState(false)
  const [amount,setAmount]=useState('0')
  return <div className="ca-screen dsp-component-stage">
    <Section title="Actions"><div className="ca-two"><Action>Add money</Action><Action secondary>Withdraw</Action></div></Section>
    <Section title="Rows"><Row icon={<Landmark size={24}/>} title="Cash balance" detail="Account details"/><Row icon={<DollarSign size={24}/>} title="Round Ups" detail="Save your spare change" end={<button type="button" className={`ca-toggle ${enabled?'is-on':''}`} role="switch" aria-label="Round ups preview" aria-checked={enabled} onClick={()=>setEnabled(!enabled)}><i/></button>}/></Section>
    <Section title="Keypad"><output aria-label="Preview amount">${amount}</output><Keypad onKey={key=>setAmount(value=>updateCashAmount(value,key))}/></Section>
  </div>
}
