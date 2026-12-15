/* Shipped implementation; see spec.json. ARCHITECTURE §4. */
import type { IconSvg } from "../icon/icon";

/* Cached VSP Iconography exports. Requested library: odn9VQWuqLkEQugrUMefl4. Geometry retained from dls/src/ui/atoms/Icon/solid.ts. */

/*
 Hugeicons Solid-Rounded icons used by VSP-DLS that the free package (stroke only) lacks.
 Paths are copied 1:1 from the Figma instance; the 24 viewBox places them exactly like the
 Figma 40-box (inset 5.21% → translate 1.25, 35.83 → 21.5 = scale 0.6).
 Render with <Icon icon={…} strokeWidth={0} />: they are filled, a stroke would thicken them.
*/

const FIT = "translate(1.25 1.25) scale(0.6)";

/** image-add-01 · Solid Rounded — figma: 5153:24174 (Uploader, state=Empty). */
export const ImageAdd01SolidIcon = [
  [
    "path",
    {
      key: "0",
      transform: FIT,
      fill: "currentColor",
      d: "M24.584 3.74969H22.5C20.4292 3.74987 18.7502 5.42889 18.75 7.49969C18.75 9.57065 20.4291 11.2495 22.5 11.2497H24.584V13.3337C24.5842 15.4046 26.263 17.0837 28.334 17.0837C30.4048 17.0835 32.0838 15.4045 32.084 13.3337V11.2497H34.167V31.2497C34.167 33.7809 32.1151 35.8335 29.584 35.8337H4.58398C2.05268 35.8337 0 33.781 0 31.2497V6.24969C0.000176022 3.71854 2.05279 1.66669 4.58398 1.66669H24.584V3.74969ZM25.0713 21.0192C23.8038 20.1742 22.1245 20.2961 20.9922 21.3151L8.47656 32.5788H29.2861C30.1846 32.5787 30.913 31.8503 30.9131 30.9518V24.9138L25.0713 21.0192ZM10.417 8.74969C8.57604 8.74969 7.08398 10.2427 7.08398 12.0837C7.08416 13.9245 8.57615 15.4167 10.417 15.4167C12.2578 15.4167 13.7498 13.9245 13.75 12.0837C13.75 10.2427 12.2579 8.74969 10.417 8.74969Z",
    },
  ],
  [
    "path",
    {
      key: "1",
      transform: FIT,
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M28.3337 2.0504e-05C29.2541 2.0504e-05 30.0003 0.746213 30.0003 1.66669V5.83335H34.167C35.0875 5.83335 35.8337 6.57955 35.8337 7.50002C35.8337 8.42049 35.0875 9.16669 34.167 9.16669H30.0003V13.3334C30.0003 14.2538 29.2541 15 28.3337 15C27.4132 15 26.667 14.2538 26.667 13.3334V9.16669H22.5003C21.5799 9.16669 20.8337 8.42049 20.8337 7.50002C20.8337 6.57955 21.5799 5.83335 22.5003 5.83335H26.667V1.66669C26.667 0.746213 27.4132 2.0504e-05 28.3337 2.0504e-05Z",
    },
  ],
] as unknown as IconSvg;

/** search-01 · Solid Rounded — figma: 5153:27723 (SearchBar). Paths 1:1 from the 24 instance (ring at 1,1; handle at 16.5,16.5). */
export const Search01SolidIcon = [
  [
    "path",
    {
      key: "0",
      transform: "translate(1 1)",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M0 10C0 4.47715 4.47715 0 10 0C15.5228 0 20 4.47715 20 10C20 15.5228 15.5228 20 10 20C4.47715 20 0 15.5228 0 10ZM10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2Z",
    },
  ],
  [
    "path",
    {
      key: "1",
      transform: "translate(16.5 16.5)",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M0.292893 0.292893C0.683417 -0.0976311 1.31658 -0.0976311 1.70711 0.292893L6.20711 4.79289C6.59763 5.18342 6.59763 5.81658 6.20711 6.20711C5.81658 6.59763 5.18342 6.59763 4.79289 6.20711L0.292893 1.70711C-0.0976311 1.31658 -0.0976311 0.683417 0.292893 0.292893Z",
    },
  ],
] as unknown as IconSvg;

