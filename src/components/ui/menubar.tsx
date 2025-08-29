"use client"

import * as React from "react"
import * as MenubarPrimitive from "@radix-ui/react-menubar"
import { Check, ChevronRight, Circle } from "lucide-react"

import { cn } from "@/lib/utils"

function MenubarMenu({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Menu>) {
  return <MenubarPrimitive.Menu {...props} />
}

function MenubarGroup({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Group>) {
  return <MenubarPrimitive.Group {...props} />
}

function MenubarPortal({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Portal>) {
  return <MenubarPrimitive.Portal {...props} />
}

function MenubarRadioGroup({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.RadioGroup>) {
  return <MenubarPrimitive.RadioGroup {...props} />
}

function MenubarSub({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Sub>) {
  return <MenubarPrimitive.Sub data-slot="menubar-sub" {...props} />
}

const Menubar = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Root>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.Root
    ref={ref}
    className={cn(
      "oca-flex oca-h-10 oca-items-center oca-space-x-1 oca-rounded-md oca-border oca-bg-background oca-p-1",
      className
    )}
    {...props}
  />
))
Menubar.displayName = MenubarPrimitive.Root.displayName

const MenubarTrigger = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.Trigger
    ref={ref}
    className={cn(
      "oca-flex oca-cursor-default oca-select-none oca-items-center oca-rounded-sm oca-px-3 oca-py-1.5 oca-text-sm oca-font-medium oca-outline-none focus:oca-bg-accent focus:oca-text-accent-foreground data-[state=open]:oca-bg-accent data-[state=open]:oca-text-accent-foreground",
      className
    )}
    {...props}
  />
))
MenubarTrigger.displayName = MenubarPrimitive.Trigger.displayName

const MenubarSubTrigger = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.SubTrigger> & {
    inset?: boolean
  }
>(({ className, inset, children, ...props }, ref) => (
  <MenubarPrimitive.SubTrigger
    ref={ref}
    className={cn(
      "oca-flex oca-cursor-default oca-select-none oca-items-center oca-rounded-sm oca-px-2 oca-py-1.5 oca-text-sm oca-outline-none focus:oca-bg-accent focus:oca-text-accent-foreground data-[state=open]:oca-bg-accent data-[state=open]:oca-text-accent-foreground",
      inset && "oca-pl-8",
      className
    )}
    {...props}
  >
    {children}
    <ChevronRight className="oca-ml-auto oca-h-4 oca-w-4" />
  </MenubarPrimitive.SubTrigger>
))
MenubarSubTrigger.displayName = MenubarPrimitive.SubTrigger.displayName

const MenubarSubContent = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.SubContent>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.SubContent
    ref={ref}
    className={cn(
      "oca-z-50 oca-min-w-[8rem] oca-overflow-hidden oca-rounded-md oca-border oca-bg-popover oca-p-1 oca-text-popover-foreground data-[state=open]:oca-animate-in data-[state=closed]:oca-animate-out data-[state=closed]:oca-fade-out-0 data-[state=open]:oca-fade-in-0 data-[state=closed]:oca-zoom-out-95 data-[state=open]:oca-zoom-in-95 data-[side=bottom]:oca-slide-in-from-top-2 data-[side=left]:oca-slide-in-from-right-2 data-[side=right]:oca-slide-in-from-left-2 data-[side=top]:oca-slide-in-from-bottom-2",
      className
    )}
    {...props}
  />
))
MenubarSubContent.displayName = MenubarPrimitive.SubContent.displayName

const MenubarContent = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Content>
>(
  (
    { className, align = "start", alignOffset = -4, sideOffset = 8, ...props },
    ref
  ) => (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.Content
        ref={ref}
        align={align}
        alignOffset={alignOffset}
        sideOffset={sideOffset}
        className={cn(
          "oca-z-50 oca-min-w-[12rem] oca-overflow-hidden oca-rounded-md oca-border oca-bg-popover oca-p-1 oca-text-popover-foreground oca-shadow-md data-[state=open]:oca-animate-in data-[state=closed]:oca-fade-out-0 data-[state=open]:oca-fade-in-0 data-[state=closed]:oca-zoom-out-95 data-[state=open]:oca-zoom-in-95 data-[side=bottom]:oca-slide-in-from-top-2 data-[side=left]:oca-slide-in-from-right-2 data-[side=right]:oca-slide-in-from-left-2 data-[side=top]:oca-slide-in-from-bottom-2",
          className
        )}
        {...props}
      />
    </MenubarPrimitive.Portal>
  )
)
MenubarContent.displayName = MenubarPrimitive.Content.displayName

