import { cn } from "@/lib/utils"

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("oca-animate-pulse oca-rounded-md oca-bg-muted", className)}
      {...props}
    />
  )
}

export { Skeleton }
