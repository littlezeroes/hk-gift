# Sheet

Use when: modal content should enter from the top, right, bottom or left edge.
Do not use when: content belongs in normal flow; use BottomSheet for the composed mobile sheet.

Keep a SheetTitle and SheetDescription for an accessible name and description. Radix owns visibility, portal placement, focus trapping, dismissal and restoration.
The default side is right. Hide the built-in close control with showCloseButton only when another dismiss control is provided.

SheetHeader is a composed component with its own contract. Sheet paint and edge transitions live in `sheet.css`; inherited primitive props remain compatibility APIs.
The default modal shadow is overridden by the original smaller edge elevation for all four sides, preserving shipped geometry.