/** cancel-circle · Solid Rounded — figma: 5153:27753 (SearchBar clear). Figma draws it in a 16 box: ×1.5 into the 24 viewBox. */
export const CancelCircleSolidIcon = [
  [
    "path",
    {
      key: "0",
      transform: "scale(1.5) translate(0.83301 0.83301)",
      fill: "currentColor",
      d: "M7.16699 0C11.125 3.27826e-07 14.334 3.20895 14.334 7.16699C14.334 11.125 11.125 14.334 7.16699 14.334C3.20895 14.334 0 11.125 0 7.16699C5.06639e-07 3.20895 3.20895 0 7.16699 0ZM9.63867 4.69531C9.37833 4.43497 8.95567 4.43498 8.69531 4.69531L7.16699 6.22461L5.63867 4.69629C5.37831 4.43595 4.95565 4.43593 4.69531 4.69629C4.43536 4.95663 4.43522 5.37843 4.69531 5.63867L6.22363 7.16699L4.69531 8.69531C4.43521 8.95555 4.43536 9.37736 4.69531 9.6377C4.95565 9.89805 5.37831 9.89804 5.63867 9.6377L7.16699 8.10938L8.69531 9.63867C8.95567 9.89901 9.37833 9.89901 9.63867 9.63867C9.89901 9.37832 9.89901 8.95566 9.63867 8.69531L8.10938 7.16699L9.63867 5.63867C9.89901 5.37833 9.89901 4.95567 9.63867 4.69531Z",
    },
  ],
] as unknown as IconSvg;

/*
 Feedback icons (InformMessage, ToastBar) — Figma SVG export of the icon frame, 20-box → 24 viewBox (scale 1.2),
 16-box → scale 1.5. Strokes are already outlined by Figma, so render with strokeWidth={0}.
*/
const FEEDBACK_F20 = "scale(1.2)";
const FEEDBACK_F16 = "scale(1.5)";

/** iconSwapS/informationCircle (stroke 1.5, dot 1.8, outlined) — figma: 40020481:8718 (InformMessage). */
export const InformationCircleOutlineIcon = [
  [
    "path",
    {
      key: "0",
      transform: FEEDBACK_F20,
      fill: "currentColor",
      d: "M10 0.916992C15.0163 0.917157 19.0838 4.98366 19.084 10C19.0838 15.0163 15.0163 19.0838 10 19.084C4.98367 19.0838 0.917165 15.0163 0.916992 10C0.917168 4.98367 4.98367 0.917168 10 0.916992ZM10 2.41699C5.8121 2.41717 2.41717 5.8121 2.41699 10C2.41717 14.1879 5.8121 17.5838 10 17.584C14.1879 17.5838 17.5838 14.1879 17.584 10C17.5838 5.81209 14.1879 2.41716 10 2.41699ZM9.58301 8.41699C9.75609 8.41699 9.96943 8.41468 10.1504 8.44141C10.3344 8.46867 10.5633 8.5352 10.7646 8.71289L10.8496 8.79688L10.9219 8.88477C11.0749 9.09332 11.1246 9.31899 11.1455 9.49023C11.1675 9.67102 11.166 9.88752 11.166 10.084V13.75C11.1658 14.1641 10.8301 14.5 10.416 14.5C10.0022 14.4997 9.66619 14.1639 9.66602 13.75V10.084C9.66602 10.0211 9.66536 9.96582 9.66504 9.91699C9.63979 9.91694 9.61237 9.91699 9.58301 9.91699C9.16904 9.91683 8.83318 9.58096 8.83301 9.16699C8.83301 8.75288 9.16893 8.41716 9.58301 8.41699ZM10 5.7666C10.4971 5.7666 10.9004 6.16994 10.9004 6.66699C10.9002 7.1639 10.4969 7.56738 10 7.56738C9.50305 7.56738 9.09978 7.1639 9.09961 6.66699C9.09961 6.16994 9.50294 5.7666 10 5.7666Z",
    },
  ],
] as unknown as IconSvg;