const MenubarItem = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Item> & {
    inset?: boolean
  }
>(({ className, inset, ...props }, ref) => (
  <MenubarPrimitive.Item
    ref={ref}
    className={cn(
      "oca-relative oca-flex oca-cursor-default oca-select-none oca-items-center oca-rounded-sm oca-px-2 oca-py-1.5 oca-text-sm oca-outline-none focus:oca-bg-accent focus:oca-text-accent-foreground data-[disabled]:oca-pointer-events-none data-[disabled]:oca-opacity-50",
      inset && "oca-pl-8",
      className
    )}
    {...props}
  />
))
MenubarItem.displayName = MenubarPrimitive.Item.displayName

const MenubarCheckboxItem = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => (
  <MenubarPrimitive.CheckboxItem
    ref={ref}
    className={cn(
      "oca-relative oca-flex oca-cursor-default oca-select-none oca-items-center oca-rounded-sm oca-py-1.5 oca-pl-8 oca-pr-2 oca-text-sm oca-outline-none focus:oca-bg-accent focus:oca-text-accent-foreground data-[disabled]:oca-pointer-events-none data-[disabled]:oca-opacity-50",
      className
    )}
    checked={checked}
    {...props}
  >
    <span className="oca-absolute oca-left-2 oca-flex oca-h-3.5 oca-w-3.5 oca-items-center oca-justify-center">
      <MenubarPrimitive.ItemIndicator>
        <Check className="oca-h-4 oca-w-4" />
      </MenubarPrimitive.ItemIndicator>
    </span>
    {children}
  </MenubarPrimitive.CheckboxItem>
))
MenubarCheckboxItem.displayName = MenubarPrimitive.CheckboxItem.displayName

const MenubarRadioItem = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.RadioItem>
>(({ className, children, ...props }, ref) => (
  <MenubarPrimitive.RadioItem
    ref={ref}
    className={cn(
      "oca-relative oca-flex oca-cursor-default oca-select-none oca-items-center oca-rounded-sm oca-py-1.5 oca-pl-8 oca-pr-2 oca-text-sm oca-outline-none focus:oca-bg-accent focus:oca-text-accent-foreground data-[disabled]:oca-pointer-events-none data-[disabled]:oca-opacity-50",
      className
    )}
    {...props}
  >
    <span className="oca-absolute oca-left-2 oca-flex oca-h-3.5 oca-w-3.5 oca-items-center oca-justify-center">
      <MenubarPrimitive.ItemIndicator>
        <Circle className="oca-h-2 oca-w-2 oca-fill-current" />
      </MenubarPrimitive.ItemIndicator>
    </span>
    {children}
  </MenubarPrimitive.RadioItem>
))
MenubarRadioItem.displayName = MenubarPrimitive.RadioItem.displayName

const MenubarLabel = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Label> & {
    inset?: boolean
  }
>(({ className, inset, ...props }, ref) => (
  <MenubarPrimitive.Label
    ref={ref}
    className={cn(
      "oca-px-2 oca-py-1.5 oca-text-sm oca-font-semibold",
      inset && "oca-pl-8",
      className
    )}
    {...props}
  />
))
MenubarLabel.displayName = MenubarPrimitive.Label.displayName

const MenubarSeparator = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.Separator
    ref={ref}
    className={cn("-oca-mx-1 oca-my-1 oca-h-px oca-bg-muted", className)}
    {...props}
  />
))
MenubarSeparator.displayName = MenubarPrimitive.Separator.displayName

const MenubarShortcut = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) => {
  return (
    <span
      className={cn(
        "oca-ml-auto oca-text-xs oca-tracking-widest oca-text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}
MenubarShortcut.displayname = "MenubarShortcut"

export {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
  MenubarLabel,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarPortal,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarGroup,
  MenubarSub,
  MenubarShortcut,
}
