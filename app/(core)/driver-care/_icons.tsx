"use client"

import * as React from "react"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import {
  Download04Icon, ArrowDataTransferHorizontalIcon, Upload04Icon, DiscountTag01Icon, Money03Icon, Notification03Icon,
  Bus01Icon, Calendar03Icon, CalendarLove01Icon, Tick02Icon, ArrowLeft01Icon, ArrowRight01Icon, ArrowDown01Icon, CreditCardIcon,
  ViewIcon, ViewOffSlashIcon, FerrisWheelIcon, File01Icon, Diamond02Icon, GiftIcon, MoneySend02Icon, CustomerSupportIcon,
  HeartCheckIcon, HistoryIcon, Home01Icon, Home09Icon, BankIcon, SquareLock02Icon, Location01Icon, MoreHorizontalIcon,
  NfcIcon, BeachIcon, PiggyBankIcon, PowerServiceIcon, RepeatIcon, FaceIdIcon, Alert02Icon, SecurityCheckIcon,
  SecurityBlockIcon, ShoppingBag01Icon, ShoppingBasket01Icon, SparklesIcon, Stethoscope02Icon, Store01Icon, Coupon01Icon,
  UserIcon, Restaurant01Icon, Wallet01Icon, Wrench01Icon, Cancel01Icon, FlashIcon,
  ArrowRight02Icon, Motorbike01Icon, Car01Icon, Coins01Icon, CompassIcon, CrownIcon, DatabaseIcon, FuelStationIcon,
  FavouriteIcon, ShoppingCart01Icon, SmartPhone01Icon, UserGroupIcon, QrCodeScanIcon, ArrowDataTransferVerticalIcon,
  Add01Icon, CheckmarkCircle02Icon, InformationCircleIcon, Shield02Icon,
} from "@hugeicons/core-free-icons"

/*
 * Icon Driver Care — Hugeicons (Figma "Iconography" odn9VQWuqLkEQugrUMefl4 · ❖ Hugeicons Pro), style Stroke · Rounded.
 * Giữ tên cũ (API giống lucide: size, className, strokeWidth) để thay import, không đổi chỗ dùng.
 * Dùng bộ free @hugeicons/core-free-icons (Stroke Rounded). Bulk/Solid/Duotone cần license Pro.
 */
type Props = { size?: number; className?: string; strokeWidth?: number }

const make = (icon: IconSvgElement, name: string) => {
  const C = ({ size = 24, className, strokeWidth = 1.5 }: Props) => (
    <HugeiconsIcon icon={icon} size={size} strokeWidth={strokeWidth} className={className} color="currentColor" />
  )
  C.displayName = `Hi_${name}`
  return C
}

export const ArrowDownToLine = make(Download04Icon, "ArrowDownToLine")
export const ArrowRightLeft = make(ArrowDataTransferHorizontalIcon, "ArrowRightLeft")
export const ArrowUpFromLine = make(Upload04Icon, "ArrowUpFromLine")
export const BadgePercent = make(DiscountTag01Icon, "BadgePercent")
export const Banknote = make(Money03Icon, "Banknote")
export const Bell = make(Notification03Icon, "Bell")
export const Bus = make(Bus01Icon, "Bus")
export const CalendarClock = make(Calendar03Icon, "CalendarClock")
export const CalendarHeart = make(CalendarLove01Icon, "CalendarHeart")
export const Check = make(Tick02Icon, "Check")
export const ChevronLeft = make(ArrowLeft01Icon, "ChevronLeft")
export const ChevronRight = make(ArrowRight01Icon, "ChevronRight")
export const ChevronDown = make(ArrowDown01Icon, "ChevronDown")
export const CreditCard = make(CreditCardIcon, "CreditCard")
export const Eye = make(ViewIcon, "Eye")
export const EyeOff = make(ViewOffSlashIcon, "EyeOff")
export const FerrisWheel = make(FerrisWheelIcon, "FerrisWheel")
export const FileText = make(File01Icon, "FileText")
export const Gem = make(Diamond02Icon, "Gem")
export const Gift = make(GiftIcon, "Gift")
export const HandCoins = make(MoneySend02Icon, "HandCoins")
export const Headset = make(CustomerSupportIcon, "Headset")
export const HeartPulse = make(HeartCheckIcon, "HeartPulse")
export const History = make(HistoryIcon, "History")
export const Home = make(Home01Icon, "Home")
export const House = make(Home09Icon, "House")
export const Landmark = make(BankIcon, "Landmark")
export const Lock = make(SquareLock02Icon, "Lock")
export const MapPin = make(Location01Icon, "MapPin")
export const MoreHorizontal = make(MoreHorizontalIcon, "MoreHorizontal")
export const Nfc = make(NfcIcon, "Nfc")
export const Palmtree = make(BeachIcon, "Palmtree")
export const PiggyBank = make(PiggyBankIcon, "PiggyBank")
export const Power = make(PowerServiceIcon, "Power")
export const Repeat = make(RepeatIcon, "Repeat")
export const ScanFace = make(FaceIdIcon, "ScanFace")
export const ShieldAlert = make(Alert02Icon, "ShieldAlert")
export const ShieldCheck = make(SecurityCheckIcon, "ShieldCheck")
export const ShieldX = make(SecurityBlockIcon, "ShieldX")
export const ShoppingBag = make(ShoppingBag01Icon, "ShoppingBag")
export const ShoppingBasket = make(ShoppingBasket01Icon, "ShoppingBasket")
export const Sparkles = make(SparklesIcon, "Sparkles")
export const Stethoscope = make(Stethoscope02Icon, "Stethoscope")
export const Store = make(Store01Icon, "Store")
export const Ticket = make(Coupon01Icon, "Ticket")
export const UserRound = make(UserIcon, "UserRound")
export const UtensilsCrossed = make(Restaurant01Icon, "UtensilsCrossed")
export const Wallet = make(Wallet01Icon, "Wallet")
export const Wrench = make(Wrench01Icon, "Wrench")
export const X = make(Cancel01Icon, "X")
export const Zap = make(FlashIcon, "Zap")
export const ArrowRight = make(ArrowRight02Icon, "ArrowRight")
export const Bike = make(Motorbike01Icon, "Bike")
export const Car = make(Car01Icon, "Car")
export const Coins = make(Coins01Icon, "Coins")
export const Compass = make(CompassIcon, "Compass")
export const Crown = make(CrownIcon, "Crown")
export const Shield = make(Shield02Icon, "Shield")
export const Database = make(DatabaseIcon, "Database")
export const Fuel = make(FuelStationIcon, "Fuel")
export const Heart = make(FavouriteIcon, "Heart")
export const ShoppingCart = make(ShoppingCart01Icon, "ShoppingCart")
export const Smartphone = make(SmartPhone01Icon, "Smartphone")
export const Users = make(UserGroupIcon, "Users")
export const QrScan = make(QrCodeScanIcon, "QrScan")
export const ArrowUpDown = make(ArrowDataTransferVerticalIcon, "ArrowUpDown")
export const Plus = make(Add01Icon, "Plus")
export const CircleCheck = make(CheckmarkCircle02Icon, "CircleCheck")
export const Info = make(InformationCircleIcon, "Info")
export const TriangleAlert = make(Alert02Icon, "TriangleAlert")