/** information-circle · Solid Sharp — figma: 5122:14463 (Toast type=Default). */
export const InformationCircleSolidIcon = [
  [
    "path",
    {
      key: "0",
      transform: FEEDBACK_F20,
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M10 18.9583C5.05245 18.9583 1.04167 14.9475 1.04167 10C1.04167 5.05245 5.05245 1.04167 10 1.04167C14.9476 1.04167 18.9583 5.05245 18.9583 10C18.9583 14.9475 14.9476 18.9583 10 18.9583ZM9.16667 5.41667V6.66667H10.8333V5.41667H9.16667ZM8.33333 9.16667H9.16667V14.1667H10.8333V7.5H8.33333V9.16667Z",
    },
  ],
] as unknown as IconSvg;

/** cancel-circle · Solid Sharp — figma: 5122:14396 (Toast type=Error). */
export const CancelCircleSharpSolidIcon = [
  [
    "path",
    {
      key: "0",
      transform: FEEDBACK_F20,
      fill: "currentColor",
      d: "M10 1.04199C14.9476 1.04199 18.958 5.05245 18.958 10C18.958 14.9476 14.9476 18.958 10 18.958C5.05245 18.958 1.04199 14.9476 1.04199 10C1.04199 5.05245 5.05245 1.04199 10 1.04199ZM10 8.82129L7.25586 6.07812L6.07715 7.25684L8.82129 10L6.07715 12.7432L7.25586 13.9219L10 11.1787L12.7441 13.9229L13.9229 12.7441L11.1787 10L13.9229 7.25586L12.7441 6.07715L10 8.82129Z",
    },
  ],
] as unknown as IconSvg;

/** checkmark-circle-02 · Solid Standard — figma: 5122:14350 (Toast type=Success). */
export const CheckmarkCircle02SolidIcon = [
  [
    "path",
    {
      key: "0",
      transform: FEEDBACK_F20,
      fill: "currentColor",
      d: "M9.79199 0.833008C14.7394 0.833184 18.75 4.84455 18.75 9.79199C18.7498 14.7393 14.7393 18.7498 9.79199 18.75C4.84455 18.75 0.833184 14.7394 0.833008 9.79199C0.833008 4.84444 4.84444 0.833008 9.79199 0.833008ZM13.6582 6.65137C13.3046 6.35694 12.779 6.40432 12.4844 6.75781L8.90234 11.0576L7.04785 9.20215C6.72247 8.87676 6.19459 8.87687 5.86914 9.20215C5.5437 9.52759 5.5437 10.0554 5.86914 10.3809L8.36914 12.8809C8.5347 13.0464 8.7622 13.1346 8.99609 13.124C9.22999 13.1134 9.44874 13.0051 9.59863 12.8252L13.7656 7.8252C14.0601 7.47163 14.0117 6.94595 13.6582 6.65137Z",
    },
  ],
] as unknown as IconSvg;

/** iconSwapS/cancel 16 (stroke 1.2, outlined) — figma: 40020481:8673 (Toast close). */
export const Cancel16OutlineIcon = [
  [
    "path",
    {
      key: "0",
      transform: FEEDBACK_F16,
      fill: "currentColor",
      d: "M12.2429 2.9096C12.4772 2.67529 12.8572 2.67529 13.0915 2.9096C13.3253 3.14385 13.3254 3.52308 13.0915 3.75726L8.84836 7.99945L13.0915 12.2426C13.3255 12.477 13.3257 12.857 13.0915 13.0912C12.8573 13.3254 12.4772 13.3252 12.2429 13.0912L7.99973 8.84808L3.75754 13.0912C3.52335 13.325 3.14412 13.325 2.90988 13.0912C2.67558 12.8569 2.6756 12.4769 2.90988 12.2426L7.15207 7.99945L2.90988 3.75726C2.67558 3.52296 2.6756 3.14392 2.90988 2.9096C3.1442 2.67529 3.52322 2.67529 3.75754 2.9096L7.99973 7.15179L12.2429 2.9096Z",
    },
  ],
] as unknown as IconSvg;

