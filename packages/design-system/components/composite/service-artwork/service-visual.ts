/* Shipped implementation; see spec.json. ARCHITECTURE §4. */

/** Pearly opal glass, satin silver, graphite structure and restrained gold; material references: shirt and airplane. */
export const SERVICE_VISUAL_ROOT = "/visual-system/glass-champagne-v3/service";
const aliases: Record<string, string> = {
  "sa-ban": "property-model",
  saving: "saving-service",
  shop: "consumer",
  move: "car",
  "voucher-vpoint": "deals",
  vinfast: "car",
  vinpearl: "stay",
};
export const serviceVisualUrl = (name: string) =>
  `${SERVICE_VISUAL_ROOT}/${aliases[name] ?? name}.webp?v=semantic-corrections-v12`;

export const ILLUSTRATION_VISUAL_ROOT = SERVICE_VISUAL_ROOT.replace("/service", "/illustration");
/** Original GSM artwork and matching extensions are kept separate from VSP. */
export const GSM_VISUAL_ROOT = "/visual-system/gsm-original-v1";
export const gsmServiceVisualUrl = (name: string) =>
  name === "saving" ? serviceVisualUrl(name) : `${GSM_VISUAL_ROOT}/service/${aliases[name] ?? name}.webp?v=gsm-original-v1`;
export const gsmIllustrationVisualUrl = (name: string) =>
  `${GSM_VISUAL_ROOT}/illustration/${name}.webp?v=gsm-original-v1`;
export const illustrationVisualUrl = (name: string) =>
  `${ILLUSTRATION_VISUAL_ROOT}/${name}.webp?v=${
    name === "contract-pending"
      ? "pending-gold-v2"
      : name === "earn-activation-success"
      ? "earn-success-v2"
      : name === "coin"
      ? "gold-coin-v1"
      : name === "coin-empty"
      ? "silver-coin-v2"
      : "mixed-v4"
  }`;
