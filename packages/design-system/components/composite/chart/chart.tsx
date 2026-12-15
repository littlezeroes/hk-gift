"use client";
/* Shipped implementation; see spec.json. ARCHITECTURE §4. */
import * as React from "react";
import "../../ui/rest.css";
import * as RechartsPrimitive from "recharts";
import type { TooltipValueType } from "recharts";
import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createRestClassNames } from "../../ui/rest-classes";
import { size } from "../../../../tokens/generated/size";
const sizes = size["vp-light"];

const cn = createRestClassNames(mergeClasses);

// Format: { THEME_NAME: CSS_SELECTOR }
const THEMES = { light: "", dark: ".dark" } as const;

const INITIAL_DIMENSION = {
  width: sizes["size-rest-chart-initial-width"],
  height: sizes["size-rest-chart-initial-height"],
} as const;
type TooltipNameType = number | string;

export type ChartConfig = Record<
  string,
  {
    label?: React.ReactNode;
    icon?: React.ComponentType;
  } & ({ color?: string; theme?: never } | { color?: never; theme: Record<keyof typeof THEMES, string> })
>;

type ChartContextProps = {
  config: ChartConfig;
};

const ChartContext = React.createContext<ChartContextProps | null>(null);

function useChart() {
  const context = React.useContext(ChartContext);

  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />");
  }

  return context;
}

