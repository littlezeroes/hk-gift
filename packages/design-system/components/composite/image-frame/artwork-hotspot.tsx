import type { ButtonHTMLAttributes, CSSProperties } from "react";
import "./image-frame.css";

interface ArtworkHotspotProps extends Pick<ButtonHTMLAttributes<HTMLButtonElement>, "id" | "tabIndex" | "aria-describedby"> {
  label: string;
  onPress: () => void;
  frame: { width: number; height: number };
  region: { x: number; y: number; width: number; height: number };
  focus?: "ring" | "native";
}

/** Keyboard-accessible hit region in the original artwork's coordinate system. */
export function ArtworkHotspot({ label, onPress, frame, region, focus = "ring", ...attributes }: ArtworkHotspotProps) {
  const style: CSSProperties = {
    left: `${region.x / frame.width * 100}%`,
    top: `${region.y / frame.height * 100}%`,
    width: `${region.width / frame.width * 100}%`,
    height: `${region.height / frame.height * 100}%`,
  };
  return <button {...attributes} type="button" data-slot="image-frame-hotspot" data-focus={focus}
    style={style} aria-label={label} onClick={onPress} />;
}
