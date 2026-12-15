# Screen

Use when: arrange the screen header, scrollable content, footer and navigation clearance.

Do not use when: the task is better served by the ordinary in-flow content or its existing base control.

Keep existing tab-bar clearance arithmetic, safe-area behavior and conditional home indicator. Custom backgrounds remain the original three semantic enum names.

Use the semantic defaults. Existing inherited class/style hooks, numeric size/placement overrides and prototype-only mappings remain compatibility APIs where declared in the TS signatures. New callers must not patch spacing, color or typography. Root and owned slots are annotated; third-party generated toast markup and caller-owned children retain their own responsibilities.

Use HomeIndicatorBar when the host already supplies the positioning frame. The glyph uses the system indicator width and height. The full HomeIndicator keeps the payment and standard frame placements.

Implementation: `screen.tsx`. Contract: `spec.json`. Browser G1/G4 and pixel parity remain unverified in this sandbox; source validation alone does not certify G1–G5.

Use `DevicePreview` for the QR scanner desktop frame. Pass the embedded source and its accessible title. The host determines placement and responsive scaling.

DeviceFrameSurface renders the physical preview bezel, iframe or display and owns its profile-specific radius. DeviceBattery and StatusBatteryGlyph render the native charge gauge. BiometricAlignmentFrame, BiometricHud and BiometricPrompt provide the camera mask and system authentication shapes. NativeSheetSurface owns the native top corners.
