"use client"

import * as React from "react"
import * as SwitchPrimitives from "@radix-ui/react-switch"

import { cn } from "@/lib/utils"

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(
      "oca-peer oca-inline-flex oca-h-6 oca-w-11 oca-shrink-0 oca-cursor-pointer oca-items-center oca-rounded-full oca-border-2 oca-border-transparent oca-transition-colors focus-visible:oca-outline-none focus-visible:oca-ring-2 focus-visible:oca-ring-ring focus-visible:oca-ring-offset-2 focus-visible:oca-ring-offset-background disabled:oca-cursor-not-allowed disabled:oca-opacity-50 data-[state=checked]:oca-bg-primary data-[state=unchecked]:oca-bg-input",
      className
    )}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        "oca-pointer-events-none oca-block oca-h-5 oca-w-5 oca-rounded-full oca-bg-background oca-shadow-lg oca-ring-0 oca-transition-transform data-[state=checked]:oca-translate-x-5 data-[state=unchecked]:oca-translate-x-0"
      )}
    />
  </SwitchPrimitives.Root>
))
Switch.displayName = SwitchPrimitives.Root.displayName

export { Switch }
