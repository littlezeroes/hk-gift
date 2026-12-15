# Header

Use when: a screen needs status, navigation and optionally a title, search or tabs.

Don't use when: presenting a sheet's title and dismissal controls → use SheetHeader.

Rules: use `largeTitle` for expanded titles; keep the navigation row icon-only in both large-title variants.
`large-title` retains Title/L; `large-title-28` uses Title/XL. Large titles stay left-aligned at the screen inset.
The existing default/vp-header title remains centered. `only-title` omits the leading slot.
Use one leading back action on an in-flow screen; never combine back and close.

Do: `<Header variant="large-title-28" leading={back} largeTitle="Link bank" description="Use your own account." />`.
Don't: pass the expanded screen name as `title`, insert a second navigation bar, or override inset/type at the call site.
Leading/trailing content must provide its own accessible label and touch target; Header does not resize supplied controls.

SearchBar and TabBar preserve their existing exports. Standalone SearchBar defaults to its compact outer inset;
Header supplies the screen inset. Search input uses inherited input props; its action uses TextButton.
Tabs compose the existing base Tab. `hostTypography` and the prototype adapter's default are preserved as compatibility
API; typography now reads published component web roles or host web roles, preserving both sets of shipped browser metrics.

Contract: [spec.json](./spec.json). Implementation: [header.tsx](./header.tsx).

`header.css` owns all Header slots, including status artwork, centered navigation, expanded text and search. The shared typography source rules remain in `ui/header.css` because the token publisher and its parity fixture still read them; Header imports only its own stylesheet.

Use `ClubHeader` or `PaymentHeader` from `surface-header` when an existing native host supplies its own title and tabs. The membership shell uses a bold expanded title. The native payment shell uses its host typography, a start-aligned title and the payment tab preset.
