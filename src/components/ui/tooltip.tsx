"use client"

import * as React from "react"
import * as TooltipPrimitive from "@radix-ui/react-tooltip"

import { cn } from "@/lib/utils"

const TooltipProvider = TooltipPrimitive.Provider

const Tooltip = TooltipPrimitive.Root

const TooltipTrigger = TooltipPrimitive.Trigger

const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <TooltipPrimitive.Content
    ref={ref}
    sideOffset={sideOffset}
    className={cn(
      "oca-z-50 oca-overflow-hidden oca-rounded-md oca-border oca-bg-popover oca-px-3 oca-py-1.5 oca-text-sm oca-text-popover-foreground oca-shadow-md oca-animate-in oca-fade-in-0 oca-zoom-in-95 data-[state=closed]:oca-animate-out data-[state=closed]:oca-fade-out-0 data-[state=closed]:oca-zoom-out-95 data-[side=bottom]:oca-slide-in-from-top-2 data-[side=left]:oca-slide-in-from-right-2 data-[side=right]:oca-slide-in-from-left-2 data-[side=top]:oca-slide-in-from-bottom-2",
      className
    )}
    {...props}
  />
))
TooltipContent.displayName = TooltipPrimitive.Content.displayName

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
