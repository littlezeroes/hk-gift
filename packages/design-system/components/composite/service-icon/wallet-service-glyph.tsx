import {ServiceIcon} from './service-icon';
import {size} from "../../../../tokens/generated/size";
import {HugeiconsIcon} from '@hugeicons/react';
import { SmartPhone01Icon, CellularNetworkIcon, Invoice01Icon, ElectricHome01Icon, Coins01Icon, Car01Icon, Hotel01Icon, Ticket01Icon, Motorbike01Icon, MoneyBag01Icon } from '@hugeicons/core-free-icons';

export type ServiceIconStyle = 'current' | 'outline' | 'duotone';
const glyphs: Record<string, typeof SmartPhone01Icon> = {
  'svc-phone': SmartPhone01Icon, data: CellularNetworkIcon, 'svc-bill': Invoice01Icon,
  'svc-plug': ElectricHome01Icon, saving: Coins01Icon, vay: MoneyBag01Icon,
  'voucher-vpoint': Ticket01Icon, greensm: Motorbike01Icon, vinfast: Car01Icon, vinpearl: Hotel01Icon,
};
export function ServiceGlyph({ name, treatment }: { name: string; treatment: Exclude<ServiceIconStyle, 'current'> }) {
  return <ServiceIcon treatment={treatment}><HugeiconsIcon icon={glyphs[name] ?? Invoice01Icon} size={size["vp-light"]["size-icon-lg"]} strokeWidth={1.5}/></ServiceIcon>;
}
