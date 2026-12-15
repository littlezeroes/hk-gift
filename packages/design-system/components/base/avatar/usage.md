# Avatar

Use when: an image or fallback identifies a person.
Do not use when: the image is content rather than identity.
Compose the existing AvatarImage, AvatarFallback, AvatarBadge, AvatarGroup and AvatarGroupCount exports. Image/fallback loading remains owned by Radix. Supply appropriate image alt text and group labels; caller owns fallback content.

Implementation: `avatar.tsx`; machine-readable contract: `spec.json`. Styles use semantic tokens.
Existing HTML/primitive compatibility props remain accepted; new callers must not override spacing, color or type.

All slot layout and styles live in `avatar.css`. Existing group and size hooks are preserved; adapters only re-export.

Avatar owns root, image, fallback, badge, group and group-count styles in `avatar.css`; Radix retains loading and fallback timing.

Use the surface presentation on avatars and avatar groups placed on a page background. Group separators match the page surface. The count follows the small avatars when sizes are mixed.

Use `RecipientAvatar` for an account with precomputed initials. Choose `size="default"` for a result row, `compact` for recent recipients, `inline` for the selected-account chip or `profile` for the transfer detail. Choose `variant="bank"` for a bank destination.
