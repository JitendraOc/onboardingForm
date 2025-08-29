"use client"

import * as React from "react"
import * as ToastPrimitives from "@radix-ui/react-toast"
import { cva, type VariantProps } from "class-variance-authority"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"

const ToastProvider = ToastPrimitives.Provider

const ToastViewport = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Viewport>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Viewport>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Viewport
    ref={ref}
    className={cn(
      "oca-fixed oca-top-0 oca-z-[100] oca-flex oca-max-h-screen oca-w-full oca-flex-col-reverse oca-p-4 sm:oca-bottom-0 sm:oca-right-0 sm:oca-top-auto sm:oca-flex-col md:oca-max-w-[420px]",
      className
    )}
    {...props}
  />
))
ToastViewport.displayName = ToastPrimitives.Viewport.displayName

const toastVariants = cva(
  "oca-group oca-pointer-events-auto oca-relative oca-flex oca-w-full oca-items-center oca-justify-between oca-space-x-4 oca-overflow-hidden oca-rounded-md oca-border oca-p-6 oca-pr-8 oca-shadow-lg oca-transition-all data-[swipe=cancel]:oca-translate-x-0 data-[swipe=end]:oca-translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:oca-translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:oca-transition-none data-[state=open]:oca-animate-in data-[state=closed]:oca-animate-out data-[swipe=end]:oca-animate-out data-[state=closed]:oca-fade-out-80 data-[state=closed]:oca-slide-out-to-right-full data-[state=open]:oca-slide-in-from-top-full data-[state=open]:sm:oca-slide-in-from-bottom-full",
  {
    variants: {
      variant: {
        default: "oca-border oca-bg-background oca-text-foreground",
        destructive:
          "destructive group oca-border-destructive oca-bg-destructive oca-text-destructive-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const Toast = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> &
    VariantProps<typeof toastVariants>
>(({ className, variant, ...props }, ref) => {
  return (
    <ToastPrimitives.Root
      ref={ref}
      className={cn(toastVariants({ variant }), className)}
      {...props}
    />
  )
})
Toast.displayName = ToastPrimitives.Root.displayName

const ToastAction = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Action>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Action>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Action
    ref={ref}
    className={cn(
      "oca-inline-flex oca-h-8 oca-shrink-0 oca-items-center oca-justify-center oca-rounded-md oca-border oca-bg-transparent oca-px-3 oca-text-sm oca-font-medium oca-ring-offset-background oca-transition-colors hover:oca-bg-secondary focus:oca-outline-none focus:oca-ring-2 focus:oca-ring-ring focus:oca-ring-offset-2 disabled:oca-pointer-events-none disabled:oca-opacity-50 group-[.destructive]:oca-border-muted/40 group-[.destructive]:hover:oca-border-destructive/30 group-[.destructive]:hover:oca-bg-destructive group-[.destructive]:hover:oca-text-destructive-foreground group-[.destructive]:focus:oca-ring-destructive",
      className
    )}
    {...props}
  />
))
ToastAction.displayName = ToastPrimitives.Action.displayName

const ToastClose = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Close>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Close>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Close
    ref={ref}
    className={cn(
      "oca-absolute oca-right-2 oca-top-2 oca-rounded-md oca-p-1 oca-text-foreground/50 oca-opacity-0 oca-transition-opacity hover:oca-text-foreground focus:oca-opacity-100 focus:oca-outline-none focus:oca-ring-2 group-hover:oca-opacity-100 group-[.destructive]:oca-text-red-300 group-[.destructive]:hover:oca-text-red-50 group-[.destructive]:focus:oca-ring-red-400 group-[.destructive]:focus:oca-ring-offset-red-600",
      className
    )}
    toast-close=""
    {...props}
  >
    <X className="oca-h-4 oca-w-4" />
  </ToastPrimitives.Close>
))
ToastClose.displayName = ToastPrimitives.Close.displayName

const ToastTitle = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Title>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Title>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Title
    ref={ref}
    className={cn("oca-text-sm oca-font-semibold", className)}
    {...props}
  />
))
ToastTitle.displayName = ToastPrimitives.Title.displayName

const ToastDescription = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Description>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Description>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Description
    ref={ref}
    className={cn("oca-text-sm oca-opacity-90", className)}
    {...props}
  />
))
ToastDescription.displayName = ToastPrimitives.Description.displayName

type ToastProps = React.ComponentPropsWithoutRef<typeof Toast>

type ToastActionElement = React.ReactElement<typeof ToastAction>

export {
  type ToastProps,
  type ToastActionElement,
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastAction,
}
