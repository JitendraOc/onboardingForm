"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { DayPicker } from "react-day-picker"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export type CalendarProps = React.ComponentProps<typeof DayPicker>

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("oca-p-3", className)}
      classNames={{
        months: "oca-flex oca-flex-col sm:oca-flex-row oca-space-y-4 sm:oca-space-x-4 sm:oca-space-y-0",
        month: "oca-space-y-4",
        caption: "oca-flex oca-justify-center oca-pt-1 oca-relative oca-items-center",
        caption_label: "oca-text-sm oca-font-medium",
        nav: "oca-space-x-1 oca-flex oca-items-center",
        nav_button: cn(
          buttonVariants({ variant: "outline" }),
          "oca-h-7 oca-w-7 oca-bg-transparent oca-p-0 oca-opacity-50 hover:oca-opacity-100"
        ),
        nav_button_previous: "oca-absolute oca-left-1",
        nav_button_next: "oca-absolute oca-right-1",
        table: "oca-w-full oca-border-collapse oca-space-y-1",
        head_row: "oca-flex",
        head_cell:
          "oca-text-muted-foreground oca-rounded-md oca-w-9 oca-font-normal oca-text-[0.8rem]",
        row: "oca-flex oca-w-full oca-mt-2",
        cell: "oca-h-9 oca-w-9 oca-text-center oca-text-sm oca-p-0 oca-relative [&:has([aria-selected].day-range-end)]:oca-rounded-r-md [&:has([aria-selected].day-outside)]:oca-bg-accent/50 [&:has([aria-selected])]:oca-bg-accent first:[&:has([aria-selected])]:oca-rounded-l-md last:[&:has([aria-selected])]:oca-rounded-r-md focus-within:oca-relative focus-within:oca-z-20",
        day: cn(
          buttonVariants({ variant: "ghost" }),
          "oca-h-9 oca-w-9 oca-p-0 oca-font-normal aria-selected:oca-opacity-100"
        ),
        day_range_end: "day-range-end",
        day_selected:
          "oca-bg-primary oca-text-primary-foreground hover:oca-bg-primary hover:oca-text-primary-foreground focus:oca-bg-primary focus:oca-text-primary-foreground",
        day_today: "oca-bg-accent oca-text-accent-foreground",
        day_outside:
          "day-outside oca-text-muted-foreground aria-selected:oca-bg-accent/50 aria-selected:oca-text-muted-foreground",
        day_disabled: "oca-text-muted-foreground oca-opacity-50",
        day_range_middle:
          "aria-selected:oca-bg-accent aria-selected:oca-text-accent-foreground",
        day_hidden: "oca-invisible",
        ...classNames,
      }}
      components={{
        IconLeft: ({ className, ...props }) => (
          <ChevronLeft className={cn("oca-h-4 oca-w-4", className)} {...props} />
        ),
        IconRight: ({ className, ...props }) => (
          <ChevronRight className={cn("oca-h-4 oca-w-4", className)} {...props} />
        ),
      }}
      {...props}
    />
  )
}
Calendar.displayName = "Calendar"

export { Calendar }