function ChartContainer({
  id,
  className,
  children,
  config,
  initialDimension = INITIAL_DIMENSION,
  ...props
}: React.ComponentProps<"div"> & {
  config: ChartConfig;
  children: React.ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>["children"];
  initialDimension?: {
    width: number;
    height: number;
  };
}) {
  const uniqueId = React.useId();
  const chartId = `chart-${id ?? uniqueId.replace(/:/g, "")}`;

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-slot="chart"
        data-chart={chartId}
        className={cn(
          "flex aspect-video justify-center vp-rest-text-xs vp-rest--recharts-cartesian-axis-tick-text-fill-muted-foreground vp-rest--recharts-cartesian-grid-line-stroke-ccc-stroke-border-50 vp-rest--recharts-curve-recharts-tooltip-cursor-stroke-border vp-rest--recharts-dot-stroke-fff-stroke-transparent vp-rest--recharts-layer-outline-hidden vp-rest--recharts-polar-grid-stroke-ccc-stroke-border vp-rest--recharts-radial-bar-background-sector-fill-muted vp-rest--recharts-rectangle-recharts-tooltip-cursor-fill-muted vp-rest--recharts-reference-line-stroke-ccc-stroke-border vp-rest--recharts-sector-outline-hidden vp-rest--recharts-sector-stroke-fff-stroke-transparent vp-rest--recharts-surface-outline-hidden",
          className
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <RechartsPrimitive.ResponsiveContainer initialDimension={initialDimension}>
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
}

const ChartStyle = ({ id, config }: { id: string; config: ChartConfig }) => {
  const colorConfig = Object.entries(config).filter(([, config]) => config.theme ?? config.color);

  if (!colorConfig.length) {
    return null;
  }

  return (
    <style
      data-slot="chart"
      dangerouslySetInnerHTML={{
        __html: Object.entries(THEMES)
          .map(
            ([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${colorConfig
  .map(([key, itemConfig]) => {
    const color = itemConfig.theme?.[theme as keyof typeof itemConfig.theme] ?? itemConfig.color;
    return color ? `  --color-${key}: ${color};` : null;
  })
  .join("\n")}
}
`
          )
          .join("\n"),
      }}
    />
  );
};

const ChartTooltip = RechartsPrimitive.Tooltip;

function ChartTooltipContent({
  active,
  payload,
  className,
  indicator = "dot",
  hideLabel = false,
  hideIndicator = false,
  label,
  labelFormatter,
  labelClassName,
  formatter,
  color,
  nameKey,
  labelKey,
}: React.ComponentProps<typeof RechartsPrimitive.Tooltip> &
  React.ComponentProps<"div"> & {
    hideLabel?: boolean;
    hideIndicator?: boolean;
    indicator?: "line" | "dot" | "dashed";
    nameKey?: string;
    labelKey?: string;
  } & Omit<
    RechartsPrimitive.DefaultTooltipContentProps<TooltipValueType, TooltipNameType>,
    "accessibilityLayer"
  >) {
  const { config } = useChart();

  const tooltipLabel = React.useMemo(() => {
    if (hideLabel || !payload?.length) {
      return null;
    }

    const [item] = payload;
    const key = `${labelKey ?? item?.dataKey ?? item?.name ?? "value"}`;
    const itemConfig = getPayloadConfigFromPayload(config, item, key);
    const value = !labelKey && typeof label === "string" ? config[label]?.label ?? label : itemConfig?.label;

    if (labelFormatter) {
      return (
        <div data-slot="chart-div-2" className={cn("vp-rest-font-medium", labelClassName)}>
          {labelFormatter(value, payload)}
        </div>
      );
    }

    if (!value) {
      return null;
    }

    return (
      <div data-slot="chart-div-3" className={cn("vp-rest-font-medium", labelClassName)}>
        {value}
      </div>
    );
  }, [label, labelFormatter, payload, hideLabel, labelClassName, config, labelKey]);

  if (!active || !payload?.length) {
    return null;
  }

  const nestLabel = payload.length === 1 && indicator !== "dot";

  return (
    <div
      data-slot="chart-div-4"
      className={cn(
        "grid vp-rest-min-w-8rem items-start vp-rest-gap-1-5 vp-rest-rounded-lg vp-rest-border vp-rest-border-border-50 vp-rest-bg-background vp-rest-px-2-5 vp-rest-py-1-5 vp-rest-text-xs vp-rest-shadow-xl",
        className
      )}
    >
      {!nestLabel ? tooltipLabel : null}
      <div data-slot="chart-div-5" className="grid vp-rest-gap-1-5">
        {payload
          .filter((item) => item.type !== "none")
          .map((item, index) => {
            const key = `${nameKey ?? item.name ?? item.dataKey ?? "value"}`;
            const itemConfig = getPayloadConfigFromPayload(config, item, key);
            const indicatorColor = color ?? item.payload?.fill ?? item.color;

            return (
              <div
                data-slot="chart-div-6"
                key={index}
                className={cn(
                  "flex vp-rest-w-full flex-wrap items-stretch vp-rest-gap-2 vp-rest--svg-h-2-5 vp-rest--svg-w-2-5 vp-rest--svg-text-muted-foreground",
                  indicator === "dot" && "items-center"
                )}
              >
                {formatter && item?.value !== undefined && item.name ? (
                  formatter(item.value, item.name, item, index, item.payload)
                ) : (
                  <>
                    {itemConfig?.icon ? (
                      <itemConfig.icon data-slot="chart-itemConfig.icon-7" />
                    ) : (
                      !hideIndicator && (
                        <div
                          data-slot="chart-div-8"
                          className={cn(
                            "shrink-0 vp-rest-rounded-var-component-chart-rounded-2 vp-rest-border-color-border vp-rest-bg-color-bg",
                            {
                              "vp-rest-h-2-5 vp-rest-w-2-5": indicator === "dot",
                              "vp-rest-w-1": indicator === "line",
                              "vp-rest-w-0 vp-rest-border-1-5px vp-rest-border-dashed vp-rest-bg-transparent":
                                indicator === "dashed",
                              "vp-rest-my-0-5": nestLabel && indicator === "dashed",
                            }
                          )}
                          style={
                            {
                              "--color-bg": indicatorColor,
                              "--color-border": indicatorColor,
                            } as React.CSSProperties
                          }
                        />
                      )
                    )}
                    <div
                      data-slot="chart-div-9"
                      className={cn(
                        "flex flex-1 justify-between vp-rest-leading-none",
                        nestLabel ? "items-end" : "items-center"
                      )}
                    >
                      <div data-slot="chart-div-10" className="grid vp-rest-gap-1-5">
                        {nestLabel ? tooltipLabel : null}
                        <span data-slot="chart-span-11" className="vp-rest-text-muted-foreground">
                          {itemConfig?.label ?? item.name}
                        </span>
                      </div>
                      {item.value != null && (
                        <span
                          data-slot="chart-span-12"
                          className="vp-rest-font-mono vp-rest-font-medium vp-rest-text-foreground vp-rest-tabular-nums"
                        >
                          {typeof item.value === "number" ? item.value.toLocaleString() : String(item.value)}
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
      </div>
    </div>
  );
}

const ChartLegend = RechartsPrimitive.Legend;

function ChartLegendContent({
  className,
  hideIcon = false,
  payload,
  verticalAlign = "bottom",
  nameKey,
}: React.ComponentProps<"div"> & {
  hideIcon?: boolean;
  nameKey?: string;
} & RechartsPrimitive.DefaultLegendContentProps) {
  const { config } = useChart();

  if (!payload?.length) {
    return null;
  }

  return (
    <div
      data-slot="chart-div-13"
      className={cn(
        "flex items-center justify-center vp-rest-gap-4",
        verticalAlign === "top" ? "vp-rest-pb-3" : "vp-rest-pt-3",
        className
      )}
    >
      {payload
        .filter((item) => item.type !== "none")
        .map((item, index) => {
          const key = `${nameKey ?? item.dataKey ?? "value"}`;
          const itemConfig = getPayloadConfigFromPayload(config, item, key);

          return (
            <div
              data-slot="chart-div-14"
              key={index}
              className={cn(
                "flex items-center vp-rest-gap-1-5 vp-rest--svg-h-3 vp-rest--svg-w-3 vp-rest--svg-text-muted-foreground"
              )}
            >
              {itemConfig?.icon && !hideIcon ? (
                <itemConfig.icon data-slot="chart-itemConfig.icon-15" />
              ) : (
                <div
                  data-slot="chart-div-16"
                  className="vp-rest-h-2 vp-rest-w-2 shrink-0 vp-rest-rounded-var-component-chart-rounded-2"
                  style={{
                    backgroundColor: item.color,
                  }}
                />
              )}
              {itemConfig?.label}
            </div>
          );
        })}
    </div>
  );
}

// Helper to extract item config from a payload.
function getPayloadConfigFromPayload(config: ChartConfig, payload: unknown, key: string) {
  if (typeof payload !== "object" || payload === null) {
    return undefined;
  }

  const payloadPayload =
    "payload" in payload && typeof payload.payload === "object" && payload.payload !== null
      ? payload.payload
      : undefined;

  let configLabelKey: string = key;

  if (key in payload && typeof payload[key as keyof typeof payload] === "string") {
    configLabelKey = payload[key as keyof typeof payload] as string;
  } else if (
    payloadPayload &&
    key in payloadPayload &&
    typeof payloadPayload[key as keyof typeof payloadPayload] === "string"
  ) {
    configLabelKey = payloadPayload[key as keyof typeof payloadPayload] as string;
  }

  return configLabelKey in config ? config[configLabelKey] : config[key];
}

export { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent, ChartStyle };