/*
 List Item icons (ItemList molecule). Paths/positions 1:1 from the Figma instances.
*/

/** drag-drop-vertical · Stroke Rounded — figma: 5120:11467 (List Item suffix type=Sort): six zero-length
 *  strokes (2.5 px, round caps) at x 8 / 16, y 6 / 12 / 18 → filled dots r 1.25. Render with strokeWidth={0}. */
export const DragDropVerticalDotsIcon = [
  // figma: 5120:11467 dots r 1.25 (2.5 px round-cap strokes) — all six below
  ["circle", { key: "0", cx: 8, cy: 6, r: 1.25, fill: "currentColor" }], // figma: 5120:11467
  ["circle", { key: "1", cx: 8, cy: 12, r: 1.25, fill: "currentColor" }], // figma: 5120:11467
  ["circle", { key: "2", cx: 8, cy: 18, r: 1.25, fill: "currentColor" }], // figma: 5120:11467
  ["circle", { key: "3", cx: 16, cy: 6, r: 1.25, fill: "currentColor" }], // figma: 5120:11467
  ["circle", { key: "4", cx: 16, cy: 12, r: 1.25, fill: "currentColor" }], // figma: 5120:11467
  ["circle", { key: "5", cx: 16, cy: 18, r: 1.25, fill: "currentColor" }], // figma: 5120:11467
] as unknown as IconSvg;

/** bank · Solid Standard — figma: I5208:4611;4638:10987 (List Item prefix type=Bank). Figma draws it in a 24.2 box:
 *  render at size 24.2; the 24 viewBox is mapped back with scale(24/24.2). */
const BANK = "scale(0.991736)";
export const BankSolidIcon = [
  [
    "path",
    {
      key: "0",
      transform: `${BANK} translate(2.016728 18.90625)`,
      fill: "currentColor",
      d: "M19.6624 0.705833 C19.6624 0.316012 19.3464 0 18.9566 0 L0.705834 0 C0.315986 0 -3.8912e-05 0.316055 3.5931e-09 0.705903 L0.000231503 3.02501 C0.000273213 3.44265 0.338846 3.78119 0.756482 3.78119 L18.9061 3.78119 C19.3238 3.78119 19.6624 3.4426 19.6624 3.02494 L19.6624 0.705833 Z",
    },
  ],
  [
    "path",
    {
      key: "1",
      transform: `${BANK} translate(4.033333 11.338867)`,
      fill: "currentColor",
      d: "M10.0833 6.05493 L15.6292 6.05493 L15.6292 0 L10.0833 0 L10.0833 6.05493 Z M0 6.05492 L5.54583 6.05492 L5.54583 0 L0 0 L0 6.05492 Z",
    },
  ],
  [
    "path",
    {
      key: "2",
      transform: `${BANK} translate(2.017057 1.008789)`,
      fill: "currentColor",
      d: "M9.46387 0.095161 C9.69227 -0.0317152 9.96985 -0.0317254 10.1982 0.095161 L19.2734 5.13618 C19.5134 5.26955 19.662 5.52278 19.6621 5.79731 L19.6621 8.11176 C19.662 8.50152 19.3458 8.81781 18.9561 8.81782 L0.705078 8.81782 C0.315439 8.81762 2.43894e-05 8.50144 0 8.11176 L0 5.79731 C6.09201e-05 5.52273 0.148638 5.26953 0.388672 5.13618 L9.46387 0.095161 Z M9.82715 4.7895 C9.27032 4.7895 8.81845 5.2405 8.81836 5.79731 C8.81836 6.3542 9.27026 6.8061 9.82715 6.8061 L9.83594 6.8061 C10.3928 6.8061 10.8447 6.3542 10.8447 5.79731 C10.8446 5.2405 10.3928 4.7895 9.83594 4.7895 L9.82715 4.7895 Z",
    },
  ],
] as unknown as IconSvg;

