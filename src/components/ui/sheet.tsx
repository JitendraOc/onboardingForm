"use client"

import * as React from "react"
import * as SheetPrimitive from "@radix-ui/react-dialog"
import { cva, type VariantProps } from "class-variance-authority"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"

const Sheet = SheetPrimitive.Root

const SheetTrigger = SheetPrimitive.Trigger

const SheetClose = SheetPrimitive.Close

const SheetPortal = SheetPrimitive.Portal

const SheetOverlay = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Overlay
    className={cn(
      "oca-fixed oca-inset-0 oca-z-50 oca-bg-black/80  data-[state=open]:oca-animate-in data-[state=closed]:oca-animate-out data-[state=closed]:oca-fade-out-0 data-[state=open]:oca-fade-in-0",
      className
    )}
    {...props}
    ref={ref}
  />
))
SheetOverlay.displayName = SheetPrimitive.Overlay.displayName

const sheetVariants = cva(
  "oca-fixed oca-z-50 oca-gap-4 oca-bg-background oca-p-6 oca-shadow-lg oca-transition oca-ease-in-out data-[state=open]:oca-animate-in data-[state=closed]:oca-animate-out data-[state=closed]:oca-duration-300 data-[state=open]:oca-duration-500",
  {
    variants: {
      side: {
        top: "oca-inset-x-0 oca-top-0 oca-border-b data-[state=closed]:oca-slide-out-to-top data-[state=open]:oca-slide-in-from-top",
        bottom:
          "oca-inset-x-0 oca-bottom-0 oca-border-t data-[state=closed]:oca-slide-out-to-bottom data-[state=open]:oca-slide-in-from-bottom",
        left: "oca-inset-y-0 oca-left-0 oca-h-full oca-w-3/4 oca-border-r data-[state=closed]:oca-slide-out-to-left data-[state=open]:oca-slide-in-from-left sm:oca-max-w-sm",
        right:
          "oca-inset-y-0 oca-right-0 oca-h-full oca-w-3/4  oca-border-l data-[state=closed]:oca-slide-out-to-right data-[state=open]:oca-slide-in-from-right sm:oca-max-w-sm",
      },
    },
    defaultVariants: {
      side: "right",
    },
  }
)

interface SheetContentProps
  extends React.ComponentPropsWithoutRef<typeof SheetPrimitive.Content>,
    VariantProps<typeof sheetVariants> {}

const SheetContent = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Content>,
  SheetContentProps
>(({ side = "right", className, children, ...props }, ref) => (
  <SheetPortal>
    <SheetOverlay />
    <SheetPrimitive.Content
      ref={ref}
      className={cn(sheetVariants({ side }), className)}
      {...props}
    >
      {children}
      <SheetPrimitive.Close className="oca-absolute oca-right-4 oca-top-4 oca-rounded-sm oca-opacity-70 oca-ring-offset-background oca-transition-opacity hover:oca-opacity-100 focus:oca-outline-none focus:oca-ring-2 focus:oca-ring-ring focus:oca-ring-offset-2 disabled:oca-pointer-events-none data-[state=open]:oca-bg-secondary">
        <X className="oca-h-4 oca-w-4" />
        <span className="oca-sr-only">Close</span>
      </SheetPrimitive.Close>
    </SheetPrimitive.Content>
  </SheetPortal>
))
SheetContent.displayName = SheetPrimitive.Content.displayName

const SheetHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "oca-flex oca-flex-col oca-space-y-2 oca-text-center sm:oca-text-left",
      className
    )}
    {...props}
  />
)
SheetHeader.displayName = "SheetHeader"

const SheetFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "oca-flex oca-flex-col-reverse sm:oca-flex-row sm:oca-justify-end sm:oca-space-x-2",
      className
    )}
    {...props}
  />
)
SheetFooter.displayName = "SheetFooter"

const SheetTitle = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Title>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Title
    ref={ref}
    className={cn("oca-text-lg oca-font-semibold oca-text-foreground", className)}
    {...props}
  />
))
SheetTitle.displayName = SheetPrimitive.Title.displayName

const SheetDescription = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Description>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Description
    ref={ref}
    className={cn("oca-text-sm oca-text-muted-foreground", className)}
    {...props}
  />
))
SheetDescription.displayName = SheetPrimitive.Description.displayName

export {
  Sheet,
  SheetPortal,
  SheetOverlay,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
