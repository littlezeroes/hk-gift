import type {HTMLAttributes} from "react";
import "./native-sheet-surface.css";

export function NativeSheetSurface({ roundedTop, ...props }: HTMLAttributes<HTMLDivElement> & { roundedTop: boolean }) {
  return <div {...props} data-slot="screen-native-sheet" data-rounded-top={roundedTop || undefined} />;
}
