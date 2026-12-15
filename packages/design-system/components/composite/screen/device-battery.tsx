import './device-battery.css';

/** Snapshot of the native charge gauge in information-architecture and status previews. */
export function DeviceBattery({body = "standard", cap = true}: {
  body?: "standard" | "soft";
  cap?: boolean;
}) {
  return <div data-slot="screen-battery" data-body={body}>
    <div data-slot="screen-battery-level" />
    {cap && <div data-slot="screen-battery-terminal" />}
  </div>;
}

export function StatusBatteryGlyph({ appearance, className }: {
  appearance: 'cash-transfer' | 'revolut-transfer' | 'cash' | 'family' | 'phantom' | 'gold' | 'flow-preview';
  className?: string;
}) {
  const Part = ['phantom', 'gold', 'flow-preview'].includes(appearance) ? 'span' : 'i';
  return <Part className={className} data-slot="screen-status-battery" data-appearance={appearance} />;
}
