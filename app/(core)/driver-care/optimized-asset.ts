import assets from './optimized-assets.json'

/** Home thumbnails; original assets stay available to detail screens. */
export function optimizedAsset(src: string): string {
  return (assets as Record<string, string>)[src] ?? src
}
