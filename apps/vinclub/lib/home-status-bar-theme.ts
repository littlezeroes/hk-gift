import { color } from "../../../packages/tokens/generated/color";

const palette = color["vp-light"];
const darkSurfaces = new Set<string>([
  palette["color-background-absolute-black"],
  palette["color-component-vinclub-system-bar-obsidian"],
  palette["color-component-vinclub-system-bar-brown"],
  palette["color-component-vinclub-system-bar-midnight"],
]);

/** Native chrome needs a resolved color, including when a preview selects its own tone. */
export function homeStatusBarTheme(splash: boolean, tab: string, content: string, tone: string) {
  const background = splash ? palette["color-background-absolute-black"]
    : tab === "events" || tab === "member" ? palette["color-component-vinclub-system-bar-obsidian"]
    : tab === "offers" ? palette["color-component-vinclub-system-bar-reward"]
    : content === "utilities" ? palette[tone === "dark" ? "color-component-vinclub-system-bar-midnight" : "color-component-vinclub-system-bar-blue"]
    : palette["color-component-vinclub-system-bar-brown"];
  return { background, dark: darkSurfaces.has(background) };
}
