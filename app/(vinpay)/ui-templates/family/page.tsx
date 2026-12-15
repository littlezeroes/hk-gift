"use client"
import "./quality.css"
import "./fidelity.css"
import TemplateBrowser from "../../_template-browser/browser"
import { templates, snapshot } from "./catalog"
export default function FamilyTemplates(){return <TemplateBrowser app="family" appName="Family" templates={templates} snapshot={snapshot}/>}
