"use client";
import {VPointPaymentGuide as Guide} from "@vsp-dls/payment-guide";
import {HugeiconsIcon} from "@hugeicons/react";
import {QrCodeIcon} from "@hugeicons/core-free-icons";
import type {ComponentProps} from "react";
export function VPointPaymentGuide(props:Omit<ComponentProps<typeof Guide>,"paymentIcon">){return <Guide {...props} paymentIcon={<HugeiconsIcon icon={QrCodeIcon} size={32}/>}/>;}
