import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "oca-inline-flex oca-items-center oca-rounded-full oca-border oca-px-2.5 oca-py-0.5 oca-text-xs oca-font-semibold oca-transition-colors focus:oca-outline-none focus:oca-ring-2 focus:oca-ring-ring focus:oca-ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "oca-border-transparent oca-bg-primary oca-text-primary-foreground hover:oca-bg-primary/80",
        secondary:
          "oca-border-transparent oca-bg-secondary oca-text-secondary-foreground hover:oca-bg-secondary/80",
        destructive:
          "oca-border-transparent oca-bg-destructive oca-text-destructive-foreground hover:oca-bg-destructive/80",
        outline: "oca-text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
