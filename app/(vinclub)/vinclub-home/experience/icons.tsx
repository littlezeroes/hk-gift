"use client";

/* Mua sắm icon set: DLS Hugeicons (stroke 1.5, like Tiện ích's service glyphs).
   Names keep the ones the tab used before, so screens only swap the import path. */
import type { SVGProps } from "react";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
  ArrowLeft01Icon, ArrowRight01Icon, ArrowUp01Icon, Calendar03Icon, CheckmarkCircle02Icon, Clock01Icon, CreditCardIcon,
  FavouriteIcon, Fire02Icon, InformationCircleIcon, Loading03Icon, Location01Icon, MinusSignIcon, Notification01Icon,
  PlusSignIcon, QrCodeIcon, SparklesIcon, Tick02Icon, Ticket01Icon, TicketPercentIcon, UserGroupIcon, Wallet01Icon,
  ZoomInIcon, ZoomOutIcon,
} from "@hugeicons/core-free-icons";

type IconProps = Omit<SVGProps<SVGSVGElement>, "ref"> & { size?: number | string; strokeWidth?: number };

const make = (icon: IconSvgElement, name: string) => {
  const Icon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) =>
    <HugeiconsIcon icon={icon} size={size} strokeWidth={strokeWidth} aria-hidden="true" {...props} />;
  Icon.displayName = name;
  return Icon;
};

export const ChevronLeft = make(ArrowLeft01Icon, "ChevronLeft");
export const ChevronRight = make(ArrowRight01Icon, "ChevronRight");
export const ArrowUp = make(ArrowUp01Icon, "ArrowUp");
export const CalendarDays = make(Calendar03Icon, "CalendarDays");
export const Check = make(Tick02Icon, "Check");
export const CheckCircle2 = make(CheckmarkCircle02Icon, "CheckCircle2");
export const Clock3 = make(Clock01Icon, "Clock3");
export const CreditCard = make(CreditCardIcon, "CreditCard");
export const Heart = make(FavouriteIcon, "Heart");
export const Flame = make(Fire02Icon, "Flame");
export const Info = make(InformationCircleIcon, "Info");
export const LoaderCircle = make(Loading03Icon, "LoaderCircle");
export const MapPin = make(Location01Icon, "MapPin");
export const Minus = make(MinusSignIcon, "Minus");
export const Plus = make(PlusSignIcon, "Plus");
export const Bell = make(Notification01Icon, "Bell");
export const QrCode = make(QrCodeIcon, "QrCode");
export const Sparkles = make(SparklesIcon, "Sparkles");
export const Ticket = make(Ticket01Icon, "Ticket");
export const TicketPercent = make(TicketPercentIcon, "TicketPercent");
export const Users = make(UserGroupIcon, "Users");
export const Wallet = make(Wallet01Icon, "Wallet");
export const ZoomIn = make(ZoomInIcon, "ZoomIn");
export const ZoomOut = make(ZoomOutIcon, "ZoomOut");

/* Raw glyphs for DLS IconButton (icon-only buttons take the glyph, not a wrapped icon). */
export const GLYPH = { minus: MinusSignIcon, plus: PlusSignIcon, zoomIn: ZoomInIcon, zoomOut: ZoomOutIcon, prev: ArrowLeft01Icon, next: ArrowRight01Icon, heart: FavouriteIcon, bell: Notification01Icon } as const;
