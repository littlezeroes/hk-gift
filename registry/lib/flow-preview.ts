/** Read-only canvas runtime. Interactive prototype routes never set this flag. */
export function isFlowPreview() {
  return typeof document !== "undefined" && document.documentElement.hasAttribute("data-flow-preview")
}
