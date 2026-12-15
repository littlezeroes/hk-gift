import { color } from "../../../packages/tokens/generated/color";

// Mermaid requires resolved colour values for its SVG and color calculations.
const source = color["vp-dark"];

export const flowColors = {
  labelOnAccent: source["color-foreground-white"],
  deviceInset: source["color-component-flow-explorer-device-inset"],
  canvas: source["color-component-flow-explorer-canvas"],
  panel: source["color-component-flow-explorer-panel"],
  idleTab: source["color-component-flow-explorer-idle-tab"],
  frameEdge: source["color-component-flow-explorer-frame-edge"],
  divider: source["color-component-flow-explorer-divider"],
  guide: source["color-component-flow-explorer-guide"],
  caption: source["color-component-flow-explorer-caption"],
  secondaryLabel: source["color-component-flow-explorer-secondary-label"],
  primaryLabel: source["color-component-flow-explorer-primary-label"],
  routeAccent: source["color-decor-foreground-indigo"],
  routeEdge: source["color-component-flow-explorer-route-edge"],
  routeLabel: source["color-component-flow-explorer-route-label"],
  routeSurface: source["color-component-flow-explorer-route-surface"],
  decisionSurface: source["color-component-flow-explorer-decision-surface"],
  screenSurface: source["color-component-flow-explorer-screen-surface"],
  screenEdge: source["color-component-flow-explorer-screen-edge"],
  successSurface: source["color-component-flow-explorer-success-surface"],
  successAccent: source["color-component-flow-explorer-success-accent"],
  successEdge: source["color-component-flow-explorer-success-edge"],
  successLabel: source["color-component-flow-explorer-success-label"],
  successHint: source["color-component-flow-explorer-success-hint"],
  failureSurface: source["color-component-flow-explorer-failure-surface"],
  failureAccent: source["color-component-flow-explorer-failure-accent"],
  failureEdge: source["color-component-flow-explorer-failure-edge"],
  failureLabel: source["color-component-flow-explorer-failure-label"],
  failureHint: source["color-component-flow-explorer-failure-hint"],
  linkSurface: source["color-component-flow-explorer-link-surface"],
  linkAccent: source["color-component-flow-explorer-link-accent"],
  linkLabel: source["color-component-flow-explorer-link-label"],
} as const;
