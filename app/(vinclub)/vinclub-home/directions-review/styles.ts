export const previewStyles = `
/* Scoped to the embedded review document. The source Home has no matching attribute. */
#vinclub-home[data-design-option]{--review-paper:var(--color-grey-00);--review-ink:var(--color-grey-1000);--review-accent:var(--member-home-background);padding:0!important;min-height:0!important}
#vinclub-home[data-design-option] .vk-phone{height:844px!important;width:390px!important;border-radius:0!important}
#vinclub-home[data-design-option] .vk-left,#vinclub-home[data-design-option] .vk-confirmed,#vinclub-home[data-design-option] .vk-frame-name{display:none!important}
#vinclub-home[data-design-option] .vl-balance-top{padding-top:28px!important}
#vinclub-home[data-design-option] .vt-apple-card{transition:transform 220ms cubic-bezier(.22,1,.36,1)}
#vinclub-home[data-design-option] .vt-apple-card:active{transform:scale(.985)}
#vinclub-home[data-design-option] .vt-apple-story img{height:100%!important;object-position:center 36%}
#vinclub-home[data-design-option] .vt-apple-copy{background:none!important;color:var(--color-grey-00)!important;text-shadow:0 2px 12px color-mix(in srgb,var(--color-grey-1000) 48%,transparent)}
#vinclub-home[data-design-option] .vt-apple-copy small{padding:4px 8px;border-radius:var(--radius-8);background:color-mix(in srgb,var(--color-grey-1000) 65%,transparent);font-size:10px;line-height:14px;opacity:1}
#vinclub-home[data-design-option] .vt-apple-footer{background:var(--event-accent)!important;color:var(--event-ink)}
#vinclub-home[data-design-option] .vt-apple-open{min-width:84px;font-weight:650}
#vinclub-home[data-design-option] .vk-game-fab{bottom:112px!important;right:6px!important;transform:scale(.78);transform-origin:bottom right}
#vinclub-home[data-design-option] .vl-home-sections{padding-bottom:24px}
/* Keep the desktop keyboard outside the idle inline search. */
#vinclub-home[data-design-option] .ss-root[data-state=idle] .sk{visibility:hidden!important;pointer-events:none!important}
#vinclub-home[data-design-option] .ss-root .sk{display:none!important;visibility:hidden!important;pointer-events:none!important}
#vinclub-home[data-design-option] .ss-root{--ss-kb:0px!important}
/* 01 — Signature. Brand red, clear membership spacing, generous swipe cards. */
#vinclub-home[data-design-option="signature"] .vl-balance-top{padding-top:40px!important}
#vinclub-home[data-design-option="signature"] .vt-apple-card{height:364px;flex-basis:318px;box-shadow:none!important}
#vinclub-home[data-design-option="signature"] .vt-apple-copy{padding:20px 18px;justify-content:flex-start}
#vinclub-home[data-design-option="signature"] .vt-apple-copy strong{font-size:29px;line-height:32px;letter-spacing:-.8px;max-width:255px}
#vinclub-home[data-design-option="signature"] .vt-exp-rail{gap:14px}
#vinclub-home[data-design-option="signature"] .vt-apple-footer{min-height:72px}
/* 02 — Pearl. Calm hospitality typography and a single full-width editorial feed. */
#vinclub-home[data-design-option="pearl"] .vl-tab-surface,#vinclub-home[data-design-option="pearl"] .vr-sheet{background:color-mix(in srgb,var(--color-yellow-50) 35%,var(--color-grey-00))!important}
#vinclub-home[data-design-option="pearl"] .vt-exp-rail{display:flex;flex-direction:column;gap:24px;padding-inline:22px;overflow:visible}
#vinclub-home[data-design-option="pearl"] .vt-apple-card{flex:0 0 auto;width:346px;height:352px;box-shadow:none!important}
#vinclub-home[data-design-option="pearl"] .vt-apple-copy{padding:20px;justify-content:flex-start}
#vinclub-home[data-design-option="pearl"] .vt-apple-copy strong{font-family:Georgia,"Times New Roman",serif;font-size:31px;line-height:33px;font-weight:500;letter-spacing:-.7px}
#vinclub-home[data-design-option="pearl"] .vt-apple-footer{background:var(--color-grey-00)!important;color:var(--foreground)!important;min-height:72px}
#vinclub-home[data-design-option="pearl"] .vt-apple-brand strong{font-size:14px;font-weight:600}
#vinclub-home[data-design-option="pearl"] .vt-apple-open{background:var(--foreground)!important;color:var(--color-grey-00)!important}
/* 03 — Color Pop. Bold ink typography, wider gutters, compact colour-block cards. */
#vinclub-home[data-design-option="pop"] .vl-tab-surface,#vinclub-home[data-design-option="pop"] .vr-sheet{background:color-mix(in srgb,var(--warning) 12%,var(--color-grey-00))!important}
#vinclub-home[data-design-option="pop"] .vt-apple-card{height:352px;flex-basis:290px;box-shadow:5px 5px 0 var(--color-grey-1000)!important;margin-bottom:6px}
#vinclub-home[data-design-option="pop"] .vt-exp-rail{gap:20px}
#vinclub-home[data-design-option="pop"] .vt-apple-story img{height:74%!important;object-position:50% 22%}
#vinclub-home[data-design-option="pop"] .vt-apple-copy{justify-content:flex-end;padding:12px 16px;color:var(--event-ink)!important;text-shadow:none!important}
#vinclub-home[data-design-option="pop"] .vt-apple-copy strong{font-size:26px;line-height:27px;font-weight:850;letter-spacing:-1px;max-width:248px}
#vinclub-home[data-design-option="pop"] .vt-apple-copy small{color:var(--color-grey-00)!important;transform:rotate(-3deg);font-size:10px;letter-spacing:.6px}
#vinclub-home[data-design-option="pop"] .vt-apple-footer{background:var(--color-grey-1000)!important;color:var(--color-grey-00)!important;min-height:68px}
#vinclub-home[data-design-option="pop"] .vt-apple-open{background:var(--event-accent)!important;color:var(--event-ink)!important}
/* 04 — Cinema. Night-time sheet, panoramic image, footer with readable partner identity. */
#vinclub-home[data-design-option="cinema"] .vl-tab-surface,#vinclub-home[data-design-option="cinema"] .vr-sheet{background:var(--color-grey-1000)!important}
#vinclub-home[data-design-option="cinema"] .vt-apple-card{flex-basis:346px;height:410px;background:var(--color-grey-1000)!important;box-shadow:none!important}
#vinclub-home[data-design-option="cinema"] .vt-apple-copy{justify-content:flex-start;padding:22px 20px;gap:10px}
#vinclub-home[data-design-option="cinema"] .vt-apple-copy strong{font-size:32px;line-height:33px;font-weight:750;letter-spacing:-1px;max-width:280px}
#vinclub-home[data-design-option="cinema"] .vt-apple-footer{background:color-mix(in srgb,var(--color-grey-00) 9%,var(--color-grey-1000))!important;color:var(--color-grey-00)!important;min-height:76px}
#vinclub-home[data-design-option="cinema"] .vt-apple-open{background:var(--color-grey-00)!important;color:var(--color-grey-1000)!important}
#vinclub-home[data-design-option="cinema"] .vt-exp-rail{gap:12px}
/* 05 — Editorial. Image stays unshaded; title and metadata live on paper below it. */
#vinclub-home[data-design-option="editorial"] .vl-tab-surface,#vinclub-home[data-design-option="editorial"] .vr-sheet{background:var(--color-grey-00)!important}
#vinclub-home[data-design-option="editorial"] .vt-apple-card{flex-basis:310px;height:384px;background:var(--color-grey-00)!important;box-shadow:none!important}
#vinclub-home[data-design-option="editorial"] .vt-apple-story{background:var(--color-grey-00)!important;flex:none;height:312px!important}
#vinclub-home[data-design-option="editorial"] .vt-apple-story img{height:210px!important;border-radius:var(--radius-14);object-position:center 35%}
#vinclub-home[data-design-option="editorial"] .vt-apple-copy{top:210px;padding:14px 0 0;gap:5px;justify-content:flex-start;color:var(--foreground)!important;text-shadow:none!important}
#vinclub-home[data-design-option="editorial"] .vt-apple-copy small{padding:0;background:none!important;color:var(--foreground-secondary);font-family:ui-monospace,monospace;font-size:10px;letter-spacing:1px}
#vinclub-home[data-design-option="editorial"] .vt-apple-copy strong{font-family:Georgia,"Times New Roman",serif;font-size:27px;line-height:29px;font-weight:500;letter-spacing:-.5px;max-width:290px}
#vinclub-home[data-design-option="editorial"] .vt-apple-footer{padding:8px 0 12px;background:var(--color-grey-00)!important;color:var(--foreground)!important;min-height:72px}
#vinclub-home[data-design-option="editorial"] .vt-apple-open{background:var(--secondary)!important;color:var(--foreground)!important}
#vinclub-home[data-design-option="editorial"] .vt-exp-rail{gap:20px}
@media(prefers-reduced-motion:reduce){#vinclub-home[data-design-option] *,#vinclub-home[data-design-option] *::before,#vinclub-home[data-design-option] *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`;
