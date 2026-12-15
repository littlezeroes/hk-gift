"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Action, Circle, Coin, Row, TokenAmountInput, ToggleRow } from "./screens";
import "./quality.css";

/** Live source primitives: changes to the screen helpers also appear here. */
export default function ComponentShowcase() {
  const [enabled, setEnabled] = useState(true);
  const [amount, setAmount] = useState("1");
  const [selected, setSelected] = useState(false);
  return <div className="ph-screen dsp-component-stage">
    <h2 className="ph-heading">Buttons</h2>
    <div className="ph-actions">
      <Action onClick={() => setSelected(!selected)}>{selected ? "Selected" : "Primary action"}</Action>
      <Action secondary onClick={() => setSelected(!selected)}>Secondary action</Action>
      <Action disabled>Disabled action</Action>
    </div>
    <h2 className="ph-heading">Asset rows</h2>
    <div className="ph-stacked">
      <Row title="Solana" sub="0.00551 SOL" value="$0.55" change="+$0.03" symbol="≋"/>
      <Row title="USDT" sub="0.77913 USDT" value="$0.78" change="-$0.01" symbol="₮" kind="usdt"/>
    </div>
    <h2 className="ph-heading">Token input</h2>
    <div className="ph-swap-card">
      <small>You Pay</small>
      <div><TokenAmountInput aria-label="Example token amount" value={amount} onChange={event => setAmount(event.target.value)}/><b><Coin symbol="≋"/>SOL</b></div>
      <small className="ph-right">Available: 1 SOL</small>
    </div>
    <h2 className="ph-heading">Switch and icon action</h2>
    <div className="ph-settings-group"><ToggleRow checked={enabled} onChange={setEnabled}/></div>
    <Circle label="Toggle example selection" pressed={selected} onClick={() => setSelected(!selected)}><Plus size={20}/></Circle>
  </div>;
}
