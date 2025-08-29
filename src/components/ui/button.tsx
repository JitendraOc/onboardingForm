import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "oca-inline-flex oca-items-center oca-justify-center oca-gap-2 oca-whitespace-nowrap oca-rounded-md oca-text-sm oca-font-medium oca-ring-offset-background oca-transition-colors focus-visible:oca-outline-none focus-visible:oca-ring-2 focus-visible:oca-ring-ring focus-visible:oca-ring-offset-2 disabled:oca-pointer-events-none disabled:oca-opacity-50 [&_svg]:oca-pointer-events-none [&_svg]:oca-size-4 [&_svg]:oca-shrink-0",
  {
    variants: {
      variant: {
        default: "oca-bg-primary oca-text-primary-foreground hover:oca-bg-primary/90",
        destructive:
          "oca-bg-destructive oca-text-destructive-foreground hover:oca-bg-destructive/90",
        outline:
          "oca-border oca-border-input oca-bg-background hover:oca-bg-accent hover:oca-text-accent-foreground",
        secondary:
          "oca-bg-secondary oca-text-secondary-foreground hover:oca-bg-secondary/80",
        ghost: "hover:oca-bg-accent hover:oca-text-accent-foreground",
        link: "oca-text-primary oca-underline-offset-4 hover:oca-underline",
      },
      size: {
        default: "oca-h-10 oca-px-4 oca-py-2",
        sm: "oca-h-9 oca-rounded-md oca-px-3",
        lg: "oca-h-11 oca-rounded-md oca-px-8",
        icon: "oca-h-10 oca-w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
