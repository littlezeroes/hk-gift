# InformMessage

Use for contextual information that stays beside the relevant content. Choose secondary for neutral guidance, primary for information, warning for caution, success for confirmation, and error for danger guidance. Field validation belongs under the field instead.

The component supplies Hugeicons InformationCircleIcon by default. Pass an icon to replace it, or null to hide it. Error colors the icon and body with the danger foreground. An optional action renders TextButton size 20 below the body.

Use semantic defaults without caller spacing, color or typography overrides. Contract: `spec.json`; web build: `inform-message.tsx` and `inform-message.css`.

Existing wallet screens use `WalletInformMessage`. Their contextual messages keep the wallet neutral fill and use the danger text role for errors. Native membership and payment screens use `ClubInformMessage` and `PaymentInformMessage` with the original host typography, leading icon and inline action.

Use `hierarchy="outline"` (white surface, hairline `color-border-secondary` border) for a quiet, non-urgent notice that sits on a white screen surface where the grey `secondary` fill would read as a block, e.g. the "Dịch vụ do VinPay cung cấp" notice at the bottom of VAS Home (Huy 03/12). It works in every presentation. Keep `secondary` for notices on muted surfaces.
