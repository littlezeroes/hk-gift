# Neon Card Flight — web preview

Preview: http://localhost:3300/vinclub-home/neon-card-flight

Source: https://nativecook.dev/blocks/neon-card-flight/
RN implementation: https://github.com/Native-Cook/native-cook/tree/main/react-native/src/blocks/onboarding/neon-card-flight
Design credit: Julio Caggiano, https://www.pinterest.com/pin/440086194862933052/

Uses the original11 local PNG assets and source motion tables. Canvas2D renders sculpture layers/speed lines; CSS matrix3d projects the source card quadrilateral, including trails and foreground ordering. No React Native, Skia or Reanimated installation required. No generated replacements or video playing as the implementation.

The eight-second autoplay timeline follows the source. Web controls add play/pause, restart and keyboard-accessible scrubber. Pointer drag scrubs and pauses at release; this differs from the native demo's delayed reset. Reduced motion renders the settled5.4s composition. Login/create buttons are preview actions, not real authentication.

Scope: separate preview route only; existing Home and Utilities wallet are unchanged by this clone task.

Validation: local browser route compiles, all artwork loads, no page runtime errors; replay advances timeline; reduced motion disables autoplay/replay; source-bound projection observed at5.4s. Project tsc currently fails in unrelated existing files; no neon-card-flight diagnostics. Source video reference sampled separately. Native blur/filter/lightning and browser rendering are not claimed pixel-identical.

Assets/provenance hashes: assets.json. Keep source/design attribution; public repository availability is not a blanket license assertion.