/** wallet-02 · Stroke Standard — figma: 3549:7057 (List Item prefix/suffix type=icon). The free package only ships
 *  the Rounded style; Standard has butt caps on the clasp and a rounded-corner (r 2) body. Stroke 1.5. */
export const Wallet02StandardIcon = [
  [
    "path",
    {
      key: "0",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.5,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      d: "M7 8 H20 A2 2 0 0 1 22 10 V20 A2 2 0 0 1 20 22 H4 A2 2 0 0 1 2 20 V6 A2 2 0 0 1 4 4 H10",
    },
  ],
  [
    "path",
    {
      key: "1",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.5,
      strokeLinecap: "butt",
      strokeLinejoin: "miter",
      d: "M9.1 8 C9.0344 7.6769 9 7.3425 9 7 C9 4.2386 11.2386 2 14 2 C16.7614 2 19 4.2386 19 7 C19 7.3425 18.9656 7.6769 18.9 8",
    },
  ],
  ["circle", { key: "2", fill: "none", stroke: "currentColor", strokeWidth: 1.5, cx: 17.5, cy: 14, r: 1.5 }], // figma: 3549:7057 clasp r 1.5
] as unknown as IconSvg;

/** chevron-left · Solid — figma: 5652:2944 ([VSP] sheetIcon icon=chevron-left, SheetHeader back). SVG export 1:1 (24 box).
 *  Render with strokeWidth={0}. */
export const ChevronLeftSolidIcon = [
  [
    "path",
    {
      key: "0",
      fill: "currentColor",
      d: "M14.6262 2.95964C15.0168 2.56912 15.6498 2.56912 16.0403 2.95964C16.4308 3.35017 16.4308 3.98318 16.0403 4.3737L8.41399 12L16.0403 19.6263C16.4308 20.0168 16.4308 20.6498 16.0403 21.0404C15.6498 21.4309 15.0168 21.4309 14.6262 21.0404L6.29289 12.707C5.90237 12.3165 5.90237 11.6835 6.29289 11.293L14.6262 2.95964Z",
    },
  ],
] as unknown as IconSvg;

/*
 Slot Popup icons (Dialog type=Icon) — hugeicons pro, Figma SVG export of the 36-wide frame (paths 1:1).
 The frame crops the 36 icon box vertically; slotFit re-centres the frame in the 24 viewBox: rendered at
 size 36 the path lands at (x, y + (36 − h) / 2). SlotPopup offsets the icon by −(36 − h) / 2 and clips to h.
 Render with strokeWidth={0}.
*/
const slotFit = (h: number) => `scale(${2 / 3}) translate(0 ${(36 - h) / 2})`;

/** alert-02 · Solid Rounded — figma: 4457:530 (Slot Popup type=Warning, 36 × 29.25 frame). */
export const Alert02SolidIcon = [
  [
    "path",
    {
      key: "0",
      transform: slotFit(29.2498),
      fill: "currentColor",
      d: "M13.9862 2.33008C15.7831 -0.776481 20.2167 -0.776464 22.0136 2.33008L33.4814 22.1562C35.2817 25.2689 33.0944 29.25 29.4677 29.25H6.53215C2.90549 29.2499 0.718146 25.2689 2.51848 22.1562L13.9862 2.33008ZM18.0009 19.125C17.1725 19.125 16.5009 19.7966 16.5009 20.625C16.5009 21.4534 17.1725 22.125 18.0009 22.125H18.0146C18.8429 22.1249 19.5145 21.4533 19.5146 20.625C19.5145 19.7967 18.8429 19.1251 18.0146 19.125H18.0009ZM18.0009 8.625C17.1725 8.625 16.5009 9.2966 16.5009 10.125V16.125C16.5009 16.9534 17.1725 17.625 18.0009 17.625C18.8293 17.625 19.5009 16.9534 19.5009 16.125V10.125C19.5009 9.29661 18.8293 8.62502 18.0009 8.625Z",
    },
  ],
] as unknown as IconSvg;

