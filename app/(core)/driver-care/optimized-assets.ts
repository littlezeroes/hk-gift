import manifest from "./flow-assets.json"

const assets: Readonly<Record<string, string>> = manifest

/** Content-addressed, pre-sized copies; originals and unknown URLs remain usable. */
export function driverAsset(src: string | undefined): string | undefined {
  return src ? assets[src] ?? src : src
}
