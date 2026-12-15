# LinkedBankPicker

Render the existing search, popular bank grid, other-bank rows and feedback. The shipped code is the source of truth; no variants or content are added.

Existing states in code: popular-and-other, searching, feedback, disabled-bank.

Screen call sites (all matching package/prototype imports; JSX attributes preserve the actual variant expressions):

- `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:131` — `LinkedBankPicker search={<SearchBar value={query} onChange={change} placeholder="Tìm kiếm ngân hàng" aria-label="Tìm ngân hàng" autoFocus={keyboard} onFocus={() => setKeyboard(true)} />} options={options} searching={!!query} feedback={v === "banks-loading" && !dirty ? <div className="flex flex-col gap-[16px]" aria-label="Đang tải ngân hàng">{[0, 1].map(i => <Skeleton key={i} height={44} />)}</div> : !options.length ? <EmptyState emptyKind="search" title="Không tìm thấy ngân hàng" description="Vui lòng thử tìm kiếm với từ khoá khác" /> : undefined} onPick={bank => bank === NAPAS ? to(p, "auth-napas", NAPAS) : pick(bank)} after={after}` (import `@vsp/design-system/components/ui/linked-bank-picker`).

Compatibility: preserve the existing TypeScript exports, caller content, native attributes and class/style hooks. Do not infer a new variant from an example value.

Styling: semantic variables in `../../ui/products.css` and the existing component stylesheet; all owned radii are in CSS. SVG paths, foil geometry, neutral zero/percent values and runtime measurements remain existing artwork/geometry. Host-styled wallet/service wrappers retain their original classes and inherit their screen styles without adding default layout.

Variants used by these screen call sites (dynamic expressions are kept verbatim):

- `searching={!!query}` — `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:131`.
