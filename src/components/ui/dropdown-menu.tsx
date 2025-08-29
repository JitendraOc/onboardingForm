"use client"

import * as React from "react"
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu"
import { Check, ChevronRight, Circle } from "lucide-react"

import { cn } from "@/lib/utils"

const DropdownMenu = DropdownMenuPrimitive.Root

const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger

const DropdownMenuGroup = DropdownMenuPrimitive.Group

const DropdownMenuPortal = DropdownMenuPrimitive.Portal

const DropdownMenuSub = DropdownMenuPrimitive.Sub

const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup

const DropdownMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubTrigger> & {
    inset?: boolean
  }
>(({ className, inset, children, ...props }, ref) => (
  <DropdownMenuPrimitive.SubTrigger
    ref={ref}
    className={cn(
      "oca-flex oca-cursor-default oca-gap-2 oca-select-none oca-items-center oca-rounded-sm oca-px-2 oca-py-1.5 oca-text-sm oca-outline-none focus:oca-bg-accent data-[state=open]:oca-bg-accent [&_svg]:oca-pointer-events-none [&_svg]:oca-size-4 [&_svg]:oca-shrink-0",
      inset && "oca-pl-8",
      className
    )}
    {...props}
  >
    {children}
    <ChevronRight className="oca-ml-auto" />
  </DropdownMenuPrimitive.SubTrigger>
))
DropdownMenuSubTrigger.displayName =
  DropdownMenuPrimitive.SubTrigger.displayName

const DropdownMenuSubContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubContent>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.SubContent
    ref={ref}
    className={cn(
      "oca-z-50 oca-min-w-[8rem] oca-overflow-hidden oca-rounded-md oca-border oca-bg-popover oca-p-1 oca-text-popover-foreground oca-shadow-lg data-[state=open]:oca-animate-in data-[state=closed]:oca-animate-out data-[state=closed]:oca-fade-out-0 data-[state=open]:oca-fade-in-0 data-[state=closed]:oca-zoom-out-95 data-[state=open]:oca-zoom-in-95 data-[side=bottom]:oca-slide-in-from-top-2 data-[side=left]:oca-slide-in-from-right-2 data-[side=right]:oca-slide-in-from-left-2 data-[side=top]:oca-slide-in-from-bottom-2",
      className
    )}
    {...props}
  />
))
DropdownMenuSubContent.displayName =
  DropdownMenuPrimitive.SubContent.displayName

const DropdownMenuContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <DropdownMenuPrimitive.Portal>
    <DropdownMenuPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        "oca-z-50 oca-min-w-[8rem] oca-overflow-hidden oca-rounded-md oca-border oca-bg-popover oca-p-1 oca-text-popover-foreground oca-shadow-md data-[state=open]:oca-animate-in data-[state=closed]:oca-animate-out data-[state=closed]:oca-fade-out-0 data-[state=open]:oca-fade-in-0 data-[state=closed]:oca-zoom-out-95 data-[state=open]:oca-zoom-in-95 data-[side=bottom]:oca-slide-in-from-top-2 data-[side=left]:oca-slide-in-from-right-2 data-[side=right]:oca-slide-in-from-left-2 data-[side=top]:oca-slide-in-from-bottom-2",
        className
      )}
      {...props}
    />
  </DropdownMenuPrimitive.Portal>
))
DropdownMenuContent.displayName = DropdownMenuPrimitive.Content.displayName

const DropdownMenuItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> & {
    inset?: boolean
  }
>(({ className, inset, ...props }, ref) => (
  <DropdownMenuPrimitive.Item
    ref={ref}
    className={cn(
      "oca-relative oca-flex oca-cursor-default oca-select-none oca-items-center oca-gap-2 oca-rounded-sm oca-px-2 oca-py-1.5 oca-text-sm oca-outline-none oca-transition-colors focus:oca-bg-accent focus:oca-text-accent-foreground data-[disabled]:oca-pointer-events-none data-[disabled]:oca-opacity-50 [&_svg]:oca-pointer-events-none [&_svg]:oca-size-4 [&_svg]:oca-shrink-0",
      inset && "oca-pl-8",
      className
    )}
    {...props}
  />
))
DropdownMenuItem.displayName = DropdownMenuPrimitive.Item.displayName

const DropdownMenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => (
  <DropdownMenuPrimitive.CheckboxItem
    ref={ref}
    className={cn(
      "oca-relative oca-flex oca-cursor-default oca-select-none oca-items-center oca-rounded-sm oca-py-1.5 oca-pl-8 oca-pr-2 oca-text-sm oca-outline-none oca-transition-colors focus:oca-bg-accent focus:oca-text-accent-foreground data-[disabled]:oca-pointer-events-none data-[disabled]:oca-opacity-50",
      className
    )}
    checked={checked}
    {...props}
  >
    <span className="oca-absolute oca-left-2 oca-flex oca-h-3.5 oca-w-3.5 oca-items-center oca-justify-center">
      <DropdownMenuPrimitive.ItemIndicator>
        <Check className="oca-h-4 oca-w-4" />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.CheckboxItem>
))
DropdownMenuCheckboxItem.displayName =
  DropdownMenuPrimitive.CheckboxItem.displayName

const DropdownMenuRadioItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioItem>
>(({ className, children, ...props }, ref) => (
  <DropdownMenuPrimitive.RadioItem
    ref={ref}
    className={cn(
      "oca-relative oca-flex oca-cursor-default oca-select-none oca-items-center oca-rounded-sm oca-py-1.5 oca-pl-8 oca-pr-2 oca-text-sm oca-outline-none oca-transition-colors focus:oca-bg-accent focus:oca-text-accent-foreground data-[disabled]:oca-pointer-events-none data-[disabled]:oca-opacity-50",
      className
    )}
    {...props}
  >
    <span className="oca-absolute oca-left-2 oca-flex oca-h-3.5 oca-w-3.5 oca-items-center oca-justify-center">
      <DropdownMenuPrimitive.ItemIndicator>
        <Circle className="oca-h-2 oca-w-2 oca-fill-current" />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.RadioItem>
))
DropdownMenuRadioItem.displayName = DropdownMenuPrimitive.RadioItem.displayName

const DropdownMenuLabel = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label> & {
    inset?: boolean
  }
>(({ className, inset, ...props }, ref) => (
  <DropdownMenuPrimitive.Label
    ref={ref}
    className={cn(
      "oca-px-2 oca-py-1.5 oca-text-sm oca-font-semibold",
      inset && "oca-pl-8",
      className
    )}
    {...props}
  />
))
DropdownMenuLabel.displayName = DropdownMenuPrimitive.Label.displayName

const DropdownMenuSeparator = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Separator
    ref={ref}
    className={cn("-oca-mx-1 oca-my-1 oca-h-px oca-bg-muted", className)}
    {...props}
  />
))
DropdownMenuSeparator.displayName = DropdownMenuPrimitive.Separator.displayName

const DropdownMenuShortcut = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) => {
  return (
    <span
      className={cn("oca-ml-auto oca-text-xs oca-tracking-widest oca-opacity-60", className)}
      {...props}
    />
  )
}
DropdownMenuShortcut.displayName = "DropdownMenuShortcut"

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuRadioGroup,
}
