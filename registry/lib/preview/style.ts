/** Resolve CSS colors (including color-mix) to an editable six-digit hex. */
export function editableColor(value: string) {
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = 1
  const context = canvas.getContext("2d")!
  context.fillStyle = value
  context.fillRect(0, 0, 1, 1)
  return "#" + Array.from(context.getImageData(0, 0, 1, 1).data).slice(0, 3).map(channel => channel.toString(16).padStart(2, "0")).join("")
}
