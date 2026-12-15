# Color packet: app/(vinpay)/globals.css-8

- `bg-hero` and `scallop-top`: the `transparent` gradient stops are retained. They provide transparent black for interpolation; substituting a transparent-white token would change the gradient. No matching semantic role for these transparent cutouts was identified.
- The transparent operands in the Earn `color-mix()` expressions are retained as the mixing medium. The foreground pigment now uses the DLS token mapped by `app/dls-bridge.css`.
