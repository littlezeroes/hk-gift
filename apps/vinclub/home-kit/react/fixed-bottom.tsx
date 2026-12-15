"use client";
import "./tokens.css";
import React from "react";
import {Button,type ButtonProps} from "./button";
import s from "./fixed-bottom.module.css";
/** React DOM port of FixedBottom CTA group; owns layout, leaves Button atom unchanged. */
export function FixedBottom({primary,secondary}:{primary:ButtonProps;secondary?:ButtonProps}){return <footer className={s.root} data-vsp-fixed-bottom="vertical"><Button {...primary} variant="primary" size="48"/>{secondary&&<Button {...secondary} variant="secondary" size="48"/>}</footer>}
