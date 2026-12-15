'use client';

/** icon review implementation; contract: ./spec.json (ARCHITECTURE §4). */
import { size } from '../../../../tokens/generated/size';
import * as Family from '@hugeicons/core-free-icons';
import { KeyboardDeleteIcon } from '../../ui/icons-solid';
import { HomeStrokeIcon, WalletStrokeIcon } from '../../ui/icons-navigation';
import { forwardRef } from 'react';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';
import type { ComponentProps } from 'react';
import type { ColorToken } from '@vsp/tokens/generated';
import {
  ArrowRight01Icon,
  ArrowLeft01Icon,
  ArrowUp01Icon,
  ArrowDown01Icon,
  Tick02Icon,
  Calendar03Icon,
  MoreHorizontalIcon,
  MoreVerticalIcon,
  Loading03Icon,
  SidebarLeft01Icon,
  ImageNotFound01Icon,
  CircleIcon as CircleGlyph,
} from '@hugeicons/core-free-icons';
import {
  Search01StrokeIcon,
  CloseNavIcon,
  ImageAdd01SolidIcon,
  InformationCircleOutlineIcon,
  CheckmarkCircle02SolidIcon,
} from '../../ui/icons-solid';
const iconColors: Record<ColorToken, string> = {
  buttonPrimaryBackground: 'color-button-primary-background',
  buttonPrimaryForeground: 'color-button-primary-foreground',
  foregroundPrimary: 'color-foreground-primary',
  foregroundSecondary: 'color-foreground-secondary',
  foregroundTertiary: 'color-foreground-tertiary',
  foregroundInverse: 'color-foreground-inverse',
  foregroundBrand: 'color-foreground-inverse-strong',
  foregroundBrandSecondary: 'color-foreground-brand-secondary',
  foregroundInfo: 'color-foreground-info',
  foregroundWarning: 'color-foreground-warning',
  foregroundDanger: 'color-foreground-danger',
  foregroundSuccess: 'color-foreground-success',
  foregroundWhite: 'color-foreground-white',
  foregroundBlack: 'color-foreground-black',
  foregroundNative: 'color-foreground-native',
  foregroundOnBrand: 'color-foreground-on-brand',
  foregroundSuccessOnInverse: 'color-foreground-success-on-inverse',
  foregroundCaret: 'color-foreground-caret',
  foregroundPlaceholder: 'color-foreground-placeholder',
  foregroundHint: 'color-foreground-hint',
  foregroundAmountTotal: 'color-foreground-amount-total',
  backgroundSurfacePrimary: 'color-background-surface-primary',
  backgroundSurfacePrimaryMuted: 'color-background-surface-primary-muted',
  backgroundSurfacePrimraryEvaluated: 'color-background-surface-primary-elevated',
  backgroundSurfaceSubPrimary: 'color-background-surface-sub-primary',
  backgroundSurfaceSecondary: 'color-background-surface-secondary',
  backgroundSurfaceTertiary: 'color-background-surface-tertiary',
  backgroundContextualBrand: 'color-background-inverse-strong',
  backgroundContextualBrandSubtle: 'color-background-contextual-brand-subtle',
  backgroundContextualBrandSecondary: 'color-background-contextual-brand-secondary',
  backgroundContextualBrandSsecondarySubtle: 'color-background-contextual-brand-secondary-subtle',
  backgroundContextualBrandPressed: 'color-background-inverse-strong-pressed',
  backgroundContextualInfo: 'color-background-contextual-info',
  backgroundContextualInfoPressed: 'color-background-contextual-info-pressed',
  backgroundContextualWarning: 'color-background-contextual-warning',
  backgroundContextualDanger: 'color-background-contextual-danger',
  backgroundContextualSuccess: 'color-background-contextual-success',
  backgroundContextualBrandSubtleAlt: 'color-background-contextual-brand-subtle-alt',
  backgroundContextualInfoSubtle: 'color-background-contextual-info-subtle',
  backgroundContextualWarningSubtle: 'color-background-contextual-warning-subtle',
  backgroundContextualDangerSubtle: 'color-background-contextual-danger-subtle',
  backgroundContextualSuccessSubtle: 'color-background-contextual-success-subtle',
  backgroundContextualInverse: 'color-background-contextual-inverse',
  backgroundContextualWhite: 'color-background-contextual-white',
  backgroundContextualBlack: 'color-background-contextual-black',
  backgroundContextualOverlay: 'color-background-contextual-overlay',
  backgroundContextualOverlayEvaluated: 'color-background-contextual-overlay-evaluated',
  backgroundContextualOverlayBtn: 'color-background-contextual-overlay-btn',
  backgroundContextualProgressActive: 'color-background-contextual-progress-active',
  backgroundContextualOverlayStrong: 'color-background-contextual-overlay-strong',
  backgroundContextualGlass: 'color-background-contextual-glass',
  borderBoldPrimary: 'color-border-bold-primary',
  borderPrimary: 'color-border-primary',
  borderSecondary: 'color-border-secondary',
  borderTertiary: 'color-border-tertiary',
  borderOnsurface: 'color-border-on-surface',
  borderBrand: 'color-border-inverse-strong',
  borderBrandSecondary: 'color-border-brand-secondary',
  borderInfo: 'color-border-info',
  borderWarning: 'color-border-warning',
  borderDanger: 'color-border-danger',
  borderSuccess: 'color-border-success',
  borderGlass: 'color-border-glass',
  borderFocusRing: 'color-border-focus-ring',
  borderDangerSubtle: 'color-border-danger-subtle',
  decorForegroundLime: 'color-decor-foreground-lime',
  decorForegroundIndigo: 'color-decor-foreground-indigo',
  decorForegroundRose: 'color-decor-foreground-rose',
  decorForegroundCyan: 'color-decor-foreground-cyan',
  decorForegroundGreen: 'color-decor-foreground-green',
  decorForegroundPurple: 'color-decor-foreground-purple',
  decorForegroundOrange: 'color-decor-foreground-orange',
  decorForegroundTeal: 'color-decor-foreground-teal',
  decorForegroundYellow: 'color-decor-foreground-yellow',
  decorForegroundFuchsia: 'color-decor-foreground-fuchsia',
  decorForegroundBlue: 'color-decor-foreground-blue',
  decorBackgroundLimeSubtle: 'color-decor-background-lime-subtle',
  decorBackgroundIndigoSubtle: 'color-decor-background-indigo-subtle',
  decorBackgroundRoseSubtle: 'color-decor-background-rose-subtle',
  decorBackgroundCyanSubtle: 'color-decor-background-cyan-subtle',
  decorBackgroundGreenSubtle: 'color-decor-background-green-subtle',
  decorBackgroundPurpleSubtle: 'color-decor-background-purple-subtle',
  decorBackgroundOrangeSubtle: 'color-decor-background-orange-subtle',
  decorBackgroundTealSubtle: 'color-decor-background-teal-subtle',
  decorBackgroundYellowSubtle: 'color-decor-background-yellow-subtle',
  decorBackgroundFuchsiaSubtle: 'color-decor-background-fuchsia-subtle',
  decorBackgroundBlueSubtle: 'color-decor-background-blue-subtle',
  decorBackgroundBlueSubtle2: 'color-decor-background-blue-subtle-2',
  disabledForeground: 'color-disabled-foreground',
  disabledBackground: 'color-disabled-background',
  disabledBorder: 'color-disabled-border',
  componentBackgroundToast: 'color-component-background-toast',
  componentBackgroundIsland: 'color-component-background-island',
  componentBackgroundSearch: 'color-component-background-search',
  componentBackgroundSecondaryBtn: 'color-component-background-secondary-btn',
  componentBackgroundMaskerTop: 'color-component-background-masker-top',
  componentBackgroundMaskerBot: 'color-component-background-masker-bot',
  headerPaymentBackground: 'color-component-header-payment-background',
  headerPaymentForeground: 'color-component-header-payment-foreground',
  headerPaymentShaderA: 'color-component-header-payment-shader-a',
  headerPaymentShaderB: 'color-component-header-payment-shader-b',
  headerPaymentShaderC: 'color-component-header-payment-shader-c',
  headerPaymentShaderD: 'color-component-header-payment-shader-d',
  headerPaymentFoil: 'color-component-header-payment-foil',
  cardReceiveShaderA: 'color-component-card-receive-shader-a',
  cardReceiveShaderB: 'color-component-card-receive-shader-b',
  cardReceiveShaderC: 'color-component-card-receive-shader-c',
  cardReceiveShaderD: 'color-component-card-receive-shader-d',
  bankCardAccentTechcombank: 'color-component-bank-card-accent-techcombank',
  bankCardAccentVietcombank: 'color-component-bank-card-accent-vietcombank',
  bankCardAccentBidv: 'color-component-bank-card-accent-bidv',
  bankCardAccentVietinbank: 'color-component-bank-card-accent-vietinbank',
  bankCardAccentMb: 'color-component-bank-card-accent-mb',
  bankCardAccentLpbank: 'color-component-bank-card-accent-lpbank',
  buttonPrimaryDropShadowColor: 'color-button-primary-drop-shadow-color',
  buttonPrimaryInnerShadowColor: 'color-button-primary-inner-shadow-color',
  buttonPrimaryBorderColor: 'color-button-primary-border-color',
  buttonSecondaryBorderColor: 'color-button-secondary-border-color',
  buttonSecondaryBackground: 'color-button-secondary-background',
  buttonSecondaryForeground: 'color-button-secondary-foreground',
  buttonSecondaryOutline: 'color-button-secondary-outline',
};
export type IconSvg = IconSvgElement;
export type IconProps = Omit<ComponentProps<typeof HugeiconsIcon>, 'icon'>;
export const iconPaths = {
  add: ['M12.001 4.00101V20.001', 'M20.001 12.001L4.00098 12.001'],
  tick: ['M5 14L8.5 17.5L19 6.5'],
  minus: ['M20 12L4 12'],
};
/** Hugeicons family used by VSP. Cached solid/nav paths retain their source geometry; no Lucide fallback. */
export function Icon({
  icon,
  paths,
  color,
  ...props
}: Omit<ComponentProps<typeof HugeiconsIcon>, 'icon' | 'color'> & {
  icon?: IconSvgElement;
  paths?: string[];
  color?: ColorToken;
}) {
  const data = icon ?? (paths?.map((d, i) => ['path', { key: String(i), d }]) as IconSvgElement | undefined);
  if (!data) return null;
  return (
    <HugeiconsIcon
      data-slot="icon"
      size="var(--vp-size-icon-lg)"
      strokeWidth={size['vp-light']['size-icon-stroke-base'] / 2}
      {...props}
      color={color ? `var(--vp-${iconColors[color]})` : 'currentColor'}
      icon={data}
      data-icon-library="odn9VQWuqLkEQugrUMefl4"
    />
  );
}
function glyph(data: IconSvgElement, solid = false) {
  return forwardRef<SVGSVGElement, IconProps>(function Glyph(props, ref) {
    return (
      <HugeiconsIcon
        ref={ref}
        data-slot="icon"
        size="var(--vp-size-icon-lg)"
        strokeWidth={solid ? 0 : size['vp-light']['size-icon-stroke-base'] / 2}
        {...props}
        icon={data}
        data-icon-library="odn9VQWuqLkEQugrUMefl4"
      />
    );
  });
}
export const Search = glyph(Search01StrokeIcon),
  SearchIcon = Search;
