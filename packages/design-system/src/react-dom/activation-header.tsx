"use client"
import "./tokens.css"
import "../../../tokens/playbook.css";
import { Header, HeaderStatusChrome } from "@vsp/design-system/components/composite/header/header"
import styles from "./activation-header.module.css"

/** Canonical Header Large Title 28 composition; Figma 40021162:2, header.spec.json. */
export function ActivationHeader({title,description,onBack,white=false,className}:{title?:string;description?:string;onBack:()=>void;white?:boolean;className?:string}) {
  return <div className={[styles.root,className].filter(Boolean).join(" ")} data-activation-header data-tone={white?"white":"default"}>
    <Header onBack={onBack} background={false} statusChrome={<HeaderStatusChrome assetBase="/figma/notification-vsp"/>}>
      {title&&<div className={styles.copy}><h1>{title}</h1>{description&&<p>{description}</p>}</div>}
    </Header>
  </div>
}
