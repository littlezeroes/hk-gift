/* Shipped product implementation; see spec.json. ARCHITECTURE §4. */
import { ItemListItem } from "../item-list/item-list";
import { Icon } from "../../base/icon/icon";
import "./bank-logo.css";
import { BankSolidIcon } from "../../ui/icons-solid";
const goldTile = new URL("../../ui/assets/banks/vinpay-gold-tile.svg", import.meta.url).href;
const logos = {
  techcombank: new URL("../../ui/assets/banks/techcombank.svg", import.meta.url)
    .href,
  vietinbank: new URL("../../ui/assets/banks/vietinbank.svg", import.meta.url)
    .href,
  bidv: new URL("../../ui/assets/banks/bidv.svg", import.meta.url).href,
  vietcombank: new URL("../../ui/assets/banks/vietcombank.svg", import.meta.url)
    .href,
  mbbank: new URL("../../ui/assets/banks/mbbank.svg", import.meta.url).href,
  lpbank: new URL("../../ui/assets/banks/lpbank.svg", import.meta.url).href,
  acb: new URL("../../ui/assets/banks/acb.svg", import.meta.url).href,
  vpbank: new URL("../../ui/assets/banks/vpbank.svg", import.meta.url).href,
  sacombank: new URL("../../ui/assets/banks/sacombank.svg", import.meta.url)
    .href,
  vinpay: new URL("../../ui/assets/banks/vinpay.svg", import.meta.url).href,
};
export function BankLogo({
  name,
  fallbackTone,
  fit,
  variant = "default",
  artwork = "default",
  size,
}: {
  name: string;
  variant?: "default" | "recipient";
  artwork?: "default" | "gold-tile";
  size?: number;
  fallbackTone?: "inherit" | "muted";
  fit?: "square" | "intrinsic";
}) {
  const bank = name.toLowerCase().replace(/\s+/g, "");
  const resolvedFit = fit ?? (variant === "recipient" ? "intrinsic" : "square");
  const resolvedTone = fallbackTone ?? (variant === "recipient" ? "muted" : "inherit");
  const issuer = variant === "recipient" && bank === "vinpay" ? "" : bank;
  const url = issuer === "vinpay" && artwork === "gold-tile" ? goldTile : logos[issuer as keyof typeof logos];
  const customSize = size === undefined ? undefined : { width: size, height: resolvedFit === "intrinsic" ? "auto" : size };
  return url ? (
    <img
      data-slot="bank-logo"
      data-issuer={issuer}
      data-fit={resolvedFit}
      src={url}
      alt=""
      width={size}
      height={size}
      style={customSize}
    />
  ) : (
    <Icon data-slot="bank-logo-fallback" data-tone={resolvedTone} icon={BankSolidIcon} strokeWidth={0}
      size={size ?? "var(--vp-size-product-bank-icon)"} />
  );
}

/** Add-bank row used in source sheets. */
export function AddLinkedBankRow({ onPress }: { onPress?: () => void }) {
  return <ItemListItem prefix={<BankLogo name="" variant="recipient" />} label="Thêm Ngân hàng liên kết" showChevron onPress={onPress} />;
}
