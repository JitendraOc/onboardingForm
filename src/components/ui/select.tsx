"use client"

import * as React from "react"
import * as SelectPrimitive from "@radix-ui/react-select"
import { Check, ChevronDown, ChevronUp } from "lucide-react"

import { cn } from "@/lib/utils"

const Select = SelectPrimitive.Root

const SelectGroup = SelectPrimitive.Group

const SelectValue = SelectPrimitive.Value

const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    className={cn(
      "oca-flex oca-h-10 oca-w-full oca-items-center oca-justify-between oca-rounded-md oca-border oca-border-input oca-bg-background oca-px-3 oca-py-2 oca-text-sm oca-ring-offset-background placeholder:oca-text-muted-foreground focus:oca-outline-none focus:oca-ring-2 focus:oca-ring-ring focus:oca-ring-offset-2 disabled:oca-cursor-not-allowed disabled:oca-opacity-50 [&>span]:oca-line-clamp-1",
      className
    )}
    {...props}
  >
    {children}
    <SelectPrimitive.Icon asChild>
      <ChevronDown className="oca-h-4 oca-w-4 oca-opacity-50" />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
))
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName

const SelectScrollUpButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollUpButton
    ref={ref}
    className={cn(
      "oca-flex oca-cursor-default oca-items-center oca-justify-center oca-py-1",
      className
    )}
    {...props}
  >
    <ChevronUp className="oca-h-4 oca-w-4" />
  </SelectPrimitive.ScrollUpButton>
))
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName

const SelectScrollDownButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollDownButton
    ref={ref}
    className={cn(
      "oca-flex oca-cursor-default oca-items-center oca-justify-center oca-py-1",
      className
    )}
    {...props}
  >
    <ChevronDown className="oca-h-4 oca-w-4" />
  </SelectPrimitive.ScrollDownButton>
))
SelectScrollDownButton.displayName =
  SelectPrimitive.ScrollDownButton.displayName

const SelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = "popper", ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      className={cn(
        "oca-relative oca-z-50 oca-max-h-96 oca-min-w-[8rem] oca-overflow-hidden oca-rounded-md oca-border oca-bg-popover oca-text-popover-foreground oca-shadow-md data-[state=open]:oca-animate-in data-[state=closed]:oca-animate-out data-[state=closed]:oca-fade-out-0 data-[state=open]:oca-fade-in-0 data-[state=closed]:oca-zoom-out-95 data-[state=open]:oca-zoom-in-95 data-[side=bottom]:oca-slide-in-from-top-2 data-[side=left]:oca-slide-in-from-right-2 data-[side=right]:oca-slide-in-from-left-2 data-[side=top]:oca-slide-in-from-bottom-2",
        position === "popper" &&
          "data-[side=bottom]:oca-translate-y-1 data-[side=left]:-oca-translate-x-1 data-[side=right]:oca-translate-x-1 data-[side=top]:-oca-translate-y-1",
        className
      )}
      position={position}
      {...props}
    >
      <SelectScrollUpButton />
      <SelectPrimitive.Viewport
        className={cn(
          "oca-p-1",
          position === "popper" &&
            "oca-h-[var(--radix-select-trigger-height)] oca-w-full oca-min-w-[var(--radix-select-trigger-width)]"
        )}
      >
        {children}
      </SelectPrimitive.Viewport>
      <SelectScrollDownButton />
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
))
SelectContent.displayName = SelectPrimitive.Content.displayName

const SelectLabel = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label
    ref={ref}
    className={cn("oca-py-1.5 oca-pl-8 oca-pr-2 oca-text-sm oca-font-semibold", className)}
    {...props}
  />
))
SelectLabel.displayName = SelectPrimitive.Label.displayName

const SelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      "oca-relative oca-flex oca-w-full oca-cursor-default oca-select-none oca-items-center oca-rounded-sm oca-py-1.5 oca-pl-8 oca-pr-2 oca-text-sm oca-outline-none focus:oca-bg-accent focus:oca-text-accent-foreground data-[disabled]:oca-pointer-events-none data-[disabled]:oca-opacity-50",
      className
    )}
    {...props}
  >
    <span className="oca-absolute oca-left-2 oca-flex oca-h-3.5 oca-w-3.5 oca-items-center oca-justify-center">
      <SelectPrimitive.ItemIndicator>
        <Check className="oca-h-4 oca-w-4" />
      </SelectPrimitive.ItemIndicator>
    </span>

    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
))
SelectItem.displayName = SelectPrimitive.Item.displayName

const SelectSeparator = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator
    ref={ref}
    className={cn("-oca-mx-1 oca-my-1 oca-h-px oca-bg-muted", className)}
    {...props}
  />
))
SelectSeparator.displayName = SelectPrimitive.Separator.displayName

export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
}
