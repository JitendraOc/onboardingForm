"use client"

import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(({ className, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    className={cn(
      "oca-peer oca-h-4 oca-w-4 oca-shrink-0 oca-rounded-sm oca-border oca-border-primary oca-ring-offset-background focus-visible:oca-outline-none focus-visible:oca-ring-2 focus-visible:oca-ring-ring focus-visible:oca-ring-offset-2 disabled:oca-cursor-not-allowed disabled:oca-opacity-50 data-[state=checked]:oca-bg-primary data-[state=checked]:oca-text-primary-foreground",
      className
    )}
    {...props}
  >
    <CheckboxPrimitive.Indicator
      className={cn("oca-flex oca-items-center oca-justify-center oca-text-current")}
    >
      <Check className="oca-h-4 oca-w-4" />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
))
Checkbox.displayName = CheckboxPrimitive.Root.displayName

export { Checkbox }