export const ChevronRight = glyph(ArrowRight01Icon),
  ChevronRightIcon = ChevronRight;
export const ChevronLeft = glyph(ArrowLeft01Icon),
  ChevronLeftIcon = ChevronLeft;
export const ChevronUp = glyph(ArrowUp01Icon),
  ChevronUpIcon = ChevronUp;
export const ChevronDown = glyph(ArrowDown01Icon),
  ChevronDownIcon = ChevronDown;
export const X = glyph(CloseNavIcon),
  XIcon = X;
export const Check = glyph(Tick02Icon),
  CheckIcon = Check;
export const Calendar = glyph(Calendar03Icon),
  MoreHorizontal = glyph(MoreHorizontalIcon),
  MoreVertical = glyph(MoreVerticalIcon);
export const Loader2Icon = glyph(Loading03Icon),
  PanelLeftIcon = glyph(SidebarLeft01Icon),
  ImageOff = glyph(ImageNotFound01Icon);
export const Info = glyph(InformationCircleOutlineIcon),
  CheckCircle2 = glyph(CheckmarkCircle02SolidIcon, true);
export const Circle = glyph(CircleGlyph),
  CircleIcon = Circle;
export const Upload = glyph(ImageAdd01SolidIcon, true);

export const Bell = glyph(Family.Notification01Icon),
  Wifi = glyph(Family.Wifi01Icon),
  Home = glyph(HomeStrokeIcon),
  Wallet = glyph(WalletStrokeIcon),
  ArrowLeft = ChevronLeft,
  ArrowUp = ChevronUp,
  ArrowDown = ChevronDown,
  Loader2 = Loader2Icon;
export const ArrowUpRight = glyph(Family.ArrowUpRight01Icon),
  ArrowDownLeft = glyph(Family.ArrowDownLeft01Icon),
  ArrowUpDown = glyph(Family.ArrowUpDownIcon),
  Eye = glyph(Family.ViewIcon),
  EyeOff = glyph(Family.ViewOffSlashIcon),
  SlidersHorizontal = glyph(Family.PreferenceHorizontalIcon),
  Coins = glyph(Family.Coins01Icon),
  TrendingUp = glyph(Family.ChartUpIcon),
  QrCode = glyph(Family.QrCodeIcon),
  Ticket = glyph(Family.Ticket01Icon),
  Store = glyph(Family.Store01Icon),
  Mic = glyph(Family.Mic01Icon),
  Smile = glyph(Family.SmileIcon),
  Delete = glyph(KeyboardDeleteIcon),
  ArrowBigUp = glyph(Family.ArrowUp02Icon);
