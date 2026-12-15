"use client";
import {HugeiconsIcon} from "@hugeicons/react";
import {QrStrokeIcon} from "./iconography";

/** V15 scan key: the DS Iconography "qr" glyph (stroke 1.5) with the scan beam sweeping over it.
    The QR glyph fills the frame, so the old VinPay / VPoint labels inside it are no longer drawn; `labels` stays for API compatibility. */
export function HomeQrMark(_props:{labels?:readonly [string,string]}){
 return <span className="gold-qr-key"><HugeiconsIcon icon={QrStrokeIcon} strokeWidth={1.5}/><span className="gold-qr-scan-window" aria-hidden="true"><span className="gold-qr-beam"/></span></span>;
}
