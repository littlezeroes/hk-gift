# Radio

Use Radio in a mutually exclusive group. Supply an accessible name and connect the selected value to the group state.

`onChange(true)` signals a new selection. Use `onPress` when every activation should complete an action, such as selecting a source and closing a sheet. It receives the inverse of the current checked state. A controlled caller can use that value to permit deselection. Disabled controls suppress both callbacks.

The component owns its hit area, glyph, fill, focus ring and disabled state. See `spec.json` for the semantic bindings.
