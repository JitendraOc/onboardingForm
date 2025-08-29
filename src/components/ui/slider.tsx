"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"

import { cn } from "@/lib/utils"

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    className={cn(
      "oca-relative oca-flex oca-w-full oca-touch-none oca-select-none oca-items-center",
      className
    )}
    {...props}
  >
    <SliderPrimitive.Track className="oca-relative oca-h-2 oca-w-full oca-grow oca-overflow-hidden oca-rounded-full oca-bg-secondary">
      <SliderPrimitive.Range className="oca-absolute oca-h-full oca-bg-primary" />
    </SliderPrimitive.Track>
    <SliderPrimitive.Thumb className="oca-block oca-h-5 oca-w-5 oca-rounded-full oca-border-2 oca-border-primary oca-bg-background oca-ring-offset-background oca-transition-colors focus-visible:oca-outline-none focus-visible:oca-ring-2 focus-visible:oca-ring-ring focus-visible:oca-ring-offset-2 disabled:oca-pointer-events-none disabled:oca-opacity-50" />
  </SliderPrimitive.Root>
))
Slider.displayName = SliderPrimitive.Root.displayName

export { Slider }
