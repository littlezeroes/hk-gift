
import { color as dlsColors } from "../../../packages/tokens/generated/color"
import { illustrationVisualUrl } from "@vsp/design-system/components/composite/service-artwork/service-visual";
/** VinClub merged into the VinPay identity. Background tone stays independent. */
export const VSMART_PAY_BRAND_COLOR = dlsColors["vp-light"]["color-component-vsmart-wallet-brand"];
export const SHARED_ILLUSTRATION_FAMILY = "vinpay-activation-glass-v9";
export const MERGED_PAY_BRANDS = new Set(["vinclub", "vsmart", "original"]);
export const SHARED_PROMO_ILLUSTRATIONS = {
  saving: illustrationVisualUrl("saving"),
  loan: illustrationVisualUrl("wallet"),
  // Existing gallery IDs remain compatible with the new financial concepts.
  showroom: illustrationVisualUrl("saving"),
  cafe: illustrationVisualUrl("wallet"),
} as const;

/** Shared header lighting colour for merged VinPay / VinClub surfaces. */
export const VSMART_HEADER_GOLD = dlsColors["vp-light"]["color-component-vsmart-header-lighting"];
