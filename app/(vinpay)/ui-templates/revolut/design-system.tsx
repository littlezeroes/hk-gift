"use client"
import { useTemplateTheme } from "../_tokens/theme"
import { Card, Nav, Pill, Row, Section } from "./native/kit"

export default function ComponentShowcase(){
  const {mode}=useTemplateTheme()
  return <div className="rev-theme" data-mode={mode==='native'?'dark':mode}><div className="rev-frame dsp-component-stage" data-rev="">
    <Nav title="Components"/>
    <Section>Actions</Section><div className="rev-stack"><Pill variant="primary">Continue</Pill><Pill>Secondary action</Pill></div>
    <Section>Rows and cards</Section><div className="rev-stack"><Card><Row title="Account" sub="Personal details" chevron/><Row title="Notifications" sub="Activity updates" toggle={true}/></Card></div>
  </div></div>
}
