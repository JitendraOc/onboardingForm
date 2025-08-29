import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const alertVariants = cva(
  "oca-relative oca-w-full oca-rounded-lg oca-border oca-p-4 [&>svg~*]:oca-pl-7 [&>svg+div]:oca-translate-y-[-3px] [&>svg]:oca-absolute [&>svg]:oca-left-4 [&>svg]:oca-top-4 [&>svg]:oca-text-foreground",
  {
    variants: {
      variant: {
        default: "oca-bg-background oca-text-foreground",
        destructive:
          "oca-border-destructive/50 oca-text-destructive dark:oca-border-destructive [&>svg]:oca-text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants>
>(({ className, variant, ...props }, ref) => (
  <div
    ref={ref}
    role="alert"
    className={cn(alertVariants({ variant }), className)}
    {...props}
  />
))
Alert.displayName = "Alert"

const AlertTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h5
    ref={ref}
    className={cn("oca-mb-1 oca-font-medium oca-leading-none oca-tracking-tight", className)}
    {...props}
  />
))
AlertTitle.displayName = "AlertTitle"

const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("oca-text-sm [&_p]:oca-leading-relaxed", className)}
    {...props}
  />
))
AlertDescription.displayName = "AlertDescription"

export { Alert, AlertTitle, AlertDescription }