/** cancel-circle · Solid Rounded — figma: 4457:551 (Slot Popup type=Error, 36 × 32.25 frame). */
export const CancelCircleRoundedSolidIcon = [
  [
    "path",
    {
      key: "0",
      transform: slotFit(32.25),
      fill: "currentColor",
      d: "M18 0C26.9056 0 34.125 7.21941 34.125 16.125C34.125 25.0306 26.9056 32.25 18 32.25C9.09441 32.25 1.875 25.0306 1.875 16.125C1.875 7.21941 9.09441 0 18 0ZM23.5605 10.5645C22.9747 9.97872 22.0252 9.97869 21.4395 10.5645L18 14.0039L14.5605 10.5645C13.9748 9.97869 13.0253 9.97872 12.4395 10.5645C11.8537 11.1502 11.8537 12.0997 12.4395 12.6855L15.8789 16.125L12.4404 19.5645C11.8547 20.1503 11.8547 21.0998 12.4404 21.6855C13.0262 22.2713 13.9758 22.2713 14.5615 21.6855L18 18.2471L21.4385 21.6855C22.0242 22.2713 22.9738 22.2713 23.5596 21.6855C24.1453 21.0998 24.1453 20.1503 23.5596 19.5645L20.1211 16.125L23.5605 12.6855C24.1463 12.0997 24.1463 11.1502 23.5605 10.5645Z",
    },
  ],
] as unknown as IconSvg;

/** security-lock · Solid Rounded — figma: 4457:583 (Slot Popup type=Verify, 36 × 32.25 frame). */
export const SecurityLockSolidIcon = [
  [
    "path",
    {
      key: "0",
      transform: slotFit(32.25),
      fill: "currentColor",
      d: "M18 0C18.532 0 19.0754 0.16364 19.6279 0.37207C20.1872 0.583028 20.8858 0.892636 21.7568 1.2793C23.0373 1.84768 24.7274 2.50035 26.54 3.01562C27.8627 3.39161 28.9321 3.69564 29.7422 4.00977C30.5564 4.32548 31.2951 4.71714 31.792 5.375C32.2731 6.01207 32.4579 6.75696 32.543 7.55957C32.625 8.33433 32.625 9.30654 32.625 10.4834V14.9004C32.6249 19.484 30.5555 23.119 28.0547 25.8281C25.5616 28.5288 22.5913 30.3663 20.6338 31.3994L20.54 31.4492C19.7063 31.89 19.0244 32.25 18 32.25C16.9756 32.25 16.2937 31.89 15.46 31.4492L15.3662 31.3994C13.4087 30.3663 10.4384 28.5288 7.94531 25.8281C5.44453 23.119 3.37511 19.484 3.375 14.9004V10.4834C3.37497 9.30653 3.375 8.33433 3.45703 7.55957C3.54205 6.75696 3.72692 6.01207 4.20801 5.375C4.70493 4.71713 5.44363 4.32548 6.25781 4.00977C7.0679 3.69564 8.13725 3.39161 9.45996 3.01562C11.2726 2.50035 12.9627 1.84768 14.2432 1.2793C15.1142 0.892636 15.8128 0.583029 16.3721 0.37207C16.9246 0.163641 17.468 5.49175e-07 18 0ZM18 7.5C15.9678 7.5 14.25 9.09875 14.25 11.1562V12.749C14.1373 12.7832 14.0253 12.8237 13.9141 12.873C12.9839 13.2858 12.2683 14.0662 11.9004 15.0176C11.7415 15.4285 11.6807 15.8509 11.6523 16.2959C11.6251 16.7241 11.625 17.246 11.625 17.8711V17.9414C11.625 18.5665 11.6251 19.0884 11.6523 19.5166C11.6807 19.9616 11.7415 20.384 11.9004 20.7949C12.2683 21.7463 12.9839 22.5267 13.9141 22.9395C14.3225 23.1207 14.7407 23.1894 15.1689 23.2207C15.5764 23.2505 16.0703 23.25 16.6484 23.25H19.3516C19.9297 23.25 20.4236 23.2505 20.8311 23.2207C21.2593 23.1894 21.6775 23.1207 22.0859 22.9395C23.0161 22.5267 23.7317 21.7463 24.0996 20.7949C24.2585 20.384 24.3193 19.9616 24.3477 19.5166C24.3749 19.0884 24.375 18.5665 24.375 17.9414V17.8711C24.375 17.246 24.3749 16.7241 24.3477 16.2959C24.3193 15.8509 24.2585 15.4285 24.0996 15.0176C23.7317 14.0662 23.0161 13.2858 22.0859 12.873C21.9747 12.8237 21.8626 12.7832 21.75 12.749V11.1562C21.75 9.09875 20.0322 7.5 18 7.5ZM18 9.75C18.8673 9.75 19.5 10.4178 19.5 11.1562V12.5625H16.5V11.1562C16.5 10.4178 17.1327 9.75 18 9.75Z",
    },
  ],
] as unknown as IconSvg;

