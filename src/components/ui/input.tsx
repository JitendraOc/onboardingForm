import * as React from "react"

import { cn } from "@/lib/utils"

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "oca-flex oca-h-10 oca-w-full oca-rounded-md oca-border oca-border-input oca-bg-background oca-px-3 oca-py-2 oca-text-sm oca-ring-offset-background file:oca-border-0 file:oca-bg-transparent file:oca-text-sm file:oca-font-medium placeholder:oca-text-muted-foreground focus-visible:oca-outline-none focus-visible:oca-ring-2 focus-visible:oca-ring-ring focus-visible:oca-ring-offset-2 disabled:oca-cursor-not-allowed disabled:oca-opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
