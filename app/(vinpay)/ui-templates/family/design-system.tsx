"use client"
import { useState } from "react"
import { Plus, ShieldCheck } from "lucide-react"
import { Action, IconButton, Row, Token } from "./screens"

/** Samples use the same helpers rendered by the Family source templates. */
export default function ComponentShowcase() {
  const [selected, setSelected] = useState(false)
  return <div className="fam-screen dsp-component-stage">
    <div className="fam-component-samples">
      <section aria-label="Family action button variants">
        <h3>Action</h3>
        <Action onClick={() => setSelected(!selected)}>{selected ? "Action selected" : "Continue"}</Action>
        <Action secondary>Add an Existing Wallet</Action>
        <Action disabled>Continue · disabled</Action>
      </section>
      <section aria-label="Family settings row"><h3>Row</h3><Row icon={<ShieldCheck/>} title="Account Recovery" sub="Manage recovery for your account." onClick={() => setSelected(!selected)}/></section>
      <section aria-label="Family token row"><h3>Token</h3><Token row={["◈", "Ethereum", "0.00102 ETH", "$3.00", "0.000%"]}/></section>
      <section aria-label="Family icon button"><h3>IconButton</h3><IconButton label="Add funds" onClick={() => setSelected(!selected)}><Plus size={24}/></IconButton></section>
    </div>
  </div>
}
