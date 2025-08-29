"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"

const Dialog = DialogPrimitive.Root

const DialogTrigger = DialogPrimitive.Trigger

const DialogPortal = DialogPrimitive.Portal

const DialogClose = DialogPrimitive.Close

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "oca-fixed oca-inset-0 oca-z-50 oca-bg-black/80 data-[state=open]:oca-animate-in data-[state=closed]:oca-animate-out data-[state=closed]:oca-fade-out-0 data-[state=open]:oca-fade-in-0",
      className
    )}
    {...props}
  />
))
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "oca-fixed oca-left-[50%] oca-top-[50%] oca-z-50 oca-grid oca-w-full oca-max-w-lg oca-translate-x-[-50%] oca-translate-y-[-50%] oca-gap-4 oca-border oca-bg-background oca-p-6 oca-shadow-lg oca-duration-200 data-[state=open]:oca-animate-in data-[state=closed]:oca-animate-out data-[state=closed]:oca-fade-out-0 data-[state=open]:oca-fade-in-0 data-[state=closed]:oca-zoom-out-95 data-[state=open]:oca-zoom-in-95 data-[state=closed]:oca-slide-out-to-left-1/2 data-[state=closed]:oca-slide-out-to-top-[48%] data-[state=open]:oca-slide-in-from-left-1/2 data-[state=open]:oca-slide-in-from-top-[48%] sm:oca-rounded-lg",
        className
      )}
      {...props}
    >
      {children}
      <DialogPrimitive.Close className="oca-absolute oca-right-4 oca-top-4 oca-rounded-sm oca-opacity-70 oca-ring-offset-background oca-transition-opacity hover:oca-opacity-100 focus:oca-outline-none focus:oca-ring-2 focus:oca-ring-ring focus:oca-ring-offset-2 disabled:oca-pointer-events-none data-[state=open]:oca-bg-accent data-[state=open]:oca-text-muted-foreground">
        <X className="oca-h-4 oca-w-4" />
        <span className="oca-sr-only">Close</span>
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPortal>
))
DialogContent.displayName = DialogPrimitive.Content.displayName

const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "oca-flex oca-flex-col oca-space-y-1.5 oca-text-center sm:oca-text-left",
      className
    )}
    {...props}
  />
)
DialogHeader.displayName = "DialogHeader"

const DialogFooter = ({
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
DialogFooter.displayName = "DialogFooter"

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      "oca-text-lg oca-font-semibold oca-leading-none oca-tracking-tight",
      className
    )}
    {...props}
  />
))
DialogTitle.displayName = DialogPrimitive.Title.displayName

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("oca-text-sm oca-text-muted-foreground", className)}
    {...props}
  />
))
DialogDescription.displayName = DialogPrimitive.Description.displayName

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
}
