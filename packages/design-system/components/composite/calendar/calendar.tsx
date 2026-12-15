/* Web implementation; see spec.json. ARCHITECTURE §4. */
"use client";

import * as React from "react";
import "../../ui/inputs.css";
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "../../base/icon/icon";
import {
  DayPicker,
  getDefaultClassNames,
  type DayButton,
} from "react-day-picker";

import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createInputClassNames } from "../../ui/input-classes";
import {
  Button,
  buttonVariants,
} from "../../base/button/button";

const cn = createInputClassNames(mergeClasses);

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "secondary",
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"];
}) {
  const defaultClassNames = getDefaultClassNames();

  return (
    <DayPicker
      data-slot="calendar"
      showOutsideDays={showOutsideDays}
      className={cn(
        "group/calendar vp-inputs-bg-background vp-inputs-p-3 vp-inputs--cell-size-spacing-8 vp-inputs--data-slot-card-content-bg-transparent vp-inputs--data-slot-popover-content-bg-transparent",
        "vp-inputs-rtl-rdp-button-next-svg-rotate-180",
        "vp-inputs-rtl-rdp-button-previous-svg-rotate-180",
        className
      )}
      captionLayout={captionLayout}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString("default", { month: "short" }),
        ...formatters,
      }}
      classNames={{
        root: cn("vp-inputs-w-fit", defaultClassNames.root),
        months: cn(
          "relative flex flex-col vp-inputs-gap-4 md:flex-row",
          defaultClassNames.months
        ),
        month: cn(
          "flex vp-inputs-w-full flex-col vp-inputs-gap-4",
          defaultClassNames.month
        ),
        nav: cn(
          "absolute vp-inputs-inset-x-0 vp-inputs-top-0 flex vp-inputs-w-full items-center justify-between vp-inputs-gap-1",
          defaultClassNames.nav
        ),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant }),
          "vp-inputs-size-cell-size vp-inputs-p-0 select-none aria-disabled:opacity-50",
          defaultClassNames.button_previous
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant }),
          "vp-inputs-size-cell-size vp-inputs-p-0 select-none aria-disabled:opacity-50",
          defaultClassNames.button_next
        ),
        month_caption: cn(
          "flex vp-inputs-h-cell-size vp-inputs-w-full items-center justify-center vp-inputs-px-cell-size",
          defaultClassNames.month_caption
        ),
        dropdowns: cn(
          "flex vp-inputs-h-cell-size vp-inputs-w-full items-center justify-center vp-inputs-gap-1-5 vp-inputs-text-sm vp-inputs-font-medium",
          defaultClassNames.dropdowns
        ),
        dropdown_root: cn(
          "relative vp-inputs-rounded-md vp-inputs-border vp-inputs-border-input vp-inputs-shadow-xs vp-inputs-has-focus-border-ring vp-inputs-has-focus-ring-3px vp-inputs-has-focus-ring-ring-50",
          defaultClassNames.dropdown_root
        ),
        dropdown: cn(
          "absolute vp-inputs-inset-0 vp-inputs-bg-popover opacity-0",
          defaultClassNames.dropdown
        ),
        caption_label: cn(
          "vp-inputs-font-medium select-none",
          captionLayout === "label"
            ? "vp-inputs-text-sm"
            : "flex vp-inputs-h-8 items-center vp-inputs-gap-1 vp-inputs-rounded-md vp-inputs-pr-1 vp-inputs-pl-2 vp-inputs-text-sm vp-inputs--svg-size-3-5 vp-inputs--svg-text-muted-foreground",
          defaultClassNames.caption_label
        ),
        table: "w-full border-collapse",
        weekdays: cn("flex", defaultClassNames.weekdays),
        weekday: cn(
          "flex-1 vp-inputs-rounded-md vp-inputs-text-0-8rem vp-inputs-font-normal vp-inputs-text-muted-foreground select-none",
          defaultClassNames.weekday
        ),
        week: cn(
          "vp-inputs-mt-2 flex vp-inputs-w-full",
          defaultClassNames.week
        ),
        week_number_header: cn(
          "vp-inputs-w-cell-size select-none",
          defaultClassNames.week_number_header
        ),
        week_number: cn(
          "vp-inputs-text-0-8rem vp-inputs-text-muted-foreground select-none",
          defaultClassNames.week_number
        ),
        day: cn(
          "group/day relative aspect-square vp-inputs-h-full vp-inputs-w-full vp-inputs-p-0 text-center select-none vp-inputs--last-child-data-selected-true-button-rounded-r-md",
          props.showWeekNumber
            ? "vp-inputs--nth-child-2-data-selected-true-button-rounded-l-md"
            : "vp-inputs--first-child-data-selected-true-button-rounded-l-md",
          defaultClassNames.day
        ),
        range_start: cn(
          "vp-inputs-rounded-l-md vp-inputs-bg-accent",
          defaultClassNames.range_start
        ),
        range_middle: cn(
          "vp-inputs-rounded-none",
          defaultClassNames.range_middle
        ),
        range_end: cn(
          "vp-inputs-rounded-r-md vp-inputs-bg-accent",
          defaultClassNames.range_end
        ),
        today: cn(
          "vp-inputs-rounded-md vp-inputs-bg-accent vp-inputs-text-accent-foreground vp-inputs-data-selected-true-rounded-none",
          defaultClassNames.today
        ),
        outside: cn(
          "vp-inputs-text-muted-foreground vp-inputs-aria-selected-text-muted-foreground",
          defaultClassNames.outside
        ),
        disabled: cn(
          "vp-inputs-text-muted-foreground opacity-50",
          defaultClassNames.disabled
        ),
        hidden: cn("invisible", defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: ({ className, rootRef, ...props }) => {
          return (
            <div
              data-slot="calendar-content"
              ref={rootRef}
              className={cn(className)}
              {...props}
            />
          );
        },
        Chevron: ({ className, orientation, ...props }) => {
          if (orientation === "left") {
            return (
              <ChevronLeftIcon
                data-slot="calendar-chevronlefticon-2"
                className={cn("vp-inputs-size-4", className)}
                {...props}
              />
            );
          }

          if (orientation === "right") {
            return (
              <ChevronRightIcon
                data-slot="calendar-chevronrighticon-3"
                className={cn("vp-inputs-size-4", className)}
                {...props}
              />
            );
          }

          return (
            <ChevronDownIcon
              data-slot="calendar-chevrondownicon-4"
              className={cn("vp-inputs-size-4", className)}
              {...props}
            />
          );
        },
        DayButton: CalendarDayButton,
        WeekNumber: ({ children, ...props }) => {
          return (
            <td data-slot="calendar-td-5" {...props}>
              <div
                data-slot="calendar-div-6"
                className="flex vp-inputs-size-cell-size items-center justify-center text-center"
              >
                {children}
              </div>
            </td>
          );
        },
        ...components,
      }}
      {...props}
    />
  );
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  ...props
}: React.ComponentProps<typeof DayButton>) {
  const defaultClassNames = getDefaultClassNames();

  const ref = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);

  return (
    <Button
      data-slot="calendar-button-7"
      ref={ref}
      variant="secondary"
      size="32"
      data-day={day.date.toLocaleDateString()}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        "flex aspect-square vp-inputs-size-auto vp-inputs-w-full vp-inputs-min-w-cell-size flex-col vp-inputs-gap-1 vp-inputs-leading-none vp-inputs-font-normal vp-inputs-group-data-focused-true-day-relative vp-inputs-group-data-focused-true-day-z-10 vp-inputs-group-data-focused-true-day-border-ring vp-inputs-group-data-focused-true-day-ring-3px vp-inputs-group-data-focused-true-day-ring-ring-50 vp-inputs-data-range-end-true-rounded-md vp-inputs-data-range-end-true-rounded-r-md vp-inputs-data-range-end-true-bg-primary vp-inputs-data-range-end-true-text-primary-foreground vp-inputs-data-range-middle-true-rounded-none vp-inputs-data-range-middle-true-bg-accent vp-inputs-data-range-middle-true-text-accent-foreground vp-inputs-data-range-start-true-rounded-md vp-inputs-data-range-start-true-rounded-l-md vp-inputs-data-range-start-true-bg-primary vp-inputs-data-range-start-true-text-primary-foreground vp-inputs-data-selected-single-true-bg-primary vp-inputs-data-selected-single-true-text-primary-foreground vp-inputs-dark-hover-text-accent-foreground vp-inputs--span-text-xs vp-inputs--span-opacity-70",
        defaultClassNames.day,
        className
      )}
      {...props}
    />
  );
}

export { Calendar, CalendarDayButton };