/** alert-circle · Solid Rounded — figma: 4457:608 (Slot Popup type=Info, 36 × 32.25 frame). */
export const AlertCircleSolidIcon = [
  [
    "path",
    {
      key: "0",
      transform: slotFit(32.25),
      fill: "currentColor",
      d: "M18 0C26.9056 0 34.125 7.21941 34.125 16.125C34.125 25.0306 26.9056 32.25 18 32.25C9.09441 32.25 1.875 25.0306 1.875 16.125C1.875 7.21941 9.09441 0 18 0ZM18 19.875C17.1716 19.875 16.5 20.5466 16.5 21.375C16.5 22.2034 17.1716 22.875 18 22.875H18.0137C18.842 22.8749 19.5137 22.2034 19.5137 21.375C19.5137 20.5466 18.842 19.8751 18.0137 19.875H18ZM18 9.375C17.1716 9.375 16.5 10.0466 16.5 10.875V16.875C16.5 17.7034 17.1716 18.375 18 18.375C18.8284 18.375 19.5 17.7034 19.5 16.875V10.875C19.5 10.0466 18.8284 9.375 18 9.375Z",
    },
  ],
] as unknown as IconSvg;

/**
 * home-08 · Style=Stroke — figma: 40020579:3194 (GlassBar nav item). Not the free-package Home08Icon (different drawing).
 * Draw with the default strokeWidth 1.5: Hugeicons strokes every element, so the 4 × 4 r1 dot is a
 * 2.5 × 2.5 r0.25 filled square whose 1.5 stroke grows it to exactly 4 × 4 r1 (figma: rect 14,15 4×4 r1).
 */
