"use client"

import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"

import { cn } from "@/lib/utils"

const Popover = PopoverPrimitive.Root

const PopoverTrigger = PopoverPrimitive.Trigger

const PopoverContent = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>
>(({ className, align = "center", sideOffset = 4, ...props }, ref) => (
  <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
      ref={ref}
      align={align}
      sideOffset={sideOffset}
      className={cn(
        "oca-z-50 oca-w-72 oca-rounded-md oca-border oca-bg-popover oca-p-4 oca-text-popover-foreground oca-shadow-md oca-outline-none data-[state=open]:oca-animate-in data-[state=closed]:oca-animate-out data-[state=closed]:oca-fade-out-0 data-[state=open]:oca-fade-in-0 data-[state=closed]:oca-zoom-out-95 data-[state=open]:oca-zoom-in-95 data-[side=bottom]:oca-slide-in-from-top-2 data-[side=left]:oca-slide-in-from-right-2 data-[side=right]:oca-slide-in-from-left-2 data-[side=top]:oca-slide-in-from-bottom-2",
        className
      )}
      {...props}
    />
  </PopoverPrimitive.Portal>
))
PopoverContent.displayName = PopoverPrimitive.Content.displayName

export { Popover, PopoverTrigger, PopoverContent }
