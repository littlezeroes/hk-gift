"use client";
import "./quality.css"
import "./fidelity.css"
import "./native-original.css"

import TemplateBrowser from "../../_template-browser/browser";
import { templates } from "./catalog";

export default function PhantomTemplatesPage() {
  return <TemplateBrowser app="phantom" appName="Phantom" templates={templates} snapshot={{
    date: "2026-10-19",
    versionId: "7952f699-9c39-4c4b-ace8-ee1efc49ea15",
    sourceUrl: "https://mobbin.com/screens/382a27a6-4867-4126-a82b-b721d9a9bd6e",
    verified: false,
    note: "18 source screens individually verified against the 19 Oct 2026 snapshot. The public app page does not expose a newest-version index, so newest available cannot be independently confirmed. Structurally repeated screens and older snapshots are excluded.",
  }}/>;
}
