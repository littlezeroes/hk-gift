# Keyboard

Use when: the existing numeric iOS keyboard presentation is needed.
Do not use when: the system keyboard is appropriate or a different letter layout is required.

`onPress` reports digits and `onDel` requests deletion. `deleteIcon` replaces the default delete glyph.
Mouse down keeps focus on the active input. Keys retain their original order and the blank cell.

Keyboard owns its slots and styles in `keyboard.tsx` and `keyboard.css`.
The named `KeypadIOS` compatibility export still forwards the canonical KeypadIOS implementation;
Keyboard now has its own implementation and is no longer the same function object as KeypadIOS.
Shared inputs size tokens and batch class hooks remain for compatibility, pending the shared role rename.

Use `transfer-amount` for the flat amount keypad with a triple-zero key. Use `transfer-pin` for the shorter authentication keypad with an empty lower-left position. Their delete control and optional disabled state stay part of the Keyboard contract.

Use `TextKeyboard` for transaction search, transfer notes and VAS text forms. It owns the four key rows, source glyphs, dark masks, accessory actions and home indicator. The host reserves `layout-text-keyboard` and handles the text value and submission.