export const Home08StrokeIcon = [
  [
    "path",
    {
      key: "0",
      d: "M3 20V10.065C3 9.45242 3.28074 8.87362 3.76182 8.49437L10.7618 2.97609C11.488 2.40361 12.512 2.40361 13.2382 2.97609L20.2382 8.49437C20.7193 8.87362 21 9.45243 21 10.065V20C21 21.1046 20.1046 22 19 22H5C3.89543 22 3 21.1046 3 20Z",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
  ],
  // figma: 40020579:3194 dot rect 14,15 4×4 r1, drawn as 2.5 × 2.5 r0.25 + 1.5 stroke
  [
    "rect",
    {
      key: "1",
      x: 14.75,
      y: 15.75,
      width: 2.5,
      height: 2.5,
      rx: 0.25,
      fill: "currentColor",
      strokeLinejoin: "round",
    },
  ],
] as unknown as IconSvg;

/** home-08 · Style=Solid — figma: 40020579:3195 (GlassBar main item, 32 box → 24 viewBox = scale 0.75). strokeWidth={0}. */
export const Home08SolidIcon = [
  [
    "path",
    {
      key: "0",
      transform: "scale(0.75)",
      fill: "currentColor",
      d: "M13.7305 3.18323C15.0617 2.13397 16.9383 2.13397 18.2695 3.18323L27.6035 10.5406C28.4855 11.2359 29 12.2975 29 13.4205V26.6666C29 28.6917 27.3581 30.3336 25.333 30.3336H6.66699C4.64195 30.3336 3 28.6917 3 26.6666V13.4205C3 12.2975 3.51451 11.2359 4.39648 10.5406L13.7305 3.18323ZM20 20.0006C19.2637 20.0006 18.6671 20.5973 18.667 21.3336V24.0006C18.6671 24.7369 19.2637 25.3336 20 25.3336H22.667C23.4032 25.3334 23.9999 24.7368 24 24.0006V21.3336C23.9999 20.5974 23.4032 20.0008 22.667 20.0006H20Z",
    },
  ],
] as unknown as IconSvg;

/**
 * search-01 · Stroke Rounded as drawn in Figma — figma: 3858:2821 (_Feedback State, 64 box, stroke 1.5 absolute).
 * The free package's Search01Icon is a newer cut (ring r8, handle 17→21); Figma's ring is r9 at 11,11 and the handle
 * runs 17.5→22 (Figma elements export mirrored back into the 24 viewBox). Stroke icon: render with absoluteStrokeWidth.
 */
export const Search01StrokeIcon = [
  [
    "path",
    {
      key: "0",
      d: "M17.5 17.5L22 22",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
  [
    "path",
    {
      key: "1",
      d: "M20 11C20 6.02944 15.9706 2 11 2C6.02944 2 2 6.02944 2 11C2 15.9706 6.02944 20 11 20C15.9706 20 20 15.9706 20 11Z",
      stroke: "currentColor",
      strokeLinejoin: "round",
      strokeWidth: "1.5",
    },
  ],
] as unknown as IconSvg;

/*
 _Top navigation bar glyphs (Header family) — figma: 4436:1508. Vector paths 1:1 from the Figma instances (24 box).
*/

/** arrow-left-01 · _Back global Brand=V-app — figma: 40020707:820. A sharp 8 × 16 chevron at (9, 4), stroke 1.7,
 *  butt caps, miter join (not the rounded free-package ArrowLeft01Icon). Render with strokeWidth={1.7}. */
export const ArrowLeft01VAppIcon = [
  [
    "path",
    {
      key: "0",
      fill: "none",
      strokeLinecap: "butt",
      strokeLinejoin: "miter",
      strokeMiterlimit: 16,
      d: "M17 4L9 12L17 20",
    },
  ],
] as unknown as IconSvg;

/** close · _Top navigation bar icon=Close, shape=Plain — figma: 40020685:1331. 13 × 13 cross at (7, 5) — Figma draws
 *  it off-centre in its 24 box; stroke 1.7, round caps. Render with strokeWidth={1.7}. */
export const CloseNavIcon = [
  [
    "path",
    { key: "0", fill: "none", strokeLinecap: "round", strokeLinejoin: "round", d: "M20 5L7 18M7 5L20 18" },
  ],
] as unknown as IconSvg;

/** keyboard delete (tag with ×) · _[VPay]customKey icon=true — figma: 3667:3332 (36 box) / 3667:3344 (32 box when pressed).
 *  Vector paths copied from Figma and divided by 1.5 (36 → 24 box). Tag: round join, no cap; cross: round caps.
 *  Stroke 2.4 at 36 = 1.6 at 24 → render with strokeWidth={1.6} (not absolute: Figma scales it to 2.13 at 32). */
export const KeyboardDeleteIcon = [
  [
    "path",
    {
      key: "0",
      fill: "none",
      strokeLinejoin: "round",
      strokeLinecap: "butt",
      d: "M3 12.500576L9.631435 5.869141H20.99961V19.132011H9.631435L3 12.500576Z",
    },
  ],
  ["path", { key: "1", fill: "none", strokeLinecap: "round", d: "M16.50026 9.799479L11.10026 15.199479" }],
  ["path", { key: "2", fill: "none", strokeLinecap: "round", d: "M16.50026 15.19987L11.10026 9.79987" }],
] as unknown as IconSvg;
